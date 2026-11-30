[← Tool directory](../README.md) · Repository maintenance

# Janitor

Find cleanup candidates such as dead files, unused exports, stale feature flags, and outdated dependencies. Preview the candidates first. During an applied cleanup, Janitor runs the project’s checks after each step and rolls back a failing step.

![Janitor workflow: Repository, then Cleanup scan, then Candidate list.](../assets/janitor.png)

## Install

Node.js 20 or later, npm, and Git. Use a repository with a working build or test command before applying cleanups.

```sh
npm install --global @twomuchlabs/janitor
janitor --help
```

For a one-time run:

```sh
npx @twomuchlabs/janitor --help
```

## Preview repository cleanup

From the project root, run a dry scan:

```sh
janitor scan
```

Review the proposed changes and their categories. When you want Janitor to apply verified steps on a new branch, start from a clean worktree and use `janitor run`.

[Learn more on the Janitor site](https://twomuchlabs.com/janitor/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/janitor?activeTab=versions)
