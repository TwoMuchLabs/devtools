[← Tool directory](../README.md) · Agent operations

# Agent Watch

See which coding agents are running on your machine and which ones share a checkout. Use it when two sessions are working on the same repository and you need to know who is editing what.

![Agent Watch workflow: Local sessions, then Shared checkout, then Collision report.](../assets/agent-watch.png)

## Install

Node.js 18 or later and npm. The npm package includes binaries for macOS (Intel and Apple silicon), Linux (x64 and ARM64), and Windows x64.

```sh
npm install --global @twomuchlabs/agent-watch
agent-watch --help
```

For a one-time run:

```sh
npx @twomuchlabs/agent-watch --help
```

## Inspect active sessions

From a terminal on the machine where your coding agents run:

```sh
agent-watch ps
agent-watch collisions
```

The process list shows each detected agent, its PID, resource use, and working directory. The collision view groups shared checkouts and reports recorded overlaps. An empty list is a valid result when no supported agents are running.

[Learn more on the Agent Watch site](https://twomuchlabs.com/agent-watch/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/agent-watch?activeTab=versions)
