# nimeg

nimeg is a TypeScript utility that inspects calendar files for vtimezone check issues and returns a precise exit code.

nimeg - vtimezone check for calendar files, in TypeScript

## More docs

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## Running it

```sh
npx nimeg sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.ical"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: lines longer than 75 octets must be folded, while exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Getting it

```sh
npm install github:tahuq/nimeg
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Recurrence rules with time zones expand differently across DST changes.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N events |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |

## Known gaps

Malformed events are flagged, not repaired.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Helping out

Bug reports with a tiny reproducing event get fixed first.

## Notes on calendar files

Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events.

## Sample output

```
nimeg [pass] event #1: lines longer than 75 octets must be folded
nimeg [note] event #2: exceptions to a recurrence are stored as separate RECURRENCE
nimeg [pass] event #3: recurrence rules with time zones expand differently across D
nimeg [repair] event #4: VTIMEZONE blocks can disagree with the current IANA rules
nimeg [repair] event #5: all-day events use DATE values, not midnight date-times
nimeg [repair] event #6: UID collisions make clients merge unrelated events
nimeg [repair] event #7: lines longer than 75 octets must be folded
nimeg [note] event #8: exceptions to a recurrence are stored as separate RECURRENCE
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- main: work in progress.
