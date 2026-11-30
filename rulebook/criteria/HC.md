HC — Hard Cutover by Default — one atomic phase. From the diff and commits: the change is
ONE cutover per repo and lands as ONE squash commit on `main`. On the `feat/` branch the
first push is the change, and each review round appends exactly one fix commit. That is
the rulebook's "Commit, push, land" and is NOT a finding. NO "Phase 2 / TODO /
will-do-next-time / deferred" work is left inside the cutover's own scope, and none of the
forbidden-excuse framings (difficulty / size / priority) justify a narrowed scope. Verify
no commit splits the cutover's own scope into separately-landable halves.

