QUAL — Clean architecture + code-quality gates (Go changes where applicable). From the diff:
- Check for `gofmt`-dirty code (visible in diff as formatting-only hunks).
- Check for obvious lint issues visible in the diff (dead code, unused params, shadowed vars).
- Repo invariants where touched: lowercase-hyphenated names; global top-level name uniqueness.
- Judge the diff directly for issues those gates would catch. Two mechanical gates now run
  INSIDE this required check, so do not police them in prose: the workflow fails if ANY check
  run on THIS head did not pass (after waiting for the ones still in flight), and it runs the
  repo's DECLARED golangci-lint config where one exists. Branch protection itself requires
  only `validate / validate` — a repo's own `ci` is enforced by that first gate, NOT by branch
  protection (see ground rule 5). A NEW finding visible in the diff that would be caught by
  these gates BLOCKS regardless of CI status.

