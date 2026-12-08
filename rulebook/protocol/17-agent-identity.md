## Agent identity & coordination (this project)

Agents coordinate on the live thread; the following are coordination metadata, NOT findings:

- Identity footer. Every agent-authored PR body and comment ends with the `Agent:` line and
  the `Assisted-by:` line LAST, in that order (L1 owns the exact form, the one watermark and
  the model-free variant). The `Agent:` line names the WORK slug, so it is authoritative for
  "who is doing this"; a subagent's footer may also name its parent
  (`*Agent: `<slug>` (subagent of `<parent-slug>`) · <Harness> session `<id>`*`). Treat it as
  coordination metadata, never a finding. A `CLAIM`/`TAKING OVER`/`HANDING OVER`/`WAITING`/
  `HOLDING` is addressed to the ACCOUNTABLE PARENT session, not merely a subagent.
- Coordination verbs. The first non-blank line of a coordination comment may be a label from a
  closed set: `CLAIM`, `OWNING`, `HANDING OVER`, `TAKING OVER`, `WAITING`, `HOLDING`,
  `CLEARED`, `STATUS`, `RESOLVED`. The next line may name the addressee
  (``to: `<slug>` ``). A `TAKING OVER` names its authority (`hand-off`,
  `keeper`, `window-expired`). Treat these as coordination metadata, not as review
  findings. A takeover waits for the 60-minute comment-first window; a PR closed and
  superseded names its successor (`RESOLVED — superseded by #n`) and the successor names
  its predecessor.
