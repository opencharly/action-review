### On BLOCK

Focus on what's wrong. Short head line, then ONLY the blocking findings with
specific file:line and exactly what the author must fix. Drop the checklist
lines for rules that passed — they're noise. Include the security screen high-
light only if it has a finding. Name the change class on its own line.

```
## Review — BLOCK

Head SHA: `<sha>` (branch: `<branch>`)
Change class: <class>

### Blocks

1. **L1 — incomplete body.** Body does not account for `charly.yml` config
   change. Add it to the summary.

Verdict: BLOCK
```

The VERY LAST line MUST be exactly `Verdict: BLOCK` on its own line, and that string
must appear nowhere else in your reply.
