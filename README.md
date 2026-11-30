![TwoMuchLabs developer tools. A field guide to code review, repository maintenance, and agent operations.](assets/directory.png)

# TwoMuchLabs Devtools

Command-line tools for developers working with coding agents. Review what an agent changed, trace the history of an unfamiliar repository, or see what a session cost. Each tool has its own install guide and a first task you can try.

[Code review](#code-review) · [Repository maintenance](#repository-maintenance) · [Agent operations](#agent-operations) · [All packages on npm](https://www.npmjs.com/~twomuchlabs)

## Try a tool

From a Git repository with staged changes, review your diff for unnecessary complexity:

```sh
npx @twomuchlabs/anti-slop-linter --staged
```

Read the findings alongside `git diff --staged`. To keep the command on your PATH, run `npm install --global @twomuchlabs/anti-slop-linter`. [Anti-Slop Linter install guide](guides/anti-slop-linter.md)

## Find a tool

Select a tool name for prerequisites, installation, an example, and its project page. The npm column links to the published package. Node.js 22.13 or later with npm meets the Node version requirements of the current collection. Individual guides cover native platform and Python requirements.

<!-- begin npm catalog -->

### Code review

| Tool & install guide | What it does | Try it | npm |
| --- | --- | --- | --- |
| [Anti-Slop Linter](guides/anti-slop-linter.md) | Find unnecessary complexity in a Git diff. | `npx @twomuchlabs/anti-slop-linter --help` | [0.4.0](https://www.npmjs.com/package/@twomuchlabs/anti-slop-linter) |
| [API Changelog Guard](guides/api-changelog-guard.md) | Check staged code for API calls that break with the SDK versions you use. | `npx @twomuchlabs/api-changelog-guard --help` | [0.1.0](https://www.npmjs.com/package/@twomuchlabs/api-changelog-guard) |
| [Cairn](guides/cairn.md) | Turn security fixes into rules that catch the same mistake elsewhere. | `npx @twomuchlabs/cairn --help` | [0.1.0-dev.0](https://www.npmjs.com/package/@twomuchlabs/cairn) |

### Repository maintenance

| Tool & install guide | What it does | Try it | npm |
| --- | --- | --- | --- |
| [Janitor](guides/janitor.md) | Remove dead code and verify each cleanup with your project’s tests. | `npx @twomuchlabs/janitor --help` | [0.1.0](https://www.npmjs.com/package/@twomuchlabs/janitor) |
| [OSS Bounty Scout](guides/oss-bounty-scout.md) | Triage GitHub issues and trace regressions to the commit that introduced them. | `npx @twomuchlabs/oss-bounty-scout --help` | [0.1.0](https://www.npmjs.com/package/@twomuchlabs/oss-bounty-scout) |
| [PR Archaeologist](guides/pr-archaeologist.md) | Use Git history and decision records to explain why code was written. | `npx @twomuchlabs/pr-archaeologist --help` | [0.1.0](https://www.npmjs.com/package/@twomuchlabs/pr-archaeologist) |

### Agent operations

| Tool & install guide | What it does | Try it | npm |
| --- | --- | --- | --- |
| [Agent Watch](guides/agent-watch.md) | See which coding agents are running and detect overlapping file edits. | `npx @twomuchlabs/agent-watch --help` | [0.1.0](https://www.npmjs.com/package/@twomuchlabs/agent-watch) |
| [Context Jury](guides/context-jury.md) | Check whether proposed context helps or harms an AI coding task. | `npx context-jury --help` | [0.3.18](https://www.npmjs.com/package/context-jury) |
| [Patchfare](guides/patchfare.md) | Track coding-agent token usage and costs by issue. | `npx @twomuchlabs/patchfare --help` | [0.1.0-alpha.6](https://www.npmjs.com/package/@twomuchlabs/patchfare) |
| [Yserve](guides/yserve.md) | Route model requests to local or remote endpoints according to policy. | `npx @twomuchlabs/yserve --help` | [0.1.0](https://www.npmjs.com/package/@twomuchlabs/yserve) |

<!-- end npm catalog -->

## How the catalog stays current

The directory refreshes daily from the public npm registry. Maintainers can also trigger a refresh manually. [Refresh workflow](https://github.com/TwoMuchLabs/devtools/actions/workflows/refresh-catalog.yml)

New packages maintained by the `twomuchlabs` npm account appear under **More tools** with their npm documentation. To add an illustrated guide, add a page in `guides/`, put its image in `assets/`, and assign the package to a group in the [catalog script](scripts/refresh-catalog.mjs). Run `node scripts/refresh-catalog.mjs` to update the directory.
