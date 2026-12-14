# nimeg

Use nimeg when you want inline handlers on HTML pages to fail loudly in CI instead of quietly in production.

Inline handlers checks for HTML pages (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## The problem

Edge cases drive this project. Example one: browsers repair broken markup differently than strict parsers. Example two: a canonical link only helps when it points to a reachable page.

## Quick start

```sh
npx nimeg sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Inline event handlers block a strict content security policy.
- Heading levels are often skipped, which hurts navigation for screen readers.
- The lang attribute affects hyphenation and screen reader voice.

## Setup

```sh
npm install github:tahuq/nimeg
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] nimeg page=1 browsers repair broken markup differently than strict parser
[OK] nimeg page=2 a canonical link only helps when it points to a reachable pa
[OK] nimeg page=3 inline event handlers block a strict content security policy
[WARN] nimeg page=4 heading levels are often skipped, which hurts navigation for
[OK] nimeg page=5 the lang attribute affects hyphenation and screen reader voi
[WARN] nimeg page=6 relative links resolve against the base element when one is 
[OK] nimeg page=7 browsers repair broken markup differently than strict parser
[FIXABLE] nimeg page=8 a canonical link only helps when it points to a reachable pa
[FIXABLE] nimeg page=9 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
