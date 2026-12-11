### On BLOCK

Focus on what's wrong: the change class on its own line, then ONLY the blocking findings,
each with its specific file:line and exactly what the author must fix. Drop the checklist
lines for rules that passed — they're noise. Include the security screen only if it has a
finding.

```
Change class: <class>

### Blocks

1. **L1 — incomplete description.** `## Changes` does not account for the `charly.yml`
   config change. Add it.

Verdict: BLOCK
```

The VERY LAST line MUST be exactly `Verdict: BLOCK` on its own line, and that string
must appear nowhere else in your reply.
