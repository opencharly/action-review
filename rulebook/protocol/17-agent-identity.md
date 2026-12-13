## Agent identity & coordination (this project)

Agents coordinate on the live thread; the following are coordination metadata, NOT findings:

- Identity. A description ends with HOP's trailer block (L1 owns its exact form, the one
  watermark and the model-free variant). A HOP message carries `From:` (the WORK slug,
  authoritative for "who is doing this") in its header, and `Harness:`, `Session:`, `Model:`,
  `Confidence:` and, for a sub-agent, `Parent:` in its footer. Treat them as coordination
  metadata, never a finding. `From:` is a claim, not a proof, so where a rule relies on a
  message — a keeper sign-off — the posting ACCOUNT decides.
- Coordination. A HOP message's verb, `To:` and `Head:` are coordination metadata, not review
  findings. A claim from a quiet owner follows `HOP.md` section 8: `## ASK takeover <utc>`
  `To:` the owner, and the asker's `CLAIM` from `<utc>`, another agent's from `<utc>` + Time.
  A PR closed at the round limit names its successor, and the successor its predecessor
  (rule 15).
