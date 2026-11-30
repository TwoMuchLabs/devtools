[← Tool directory](../README.md) · Code review

# Cairn

Capture the lesson from a security fix and reuse it during code review. Cairn scans a checkout with rules and their test cases so reviewers can find the same mistake when it appears elsewhere.

![Cairn workflow: Fixed mistake, then Tested lesson, then Code review.](../assets/cairn.png)

## Install

Node.js 18 or later and npm. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and make it available on your PATH. On first use, uv installs the bundled Python package and its dependencies in an isolated environment. Scanning also needs a supported rule engine, which the doctor command checks.

```sh
npm install --global @twomuchlabs/cairn
cairn --help
```

For a one-time run:

```sh
npx @twomuchlabs/cairn --help
```

## Check the scanner and run a review

From the root of a repository you maintain:

```sh
cairn doctor
```

If the doctor reports a missing engine, run `cairn doctor --fix` to install it. Once the engine check passes, scan the checkout:

```sh
cairn hunt
```

The hunt report lists findings by lesson and source location. Review hits in context before changing the code.

[Learn more on the Cairn site](https://cairn.twomuchlabs.com/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/cairn?activeTab=versions)
