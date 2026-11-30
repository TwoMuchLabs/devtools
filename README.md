# TwoMuchLabs Devtools

Developer tools for reviewing code, maintaining repositories, and working with AI coding agents. Pick a package below and run its help command to see what it can do.

## Packages

<!-- begin npm catalog -->

| npm package | Latest | What it does | Try it |
| --- | --- | --- | --- |
| [@twomuchlabs/agent-watch](https://www.npmjs.com/package/@twomuchlabs/agent-watch) | `0.1.0` | See which coding agents are running and detect overlapping file edits. | `npx @twomuchlabs/agent-watch --help` |
| [@twomuchlabs/anti-slop-linter](https://www.npmjs.com/package/@twomuchlabs/anti-slop-linter) | `0.4.0` | Find unnecessary complexity in a Git diff. | `npx @twomuchlabs/anti-slop-linter --help` |
| [@twomuchlabs/api-changelog-guard](https://www.npmjs.com/package/@twomuchlabs/api-changelog-guard) | `0.1.0` | Check staged code for API calls that break with the SDK versions you use. | `npx @twomuchlabs/api-changelog-guard --help` |
| [@twomuchlabs/cairn](https://www.npmjs.com/package/@twomuchlabs/cairn) | `0.1.0-dev.0` | Turn security fixes into rules that catch the same mistake elsewhere. | `npx @twomuchlabs/cairn --help` |
| [context-jury](https://www.npmjs.com/package/context-jury) | `0.3.18` | Check whether proposed context helps or harms an AI coding task. | `npx context-jury --help` |
| [@twomuchlabs/janitor](https://www.npmjs.com/package/@twomuchlabs/janitor) | `0.1.0` | Remove dead code and verify each cleanup with your project’s tests. | `npx @twomuchlabs/janitor --help` |
| [@twomuchlabs/oss-bounty-scout](https://www.npmjs.com/package/@twomuchlabs/oss-bounty-scout) | `0.1.0` | Triage GitHub issues and trace regressions to the commit that introduced them. | `npx @twomuchlabs/oss-bounty-scout --help` |
| [@twomuchlabs/patchfare](https://www.npmjs.com/package/@twomuchlabs/patchfare) | `0.1.0-alpha.6` | Track coding-agent token usage and costs by issue. | `npx @twomuchlabs/patchfare --help` |
| [@twomuchlabs/pr-archaeologist](https://www.npmjs.com/package/@twomuchlabs/pr-archaeologist) | `0.1.0` | Use Git history and decision records to explain why code was written. | `npx @twomuchlabs/pr-archaeologist --help` |
| [@twomuchlabs/yserve](https://www.npmjs.com/package/@twomuchlabs/yserve) | `0.1.0` | Route model requests to local or remote endpoints according to policy. | `npx @twomuchlabs/yserve --help` |

<!-- end npm catalog -->

## Getting started

Use Node.js 22.13 or newer with npm to run any command in the table. To keep a tool on your PATH, install its package globally. For example, to try Anti-Slop Linter on your staged changes:

```sh
npm install --global @twomuchlabs/anti-slop-linter
anti-slop-linter --staged
```

Some tools need additional software:

- **Cairn** uses `uv` to install its Python dependencies on first run. [Install uv](https://docs.astral.sh/uv/getting-started/installation/)
- **PR Archaeologist** needs Git and Python 3.10 or later. **OSS Bounty Scout** needs Git and Python 3.11 or later, plus the GitHub CLI for GitHub operations.
- **Context Jury** uses a local model for scoring. Run `npx context-jury setup-model` to download it before your first review.

## Catalog updates

A daily GitHub Actions job refreshes the table from the public npm registry. It includes packages maintained by the `twomuchlabs` npm account, including unscoped packages such as `context-jury`. Maintainers can also run the **Refresh npm catalog** workflow manually or run `node scripts/refresh-catalog.mjs` locally. [TwoMuchLabs on npm](https://www.npmjs.com/~twomuchlabs)
