# action-review

This repository is retired ([opencharly/opencharly#2386](https://github.com/opencharly/opencharly/issues/2386)). Nothing reads it.

It held the rulebook of OpenCharly's pull request review. The review judges by the rules that authors
work by, and they live in the umbrella, [`opencharly/opencharly`](https://github.com/opencharly/opencharly):

| You want | Read |
|---|---|
| the rules, and what each id in a finding means | [`AGENTS.md`](https://github.com/opencharly/opencharly/blob/main/AGENTS.md), "What the validator checks" |
| the instructions the reviewing model gets | [`scripts/gh/validator/prompt.md`](https://github.com/opencharly/opencharly/blob/main/scripts/gh/validator/prompt.md) |
| how a rule is changed, and from when it counts | [`org-gate.md`](https://github.com/opencharly/opencharly/blob/main/.agents/skills/repo-setup/references/org-gate.md#changing-what-the-validator-enforces), "Changing what the validator enforces" |
| whose approval the change needs | [`AGENTS.md`](https://github.com/opencharly/opencharly/blob/main/AGENTS.md), C12, "The guarded surfaces" |
| the workflow that runs the review | [`pr-validator.yml`](https://github.com/opencharly/.github/blob/main/.github/workflows/pr-validator.yml) in `opencharly/.github` |
| the review engine and its settings | [`opencharly/plugin-review`](https://github.com/opencharly/plugin-review) |

File an issue in the repository that holds what is wrong: the rules and the model's instructions in
`opencharly/opencharly`, the workflow in `opencharly/.github`, the engine in `opencharly/plugin-review`.
