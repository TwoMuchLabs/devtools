import { readFile, writeFile } from 'node:fs/promises';

const account = 'twomuchlabs';
const registry = 'https://registry.npmjs.org/';
const readme = new URL('../README.md', import.meta.url);
const begin = '<!-- begin npm catalog -->';
const end = '<!-- end npm catalog -->';
const summaries = {
  'agent-watch': 'See which coding agents are running and detect overlapping file edits.',
  'anti-slop-linter': 'Find unnecessary complexity in a Git diff.',
  'api-changelog-guard': 'Check staged code for API calls that break with the SDK versions you use.',
  cairn: 'Turn security fixes into rules that catch the same mistake elsewhere.',
  'context-jury': 'Check whether proposed context helps or harms an AI coding task.',
  janitor: 'Remove dead code and verify each cleanup with your project’s tests.',
  'oss-bounty-scout': 'Triage GitHub issues and trace regressions to the commit that introduced them.',
  patchfare: 'Track coding-agent token usage and costs by issue.',
  'pr-archaeologist': 'Use Git history and decision records to explain why code was written.',
  yserve: 'Route model requests to local or remote endpoints according to policy.',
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
  const description = summaries[short] ?? pkg.description ?? '';
  return { short, row: `| [${name}](https://www.npmjs.com/package/${name}) | \`${version}\` | ${tableText(description)} | \`${command}\` |` };
}

const listed = await registryJson('-/user/' + account + '/package');
const entries = (await Promise.all(Object.keys(listed).map(catalogEntry))).filter(Boolean);
if (!entries.length) throw new Error('npm returned an empty catalog');
entries.sort((a, b) => a.short.localeCompare(b.short, 'en'));
const table = [
  '| npm package | Latest | What it does | Try it |',
  '| --- | --- | --- | --- |',
  ...entries.map(entry => entry.row),
].join('\n');

const original = await readFile(readme, 'utf8');
const start = original.indexOf(begin);
const stop = original.indexOf(end);
if (start < 0 || stop < start) throw new Error('README catalog markers are missing');
const updated = original.slice(0, start + begin.length) + '\n\n' + table + '\n\n' + original.slice(stop);
if (updated !== original) await writeFile(readme, updated);
console.log(`Verified ${entries.length} public npm packages.`);
