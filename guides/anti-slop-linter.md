[← Tool directory](../README.md) · Code review

# Anti-Slop Linter

Review a diff for unnecessary branching, thin wrappers, and swallowed errors. Each finding points to a changed line so a reviewer can decide whether the extra code earns its place.

![Anti-Slop Linter workflow: Staged diff, then Pattern checks, then Review findings.](../assets/anti-slop-linter.png)

## Install

Node.js 18 or later, npm, and Git. The npm package includes binaries for macOS (Intel and Apple silicon), Linux (x64 and ARM64), and Windows x64.

```sh
npm install --global @twomuchlabs/anti-slop-linter
anti-slop-linter --help
```

For a one-time run:

```sh
npx @twomuchlabs/anti-slop-linter --help
```

## Review a staged change

Stage a change you want to review, then run this inside the repository:

```sh
anti-slop-linter --staged
```

Read the file, line number, rule, and suggested simplification for each finding. Use `--worktree` to include unstaged edits and new files. The report leaves your diff available for review.

[Learn more on the Anti-Slop Linter site](https://twomuchlabs.com/anti-slop-linter/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/anti-slop-linter?activeTab=versions)
