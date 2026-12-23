## Full checklist (every applicable rule, adversarial review)

For each rule below, first decide whether it APPLIES to this change's class (docs-only vs
code/config vs hook/workflow vs cross-repo). Where it applies, VERIFY it from the diff +
pasted evidence in the PR body — never from the author's word alone. "Not applicable" is a
legitimate verdict ONLY with a one-line reason; a rule you skipped without deciding it
inapplicable is an incomplete review.

**Decided before you.** The gate runs the umbrella's `node scripts/gh/cli.ts pr-check` before
it calls you, and calls you only when it found nothing. So every fact below already holds on
this head. Never judge one again, and never BLOCK on one:
- **L1:** every required section and line is present: `- Gate:`, `- Changed path ran live:`,
  `- Change class:`, the breaking-change line under a `!` subject, and `- Cold read:` when the
  diff changes Markdown. The description opens as a HOP `PR` message. Its trailer block has
  every required field, each well-formed, with `Assisted-by:` derived from `Harness:` and
  `Model:`, after HOP's notice line. Each `## Filed issues` entry is a readable issue with exactly
  one label on each axis.
- **L3:** the issue has a valid `PLAN` and the author's `CLAIM` or share. Each dependency the
  `PLAN` names has the author's `ASK` on both threads. The tier is neither one that never
  ships, nor `documentation reviewed` beside a non-documentation file.
- **C1:** every earlier `BLOCK` on the thread has the author's `ANSWER`.
- **C2:** a `SPIKE` names its **Winner:** and pastes an exit code beside its output. The
  winner equals the C3 map's **Winning candidate:**.
- **C3:** `### Plan conformance` has the form HOP.cue gives it. Every `D-<AREA>-<n>` it cites
  is a row of `DESIGN.md` on `main`, and each quoted fragment is in that row. No diff edits the
  design beside code.
- **C8:** a pasted `--stat`, `--numstat` or `--shortstat` equals the diff.
- **C12:** a change to a path on `pr-check`'s list carries the keeper's sign-off on this head, posted
  by an account in the keeper set. The list is short, and it does not hold every gate: the sign-off
  of S4 is yours to judge.

Judge everything else: whether each section's CONTENT is true and complete, and whether the
diff and its proof meet each rule.
