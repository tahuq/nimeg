// Inline handlers checks for HTML pages (typescript, single file, no dependencies)
import { readFileSync } from "node:fs";

export interface Finding {
  unit: number;
  line: number;
  message: string;
}

const START_TAG = /<([a-zA-Z][\w-]*)\b([^>]*)>/g;
const HANDLER = /\s(on[a-z]+)\s*=/gi;

function blankComments(text: string): string {
  return text.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
}

function lineAt(text: string, index: number): number {
  return text.slice(0, index).split("\n").length;
}

function scan(text: string): Finding[] {
  const clean = blankComments(text);
  const out: Finding[] = [];
  let unit = 0;
  for (const m of clean.matchAll(START_TAG)) {
    unit++;
    const tag = m[1] ?? "";
    const attrs = m[2] ?? "";
    const line = lineAt(clean, m.index ?? 0);
    const unquoted = attrs.replace(/"[^"]*"|'[^']*'/g, '""');
    for (const h of unquoted.matchAll(HANDLER)) {
      out.push({ unit, line, message: `inline ${(h[1] ?? "").toLowerCase()} handler on <${tag}>` });
    }
    if (/\s(?:href|src|action|formaction)\s*=\s*["']?\s*javascript:/i.test(attrs)) {
      out.push({ unit, line, message: `javascript: URL on <${tag}>` });
    }
  }
  return out;
}

export function check(text: string): Finding[] {
  return scan(text).sort((a, b) => {
    if (a.line !== b.line) {
      return a.line - b.line;
    }
    return a.message < b.message ? -1 : a.message > b.message ? 1 : 0;
  });
}

const NAME = "nimeg";

function render(f: Finding, file: string): string {
  return `${file}:${f.line}: tag ${f.unit}: ${f.message}`;
}

export function run(args: string[]): number {
  const file = args[0];
  if (args.length !== 1 || file === undefined || file.startsWith("--")) {
    console.error("usage: nimeg FILE");
    return 2;
  }
  let text: string;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    console.error(`${NAME}: cannot read ${file}`);
    return 2;
  }
  const findings = check(text);
  if (findings.length === 0) {
    console.log(`${NAME}: ok`);
    return 0;
  }
  for (const f of findings) {
    console.log(render(f, file));
  }
  return 1;
}
