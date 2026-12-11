## Agent identity & coordination (this project)

Agents coordinate on the live thread; the following are coordination metadata, NOT findings:

- Identity footer. Every agent-authored PR body and comment ends with the `Agent:` line and
  the `Assisted-by:` line LAST, in that order (L1 owns the exact form, the one watermark and
  the model-free variant). The `Agent:` line names the WORK slug, so it is authoritative for
  "who is doing this"; a subagent's footer may also name its parent
  (`*Agent: `<slug>` (subagent of `<parent-slug>`) · <Harness> session `<id>`*`). Treat it as
  coordination metadata, never a finding. A `CLAIM`/`TAKING OVER`/`HANDING OVER`/`WAITING`/
  `HOLDING` is addressed to the ACCOUNTABLE PARENT session, not merely a subagent. HOP's form
  is equally valid, and its whole form is this: a HOP message's header and a body's trailer block
  carry `From:` (the WORK slug), `Harness:`, `Session:`, `Model:`, `Confidence:`, and
  `Parent:` for a sub-agent; `From:` is a claim, not a proof, so where a rule relies on a
  message — a keeper sign-off — the posting ACCOUNT decides.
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
