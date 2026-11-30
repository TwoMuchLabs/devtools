[← Tool directory](../README.md) · Repository maintenance

# OSS Bounty Scout

Help maintainers make sense of incoming issues. Scout extracts reproduction details, error messages, and environment hints from a report. Maintainers can use those details to decide what needs investigation or clarification.

![OSS Bounty Scout workflow: Issue text, then Parse the report, then Triage details.](../assets/oss-bounty-scout.png)

## Install

Node.js 18 or later, npm, Git, and Python 3.11 or later. Use `python3` on macOS/Linux or the `py -3` launcher on Windows. GitHub-backed commands also require the GitHub CLI with access to the repository.

```sh
npm install --global @twomuchlabs/oss-bounty-scout
oss-bounty-scout --help
```

For a one-time run:

```sh
npx @twomuchlabs/oss-bounty-scout --help
```

## Read a bug report locally

Save the example as `issue.json` in your current directory:

```json
{"number": 12, "title": "Export skips the last row", "body": "Expected 3 rows in the CSV. The export contains 2."}
```

Then parse the report:

```sh
oss-bounty-scout parse --issue-file issue.json
```

The parser prints the details it could extract from the supplied text. This first run reads a local fixture and needs neither a GitHub issue nor credentials.

[Learn more on the OSS Bounty Scout site](https://twomuchlabs.com/oss-bounty-scout/) · [npm releases](https://www.npmjs.com/package/@twomuchlabs/oss-bounty-scout?activeTab=versions)
