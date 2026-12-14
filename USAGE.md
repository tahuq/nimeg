# nimeg usage

Use nimeg when you want inline handlers on HTML pages to fail loudly in CI instead of quietly in production.

```sh
npx nimeg sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
