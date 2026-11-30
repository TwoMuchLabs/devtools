[← Tool directory](../README.md) · Agent operations

# Context Jury

Review material before giving it to a coding agent. Context Jury compares a candidate excerpt with the task and produces a receipt that explains whether the host should admit, quarantine, or block the material.

![Context Jury workflow: Task + excerpt, then Local review, then Admission receipt.](../assets/context-jury.png)

## Install

Use Node.js 22.9 or later with npm, or Node.js 20.17 or later in the 20.x line. Local model scoring requires a compatible native llama.cpp runtime. The setup command downloads the model on first use.

```sh
npm install --global context-jury
context-jury --help
```

For a one-time run:

```sh
npx context-jury --help
```

## Review a candidate excerpt

Set up the model once, then assess a short release note against a specific task:

```sh
context-jury setup-model
context-jury --review-only --task "Check the retry limit" --candidate "The retry limit is three attempts." --source document
```

Read the decision and reasons in the JSON result. If the local model is unavailable, the CLI can return `quarantine` and explain that setup is needed. In the default human-review mode, a promising excerpt can still return `quarantine`. The host or reviewer decides what goes into the agent’s context.

[Learn more in the published package README](https://www.npmjs.com/package/context-jury#readme) · [npm releases](https://www.npmjs.com/package/context-jury?activeTab=versions)
