[← Tool directory](../README.md) · Code review

# API Changelog Guard

Check a proposed SDK call against the library version in your lockfile. For example, a React API can be valid in one major version and removed in the next. The guard uses your installed version to decide which rules apply.

![API Changelog Guard workflow: Pinned SDK, then Changed API call, then Migration hint.](../assets/api-changelog-guard.png)

## Install

Node.js 18 or later, npm, and a Git checkout. Prebuilt binaries cover macOS Intel and Apple silicon, Linux x64 (GNU), and Windows x64.

```sh
npm install --global @twomuchlabs/api-changelog-guard
api-changelog-guard --help
```

For a one-time run:

```sh
npx @twomuchlabs/api-changelog-guard --help
```

## Check an SDK upgrade

In a repository with a lockfile, stage the API changes and run:

```sh
api-changelog-guard versions
api-changelog-guard check --staged
```

The first command shows detected dependency versions. The second reports matching deprecated or breaking calls in the staged change. Use `api-changelog-guard rules` to see which libraries have checks.

[Learn more on the API Changelog Guard site](https://twomuchlabs.com/api-changelog-guard/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/api-changelog-guard?activeTab=versions)
