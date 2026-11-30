import { readFile, writeFile } from 'node:fs/promises';

const account = 'twomuchlabs';
const registry = 'https://registry.npmjs.org/';
const readme = new URL('../README.md', import.meta.url);
const begin = '<!-- begin npm catalog -->';
const end = '<!-- end npm catalog -->';
const groups = ['Code review', 'Repository maintenance', 'Agent operations', 'More tools'];
// Each curated guide has a stable path. Newly published packages also appear automatically.
const guides = {
  '@twomuchlabs/agent-watch': {
    title: 'Agent Watch', group: 'Agent operations',
    summary: 'See which coding agents are running and detect overlapping file edits.',
  },
  '@twomuchlabs/anti-slop-linter': {
    title: 'Anti-Slop Linter', group: 'Code review',
    summary: 'Find unnecessary complexity in a Git diff.',
  },
  '@twomuchlabs/api-changelog-guard': {
    title: 'API Changelog Guard', group: 'Code review',
    summary: 'Check staged code for API calls that break with the SDK versions you use.',
  },
  '@twomuchlabs/cairn': {
    title: 'Cairn', group: 'Code review',
    summary: 'Turn security fixes into rules that catch the same mistake elsewhere.',
  },
  'context-jury': {
    title: 'Context Jury', group: 'Agent operations',
    summary: 'Check whether proposed context helps or harms an AI coding task.',
  },
  '@twomuchlabs/janitor': {
    title: 'Janitor', group: 'Repository maintenance',
    summary: 'Remove dead code and verify each cleanup with your project’s tests.',
  },
  '@twomuchlabs/oss-bounty-scout': {
    title: 'OSS Bounty Scout', group: 'Repository maintenance',
    summary: 'Triage GitHub issues and trace regressions to the commit that introduced them.',
  },
  '@twomuchlabs/patchfare': {
    title: 'Patchfare', group: 'Agent operations',
    summary: 'Track coding-agent token usage and costs by issue.',
  },
  '@twomuchlabs/pr-archaeologist': {
    title: 'PR Archaeologist', group: 'Repository maintenance',
    summary: 'Use Git history and decision records to explain why code was written.',
  },
  '@twomuchlabs/yserve': {
    title: 'Yserve', group: 'Agent operations',
    summary: 'Route model requests to local or remote endpoints according to policy.',
  },
};

async function registryJson(path) {
  const response = await fetch(new URL(path, registry), { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`npm returned ${response.status} for ${path}`);
  return response.json();
}

function tableText(value) {
  return String(value).replace(/[\r\n]+/g, ' ').replace(/[&<>|\\`*_\[\]]/g,
    character => `&#${character.codePointAt(0)};`);
}

async function catalogEntry(name) {
  const record = await registryJson(encodeURIComponent(name));
  if (!record.maintainers?.some(person => person.name === account)) return;
  const version = record['dist-tags']?.latest;
  if (!version || version === '0.0.0-stage') return;
  const pkg = record.versions[version];
  const short = name.split('/').at(-1);
  const bins = typeof pkg.bin === 'string' ? [short] : Object.keys(pkg.bin ?? {});
  let command = 'npm install ' + name;
  if (bins.includes(short) || bins.length === 1) command = 'npx ' + name + ' --help';
  else if (bins.length) command = `npx --package=${name} ${bins.sort()[0]} --help`;
  const url = `https://www.npmjs.com/package/${name}`;
  const guide = guides[name];
  const { title, group } = guide ?? { title: name, group: 'More tools' };
  const destination = guide ? `guides/${short}.md` : url;
  const description = guide?.summary ?? pkg.description ?? '';
  const row = `| [${title}](${destination}) | ${tableText(description)} | \`${command}\` | [${version}](${url}) |`;
  return { short, group, row };
}

const listed = await registryJson('-/user/' + account + '/package');
const entries = (await Promise.all(Object.keys(listed).map(catalogEntry))).filter(Boolean);
if (!entries.length) throw new Error('npm returned an empty catalog');
entries.sort((a, b) => a.short.localeCompare(b.short, 'en'));
const sections = [];
for (const group of groups) {
  const rows = entries.filter(entry => entry.group === group);
  if (!rows.length) continue;
  sections.push([
    `### ${group}`, '',
    '| Tool & install guide | What it does | Try it | npm |',
    '| --- | --- | --- | --- |',
    ...rows.map(entry => entry.row),
  ].join('\n'));
}
const table = sections.join('\n\n');

const original = await readFile(readme, 'utf8');
const start = original.indexOf(begin);
const stop = original.indexOf(end);
if (start < 0 || stop < start) throw new Error('README catalog markers are missing');
const updated = original.slice(0, start + begin.length) + '\n\n' + table + '\n\n' + original.slice(stop);
if (updated !== original) await writeFile(readme, updated);
console.log(`Verified ${entries.length} public npm packages.`);
