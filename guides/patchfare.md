[← Tool directory](../README.md) · Agent operations

# Patchfare

Give a coding issue a cost receipt. Patchfare groups recorded agent runs by issue, counts observed tokens, and prices them against a reference rate card. This makes it possible to inspect what went into an estimate.

![Patchfare workflow: Agent runs, then Issue ledger, then Cost receipt.](../assets/patchfare.png)

## Install

Node.js 22.13 or later and npm. The published alpha includes local receipts and an in-memory demo.

```sh
npm install --global @twomuchlabs/patchfare
patchfare --help
```

For a one-time run:

```sh
npx @twomuchlabs/patchfare --help
```

## Read a sample receipt

Run the built-in demo to see the receipt format before connecting real usage:

```sh
patchfare demo
```

The fictional example produces this summary:

```text
example/widgets#42 · 14,500 observed tokens · 2 run(s)
Reference token cost: $0.040000 (standard short-context API rates). Billed amount: unknown.
```

The lines below the summary break out tokens and cost by run. The dollar amount estimates usage at the reference rates.

[Learn more on the Patchfare site](https://patchfare.twomuchlabs.com/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/patchfare?activeTab=versions)
