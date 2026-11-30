#!/usr/bin/env node
// gen-rulebook.mjs — the review rulebook is the GENERATED artifact of rulebook/sources.txt.
//
// Why it exists: the rulebook in force was a hand-maintained org variable kept byte-equal to a
// committed copy by discipline alone, and it restated rule criteria that the rulebook also
// carried. One assembly, checked by a no-op gate, removes both failure modes:
//
//   1. the source list is ordered and explicit, so the prompt's section order is reviewable;
//   2. `--check` fails when rulebook/rulebook.md is not the output of its own sources, so a
//      hand-edit can never ship a prompt the sources do not produce;
//   3. every check id must be defined by exactly ONE source file, so one obligation has one
//      home — a second definition is a hard error, not a silent precedence rule.
//
// Usage: node scripts/gen-rulebook.mjs [--check] [--self-test]
// exit 0 clean · 1 finding

import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "..");
const DIR = "rulebook";

/** The closed set of check ids the gate defines. */
export const IDS = [
  ...["1", "2", "3", "4"].map((n) => `T${n}`),
  ...["1", "2", "3"].map((n) => `A${n}`),
  ...Array.from({ length: 13 }, (_, i) => `R${i}`),
  "HC", "PIL", "CONC", "ARCH", "DISP", "QUAL", "COORD",
];

const ID_LINE = /^([A-Z][A-Z0-9]*) — /gm;

/** Validate an assembled rulebook. Returns a list of findings (empty = clean). */
export function validate(text) {
  const findings = [];
  const defs = new Map();
  for (const m of text.matchAll(ID_LINE)) {
    const id = m[1];
    if (!IDS.includes(id)) continue;
    defs.set(id, (defs.get(id) ?? 0) + 1);
  }
  for (const [id, n] of defs) if (n > 1) findings.push(`check id ${id} is defined ${n} times — one obligation, one home`);
  const missing = IDS.filter((id) => !defs.has(id));
  if (missing.length) findings.push(`check id(s) with no source: ${missing.join(", ")}`);
  if (text.includes("@@UNRESOLVED@@")) findings.push("an unresolved marker reached the output");
  if (!text.endsWith("\n") || text.endsWith("\n\n")) findings.push("the rulebook must end with exactly one newline");
  if (text.trim() === "") findings.push("the rulebook is empty");
  return findings;
}

/** Assemble from an ordered source list. Throws on a missing or empty source. */
export function assemble(root, sources) {
  const parts = [];
  for (const rel of sources) {
    const p = join(root, rel);
    if (!existsSync(p)) throw new Error(`missing source ${rel} — the source list and the tree disagree`);
    const body = readFileSync(p, "utf8");
    if (body.trim() === "") throw new Error(`empty source ${rel} — a section with no text is a missing section`);
    parts.push(body.endsWith("\n") ? body : `${body}\n`);
  }
  return parts.join("");
}

function readSources(root) {
  const p = join(root, DIR, "sources.txt");
  if (!existsSync(p)) throw new Error("rulebook/sources.txt is missing");
  return readFileSync(p, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}

/** True when a committed artifact is not the output of its sources. */
export function drifted(committed, text) {
  return committed !== text;
}

function selfTest() {
  const ok = "R0 — a rule.\n";
  const cases = [
    ["a duplicated id", ok + ok, /defined 2 times/],
    ["an id with no source", ok, /with no source/],
    ["an unresolved marker", `${ok}R1 — x @@UNRESOLVED@@\n`, /unresolved marker/],
    ["two trailing newlines", `${ok}\n`, /exactly one newline/],
    ["an empty rulebook", "", /is empty/],
  ];
  let bad = 0;
  for (const [name, text, want] of cases) {
    const f = validate(text);
    if (!f.some((m) => want.test(m))) {
      console.error(`  FAIL  self-test did not catch ${name}`);
      bad += 1;
    } else {
      console.log(`  PASS  self-test catches ${name}`);
    }
  }
  const clean = IDS.map((id) => `${id} — x\n`).join("");
  if (validate(clean).length !== 0) {
    console.error("  FAIL  self-test rejects a clean rulebook");
    bad += 1;
  } else {
    console.log("  PASS  self-test accepts a clean rulebook");
  }
  // The ASSEMBLE guards, exercised for real: a temp root whose source list names a file that is
  // missing, and one that names an empty file. Without these the `missing source` / `empty source`
  // throws had no shipped test that fails when they are removed.
  const tmp = mkdtempSync(join(tmpdir(), "rulebook-selftest-"));
  try {
    writeFileSync(join(tmp, "empty.md"), "   \n");
    for (const [name, srcs] of [
      ["a missing source", ["missing.md"]],
      ["an empty source", ["empty.md"]],
    ]) {
      let threw = false;
      try {
        assemble(tmp, srcs);
      } catch {
        threw = true;
      }
      if (!threw) {
        console.error(`  FAIL  self-test did not catch ${name}`);
        bad += 1;
      } else {
        console.log(`  PASS  self-test catches ${name}`);
      }
    }
    // The DRIFT comparison, exercised both ways, so a `drifted()` that always returns false fails.
    if (!(drifted("x\n", "x\n") === false && drifted("x\n", "y\n") === true)) {
      console.error("  FAIL  self-test's drift comparison cannot discriminate");
      bad += 1;
    } else {
      console.log("  PASS  self-test's drift comparison discriminates equal from different");
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  return bad;
}

const argv = process.argv.slice(2);
if (argv.includes("--self-test")) process.exit(selfTest() === 0 ? 0 : 1);

let text;
try {
  text = assemble(repo, readSources(repo));
} catch (e) {
  console.error(`  FAIL  ${e.message}`);
  process.exit(1);
}
const findings = validate(text);
const target = join(repo, DIR, "rulebook.md");
if (argv.includes("--check")) {
  if (!existsSync(target)) {
    console.error("  FAIL  rulebook/rulebook.md is missing — run `node scripts/gen-rulebook.mjs`");
    process.exit(1);
  }
  const committed = readFileSync(target, "utf8");
  if (drifted(committed, text)) {
    console.error("  FAIL  rulebook/rulebook.md is NOT the output of rulebook/sources.txt — regenerate it");
    process.exit(1);
  }
  console.log(`  PASS  rulebook/rulebook.md is the output of its ${readSources(repo).length} sources (${Buffer.byteLength(text)} bytes (${text.length} chars))`);
} else if (findings.length === 0) {
  writeFileSync(target, text);
  console.log(`  WROTE rulebook/rulebook.md (${Buffer.byteLength(text)} bytes (${text.length} chars) from ${readSources(repo).length} sources)`);
}
for (const f of findings) console.error(`  FAIL  ${f}`);
process.exit(findings.length === 0 ? 0 : 1);
