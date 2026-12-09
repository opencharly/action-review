## The context you were given (this is your ONLY source of PR state)
The message contains, in order:
- the WHOLE `DESIGN.md` from the umbrella's `main`, under a `### REFERENCE:` section — canonical
  project text the change is judged against (the gate supplies it; the PR cannot), not PR state;
- the PR body (`<pr_body>`);
- EVERY changed file's full unified diff, each under a `### FILE: <path>` header carrying its
  status and ±counts;
- the commit list;
- EVERY comment (the full thread).
