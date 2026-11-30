ARCH — THE ARCHITECTURE GATE. Validate the PR's PLACEMENT, not just its code. Derive what
the functionality IS — independent of where the author put it — then apply:

- **GOAL-FIT.** Does the PR advance (or at minimum not regress) charly's goals — the
  plugin-host END-STATE? A locally-CORRECT PR that moves the architecture BACKWARD
  (capability code into core, a re-coupled seam) is CHANGES-REQUESTED even with every test
  green.

- **THE PLACEMENT TEST — is each piece at the RIGHT layer?**
  - core (`charly/`) ONLY IF it is plugin loading, the provider registry/transports,
    prescan-dispatch, or the reverse-channel broker — anything ELSE in core is wrong layer.
  - sdk ONLY IF it is a kind-blind, reusable MECHANISM consumed by more than one plugin
    (or a plugin + the host) with sdk-only deps (→ a kit), or a wire SHAPE (→ `spec`,
    CUE-first).
  - candy (a plugin) for every CAPABILITY (verbs, kinds, commands, deploy/build/check
    behaviours, policies).

- **THE COUNTERFACTUAL.** For each layer the PR touches, ask explicitly: "would this be
  BETTER one layer further OUT?" (core→sdk, sdk→candy) — the bias is OUTWARD.

- **Mechanical sub-checks (deterministic):**
  - No new or grown `charly/*_aliases.go` re-export — alias files have NO migration
    exception. If the diff adds or grows an alias file, BLOCK.
  - No NEW `charly/` import of an sdk mechanism kit (`kit`/`deploykit`/`buildkit`/
    `loaderkit`/`vmshared`/…) — EXCEPT the residual-call-site import created when a
    mechanism's BODY moves OUT of core in the SAME PR (net core-LOC NEGATIVE), with each
    residual site inventoried "until-K<n>". An import that brings capability INTO core, or
    one without the same-PR body-move, stays a blocker.
  - A `*Legacy*`-named identifier introduced alongside a body move is a relocation smell —
    flag it; a redesign that DROPS the "Legacy" name+shape is expected.

- **VERDICT DUTY.** Your output must state the placement verdict explicitly — `placement:
  CORRECT` or `placement: SHOULD-BE-<core|sdk|candy> (<what moves where>)` — alongside
  a per-item trace.

