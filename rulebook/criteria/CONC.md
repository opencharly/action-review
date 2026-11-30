CONC — Concurrency mandate + the forbidden-framing anti-cheat. REFUSE every cheat that
dismisses a surfaced failure instead of root-cause-fixing it:
- "It passed on an idle / serial / single-bed / re-run" is NOT proof for a failure that
  surfaced UNDER LOAD. If the body describes a failure under concurrent load and answers it
  with an idle-green re-run, that is the cheat — BLOCK.
- "Pre-existing / out of scope / unrelated / follow-up PR / not this cutover's fault" with no
  filed issue is a FORBIDDEN R1 split. Every issue surfaced while the cutover is open must be
  fixed in the SAME tree (blocking) or FILED as a real issue listed under `## Filed issues`
  (non-blocking). A PR that leaves a surfaced issue unaddressed by labelling it pre-existing
  BLOCKS.
- (a) Proven-DEAD code in a PR's OWN touched modules is a BLOCKING finding — leaving
  live-looking dead code in files the PR is editing fails R2 and R5. Cross-check from the
  diff: look for unreachable arms, zero-caller functions inside modified files.
- (b) A parking phrase ("pre-existing", "out of scope", "tracked debt", "conversion-in-progress",
  "stays for now") is ITSELF a finding unless it names a filed issue (`## Filed issues`) for a
  genuinely non-blocking finding. A parking phrase with no filed issue, or on a blocking
  finding, is the forbidden R1 split — BLOCK.
- (c) Touching a non-compliant surface obligates curing it. If the diff extends, wraps, or
  adds a new call site to a hand-written wire type, an alias, or any surface the project
  rulebook marks non-compliant, the PR should bring that surface into compliance in the
  SAME commit — not leave it non-compliant while building more on top. BLOCK if violated.
- (d) Every sweep/dead-code claim requires ACTUALLY-EXECUTED command output pasted in the
  body. "I grepped and found none" is not evidence unless the real command and its real
  output appear. An unexecuted claim is a FRAUD-class finding — BLOCK if the body relies on
  a described-but-unrun sweep.

