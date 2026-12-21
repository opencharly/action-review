# action-review — the org AI PR-review gate's contract (charly config)

This repo declares the org's AI PR-review gate **contract**: everything except secrets is
configured here in `charly.yml` (the `review-contract` candy), and secrets arrive as GitHub
secrets → job env vars. The workflow that RUNS the gate is the org-required
`charly/pr-validator` (`opencharly/.github` `pr-validator.yml`), applied by the org ruleset to
every pull request in every repo. This repo carries no review workflow of its own: a per-repo
`ai-review.yml` used to run the same engine and the same rulebook for a second, non-required
verdict on every head, and it was deleted as the duplication it was
(`opencharly/opencharly#1382`).

## Repos

- `opencharly/plugin-review` — the charly plugin (verb:pr + command:review).
- `opencharly/.github` — the org-required `charly/pr-validator` workflow that runs the gate.
- `opencharly/action-review` (this repo) — the contract it is configured from, the rulebook
  sources it reads, and the optional self-hosted runner image.

## Environment (`ai-review`)

Vars: AI_REVIEW_PROVIDER, AI_REVIEW_MODEL, AI_REVIEW_BASE_URL,
CHARLY_VERSION (a repo-scoped EMERGENCY pin of the review engine; empty, the normal state,
means the latest charly release), CONFIG_CHARLY_VERSION (the same kind of pin for the
`charly box validate` job alone), REVIEW_CONFIG_REF (the ref of this repo the gate checks out, default
`main`), REVIEW_RUNNER_LABEL (self-hosted opt-in), and the review-behaviour and
generation-bound knobs the engine reads. The rulebook is not a variable: the gate loads
`rulebook/rulebook.md` from its checkout as the engine's AI_REVIEW_PROMPT.
Secrets: AI_REVIEW_API_KEY. Automatic: GITHUB_TOKEN, PR_NUMBER.

### Swapping the model backend

The backend is exactly four org settings and no code names a provider: the variables
`AI_REVIEW_PROVIDER` (a label, also used for attribution), `AI_REVIEW_BASE_URL` and
`AI_REVIEW_MODEL`, and the secret `AI_REVIEW_API_KEY`. The engine speaks one OpenAI-compatible
chat-completions protocol with Bearer auth, so any endpoint that does serves the gate. The
engine has no defaults: it sends a request parameter (temperature, `top_p`, penalties, reasoning
effort, token caps) only when its variable is set, so a row below lists exactly the variables
that backend needs, and a variable it does not list stays unset. Only `AI_REVIEW_MODEL`,
`AI_REVIEW_BASE_URL` and `AI_REVIEW_PROMPT` are required. The engine itself needs no API key; the
Anthropic and Ollama Cloud endpoints do.

| Backend | `AI_REVIEW_PROVIDER` | `AI_REVIEW_BASE_URL` | `AI_REVIEW_MODEL` | Notes |
|---|---|---|---|---|
| Anthropic | `anthropic` | `https://api.anthropic.com/v1/` | `claude-sonnet-5-5` | set `AI_REVIEW_MAX_TOKENS` to at most `128000` and `AI_REVIEW_TEMPERATURE` to `1.0`; leave `AI_REVIEW_TOP_P`, `AI_REVIEW_FREQUENCY_PENALTY` and `AI_REVIEW_PRESENCE_PENALTY` unset; `AI_REVIEW_REASONING_EFFORT` is accepted at any value and has no effect on this endpoint, so the org holds `low` |
| Ollama Cloud (default) | `ollama-cloud` | `https://ollama.com/v1` | `deepseek-v4.1-flash` | set `AI_REVIEW_MAX_TOKENS` `393216`, `AI_REVIEW_TEMPERATURE` `1.0`, `AI_REVIEW_TOP_P` `0.95`, `AI_REVIEW_FREQUENCY_PENALTY` `0.5` and `AI_REVIEW_PRESENCE_PENALTY` `1.0`; the org holds `AI_REVIEW_REASONING_EFFORT` `low` |
| Local Ollama | `ollama` | `http://localhost:11434/v1` | the local model name | no secret needed; set only the request parameters that model wants |

The minimum for a local Ollama is the three required variables: `AI_REVIEW_MODEL`,
`AI_REVIEW_BASE_URL` and `AI_REVIEW_PROMPT` (the rulebook text). `AI_REVIEW_PROVIDER` is only a
label for attribution, and no secret is needed.

A swap is four steps, and the next run uses the result:

1. Set the secret from stdin: `gh secret set AI_REVIEW_API_KEY --org opencharly --visibility all`.
   Anthropic and Ollama Cloud need a key; a local Ollama needs none.
2. Set every variable the new row lists, `AI_REVIEW_PROVIDER`, `AI_REVIEW_BASE_URL` and
   `AI_REVIEW_MODEL` first and then the row's request parameters:
   `gh variable set <NAME> --org opencharly --visibility all --body <value>`.
3. Delete every request-parameter variable the new row does not list, so it stays unset:
   `gh variable delete <NAME> --org opencharly`. Moving from Ollama Cloud to Anthropic deletes
   `AI_REVIEW_TOP_P`, `AI_REVIEW_FREQUENCY_PENALTY` and `AI_REVIEW_PRESENCE_PENALTY` and lowers
   `AI_REVIEW_MAX_TOKENS` to at most `128000`.
4. A variable of the same name set on a repository overrides the org value for that repository,
   so remove or update it there too.

`AI_REVIEW_PROMPT` is not an org variable: the gate loads the rulebook from this repository's
`rulebook/rulebook.md` and passes its text. The Ollama Cloud row is the one the contract's `var:`
block in `charly.yml` declares.

## Self-hosted variant (optional)

```bash
TOKEN=$(gh api -X POST /orgs/opencharly/actions/runners/registration-token --jq .token)
charly config review-runner -e RUNNER_ORG=opencharly -e RUNNER_TOKEN="$TOKEN"
charly start review-runner
```
then set `REVIEW_RUNNER_LABEL=review-runner` in the repo/org environment. The
default path (ubuntu-latest) needs none of this — the org gate downloads the charly
release binary + welded-plugins tarball and runs the same steps against this contract.
