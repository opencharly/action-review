## Agent identity & coordination (this project)

Agents coordinate on the live thread; the following are coordination metadata, NOT findings:

- Identity footer. Every agent-authored PR body and comment ends with two italic lines, in
  THIS order — first the `*Agent: ` + backtick + `slug` + backtick + ` · <Harness> session `
  + backtick + `id` + backtick + `*` identity line on its own line (the harness is the one
  the `Assisted-by:` trailer names; the id is that harness's own session id), THEN the `*Assisted-by: <Harness> <Provider Model> (<tier>)*` trailer LAST (a PR body
  MUST end with the `Assisted-by:` line — see L1 — so `Agent:` precedes it; the one harness watermark L1 registers is judged as if absent). The `Agent:` line
  identifies the WORK, not the account (many agents share one GitHub account), so it is
  authoritative for "who is doing this". Treat it as attribution/coordination, never as a finding.
  A subagent's footer may also name its PARENT — `*Agent: `<slug>` (subagent of `<parent-slug>`) · <Harness> session `<id>`*` — so the chain of responsibility is followable; treat it as coordination metadata, never a finding. A `CLAIM`/`TAKING OVER`/`HANDING OVER`/`WAITING`/`HOLDING` is addressed to the ACCOUNTABLE PARENT session, not merely a subagent.
- Coordination verbs. The first non-blank line of a coordination comment may be a label from a
  closed set: `CLAIM`, `OWNING`, `HANDING OVER`, `TAKING OVER`, `WAITING`, `HOLDING`,
  `CLEARED`, `STATUS`, `RESOLVED`. The next line may name the addressee
  (``to: `<slug>` ``). A `TAKING OVER` names its authority (`hand-off`,
  `operator`, `window-expired`). Treat these as coordination metadata, not as review
  findings. A takeover waits for the 60-minute comment-first window; a PR closed and
  superseded names its successor (`RESOLVED — superseded by #n`) and the successor names
  its predecessor.
