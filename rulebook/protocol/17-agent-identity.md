## Agent identity & coordination (this project)

Agents coordinate on the live thread; the following are coordination metadata, NOT findings:

- Identity. A description ends with HOP's trailer block (L1 owns its exact form, the one
  watermark and the model-free variant), and a HOP message carries the same fields as its
  header: `From:` (the WORK slug, authoritative for "who is doing this"), `Harness:`,
  `Session:`, `Model:`, `Confidence:`, and `Parent:` for a sub-agent. Treat them as
  coordination metadata, never a finding. A `CLAIM`, `RELEASE` or `ASK` is addressed to the
  ACCOUNTABLE PARENT session, not merely a sub-agent. `From:` is a claim, not a proof, so where
  a rule relies on a message — a keeper sign-off — the posting ACCOUNT decides.
- Coordination verbs. The first non-blank line of a coordination comment may be a label from a
  closed set: `CLAIM`, `OWNING`, `HANDING OVER`, `TAKING OVER`, `WAITING`, `HOLDING`,
  `CLEARED`, `STATUS`, `RESOLVED`. The next line may name the addressee
  (``to: `<slug>` ``). A `TAKING OVER` names its authority (`hand-off`,
  `keeper`, `window-expired`). Treat these as coordination metadata, not as review
  findings. A takeover waits for the 60-minute comment-first window; a PR closed and
  superseded names its successor (`RESOLVED — superseded by #n`) and the successor names
  its predecessor. A HOP message opens with `## ` and one of `RCA`, `SPIKE`, `PLAN`, `CLAIM`,
  `RELEASE`, `DONE`, `PASS`, `BLOCK`, `ASK`, `ANSWER`, then a blank line, `From:` and one
  `To:` line per addressee; it is coordination metadata too, and a claim from a quiet owner
  (a `CLAIM` after an `ASK` to the owner left unanswered for T) is the same window.
