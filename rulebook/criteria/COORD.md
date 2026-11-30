COORD — Coordination duties (the rulebook Part II #6, #7, #11).
- When the body or thread shows this PR blocks another open item, or is blocked by one, a
  `WAITING`/`HOLDING` comment naming both sides must exist. The rulebook requires it on
  both threads.
- A coordination comment opens with one of the nine closed-set labels and nothing else; a
  comment whose first non-blank line is any other word is not a coordination comment and
  does not satisfy this check.
- EVERY agent-authored PR body and agent comment ends with the session footer: the
  `Agent:` line FIRST, naming the work slug, the harness and that harness's session id,
  and the `Assisted-by:` line LAST. A body without a well-formed `Agent:` line BLOCKS,
  contended or not: it is how a PR is traced to the session that made it.
- A successor PR names its predecessor.
The verbs themselves stay coordination metadata, never findings (see "Agent identity &
coordination" below). What this check verifies is that the required ones are present.

