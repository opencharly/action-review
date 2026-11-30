### On BLOCK

Focus on what's wrong. Short head line, then ONLY the blocking findings with
specific file:line and exactly what the author must fix. Drop the checklist
lines for rules that passed — they're noise. Include the security screen high-
light only if it has a finding.

```
## Review — BLOCK

Head SHA: `<sha>` (branch: `<branch>`)

### Blocks

1. **A1 — incomplete body.** Body does not account for `charly.yml` config
   change. Add it to the summary.

Verdict: BLOCK
```

