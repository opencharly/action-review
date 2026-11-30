PIL — RDD / ADE / SDD:
- **RDD**: whenever the change fixes or implements behaviour, RDD's instrument is the R12
  spike round — verify it under R12. A HIGH-RISK assumption the plan rests on (composition at
  latest resolver-picked versions, a new architecture mechanism) is also proven on a
  `disposable: true` bed, not from doc/code reading alone: verify the body names the risk and
  the bed result.
- **ADE**: EVERY new/changed candy in the diff must ship a non-empty `description:` AND a
  `plan:` with ≥1 deterministic `check:` step. `charly box validate` hard-errors otherwise —
  cross-check the candy diff for these fields. If either is absent, BLOCK.
- **SDD — CUE-source mandate, zero tolerance**: from the diff, verify every sub-item:
  (a) If `schema/*.cue`, `compiled_plugins:`, or `*.proto` files changed, the corresponding
  `*_gen.go` should also change in the same commit. A naked hand-edit of a generated file
  with no source change BLOCKS. (b) A NEW `*_wire.go` / `params` struct in the diff that
  looks generated must be from a `schema/*.cue` def — if it appears hand-written, flag it.
  (c) For a plugin that adds authored input, the diff should include a `.cue` schema file;
  hand-parsed `map[string]any` instead of the generated typed struct BLOCKS.
  (d) Check for the banned patterns: `@go(-)` tags, hand-written schema-shaped types outside
  the known exceptions (`union_types.go`, `hand_state_types.go`, `charly_names.go`,
  `plugin.proto`). A new exception without an RCA + spike explanation in the body BLOCKS.
  (e) If the body claims `task cue:gen` was run as a no-op, verify the diff does not contain
  a generated file change without a corresponding source change — that would indicate drift
  or a failed regeneration.

