# Evidence: persist isolated review results

Inspected checkpoint: Governance Kit `main` at `4aab4c1a`. The same helper code
is installed in the consuming project where the incident occurred.

## Code path

- `.openspec-kit/lib/session-handoff/review.mjs`, around line 237: the helper
  collects the reviewer output with `run(['logs', id, '--filter', 'text'])` and
  passes it to `validateReviewResult`. The result object carries
  `review: text`.
- The same file writes only the review packet (line 231) and the delivery diff
  (line 63). Both go to temporary directories that the helper removes in
  `finally` blocks.
- `.openspec-kit/bin/session-handoff.mjs`, lines 81–82, prints the result object
  once with `process.stdout.write(JSON.stringify(result))`.
- The reviewer session is ended during cleanup. The result object reports
  `cleanup`.

## Incident, 2026-11-04 (sanitized)

- Context: an effectively-new isolated Plan Review (round 21) of a consuming
  project's change, on a strong reviewer model with high reasoning.
- The helper returned a valid result containing ten findings. The presiding
  agent's shell command piped the JSON through a step that kept only the last
  6,000 characters, so only Findings 8–10 were visible.
- The agent searched temporary and cache folders, found no copy and told the
  owner that Findings 1–7 were lost. It offered a re-run that needed owner
  approval.
- On the owner's follow-up, the full result, about 23 KB with all ten finding
  headings, was found in the reviewer's Pi session JSONL under
  `~/.pi/agent/sessions/<worktree-slug>/`. No re-run was needed.

## Prior related fixes

- `openspec/changes/archive/2026-10-16-validate-local-review-results`: the
  helper discarded format-failing but usable output.
- `openspec/changes/archive/2026-10-29-recoverable-session-handoff-interruption`:
  a shell time limit killed the blocking helper before it returned the result.
