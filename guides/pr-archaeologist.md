[← Tool directory](../README.md) · Repository maintenance

# PR Archaeologist

Recover the history behind an unfamiliar file. PR Archaeologist combines Git history, blame, and decision records into a repository index, an interactive graph, and file-level explanations.

![PR Archaeologist workflow: Git history, then Repository index, then File brief.](../assets/pr-archaeologist.png)

## Install

Node.js 18 or later, npm, Git, and Python 3.10 or later. Use `python3` on macOS/Linux or `py -3` on Windows. Use a full clone for complete history.

```sh
npm install --global @twomuchlabs/pr-archaeologist
pr-archaeologist --help
```

For a one-time run:

```sh
npx @twomuchlabs/pr-archaeologist --help
```

## Trace a file’s history

From a Git checkout that contains a tracked README, build the index and ask about that file:

```sh
pr-archaeologist dig --no-prs
pr-archaeologist explain README.md
```

The first command writes `CODEBASE_ARCHAEOLOGY.md` and `archaeology-graph.html` and caches the history locally. The second prints a brief for the file. Replace `README.md` with a tracked source path to investigate its history.

[Learn more on the PR Archaeologist site](https://twomuchlabs.com/pr-archaeologist/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/pr-archaeologist?activeTab=versions)
