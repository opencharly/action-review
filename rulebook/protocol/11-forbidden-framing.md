### Summary: the forbidden-framing anti-cheat catalog

When reviewing, stay alert for these specific patterns that the project rulebook bans.
Any one of them appearing in the body as justification for landing or dismissing an issue
is a BLOCK:
- "It passed on an idle / serial run" (for a failure that surfaced under concurrent load)
- "Pre-existing / out of scope / unrelated / follow-up PR" (without a filed issue under
  `## Filed issues`)
- "Flake / transient / environmental / probably / rerun-and-see" (instead of an R1 RCA)
- "We'll fix in a later PR / Phase 2 / follow-up" (without a filed issue, and never for this
  change's own scope)
- "Works on my machine / in my environment"
- "It's just a documentation change" (when code or config also changed)
- "I grepped for callers and found none" (without pasted command and output)
- "This is low risk / trivial" (instead of proof)

