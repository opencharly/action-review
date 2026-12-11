## Agent identity & coordination (this project)

Agents coordinate on the live thread; the following are coordination metadata, NOT findings.
Each comes in ONE of two forms — the coordination comment and session footer, or the Hive
Optimization Protocol (the umbrella's `HOP.md`) — and either is a pass.

- Identity. An agent-authored PR body and comment carry the session footer — the `Agent:` line
  and the `Assisted-by:` line LAST, in that order (L1 owns the exact form, the one watermark and
  the model-free variant) — or HOP's header fields: a HOP message's header (`From:`, `To:`,
  `Harness:`, `Session:`, `Parent:`, `Model:`, `Confidence:`, `Head:`) and a body's trailer
  block (L1). `From:` or the `Agent:` line names the WORK slug, so it is authoritative for "who
  is doing this"; a sub-agent names its parent (`Parent:`, or `(subagent of …)` in the footer).
  `From:` is a claim, not a proof: where a rule relies on a message — a keeper sign-off — the
  posting ACCOUNT decides (the keeper sign-off section).
- Verbs. A coordination comment opens with one of `CLAIM`, `OWNING`, `HANDING OVER`,
  `TAKING OVER`, `WAITING`, `HOLDING`, `CLEARED`, `STATUS`, `RESOLVED`; a HOP message with
  `## ` and one of `RCA`, `SPIKE`, `PLAN`, `CLAIM`, `RELEASE`, `DONE`, `PASS`, `BLOCK`, `ASK`,
  `ANSWER`. Treat both as coordination metadata, not as review findings. A takeover waits for
  the 60-minute window (a HOP claim from a quiet owner, after an `ASK` unanswered for T, is the
  same window); a PR closed and superseded names its successor, and the successor names its
  predecessor.
