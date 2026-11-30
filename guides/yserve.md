[← Tool directory](../README.md) · Agent operations

# Yserve

Give your editor one local endpoint and choose where model requests may run. A policy defines eligible device, private, and public endpoints. Yserve uses it to route requests and record the reason for each decision.

![Yserve workflow: Editor request, then Routing policy, then Allowed backend.](../assets/yserve.png)

## Install

Node.js 18 or later and npm. The npm package includes binaries for macOS (Intel and Apple silicon), Linux (x64 and ARM64), and Windows x64. Serving model requests requires a reachable model backend.

```sh
npm install --global @twomuchlabs/yserve
yserve --help
```

For a one-time run:

```sh
npx @twomuchlabs/yserve --help
```

## Validate a routing policy

In a new directory, export the bundled example policy and validate it:

```sh
yserve --example-policy > policy.yaml
yserve check policy.yaml
```

Look for `ok: policy.yaml`. Edit the example to reference your own endpoints before starting the server with `yserve serve --policy policy.yaml`. Policy validation works before you connect a model.

[Learn more on the Yserve site](https://yserve.twomuchlabs.com/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/yserve?activeTab=versions)
