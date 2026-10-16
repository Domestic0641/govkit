# Proposal

## Why

The session-handoff helper discards a local reviewer's output when the output
fails a format check the reviewer was never told about. The check needs the
result markers and a line starting with `Limitations`. The incident: an
Opus 5.5 / low review for change `fix-windows-upgrade-recognition-line-endings`
returned three usable findings under `**Limitation 1:**`-style headings. The
helper rejected the review as `review-result-malformed`, threw away the text and
forced a full external review round. The accepted rules currently require that
rejection: "invalid output … admits no partial result".

## What Changes

- **Validate, don't reject on format.** When the helper collects reviewer text,
  it returns that text with a validation report. The report says whether the
  markers and a limitations section were found, whether the size is within the
  limit, and lists specific problems. Format problems become warnings, not
  refusals.
- **The presiding agent decides usability.** When validation flags a problem,
  the presiding agent reads the returned text and records one decision:
  - *usable*: admit the text into Stage 1 and record the defects as review
    limitations;
  - *unusable*: record why, then use today's external-reviewer fallback.
- **No hidden format rule.** The review identity states the expected result
  shape, including a Limitations section. The check accepts close variants such
  as `Limitation 1:`.
- **Safety failures still refuse.** These are: a repository post-check failure,
  a cleanup failure, a timeout, no reviewer output collected at all, and output
  too large to return. Retries, reviewer follow-ups and automatic model
  substitution remain absent, as today.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: the isolated packet states the result shape. A collected
  result returns with a validation report instead of being refused for format.
  The presiding agent records a usability decision for flagged results. The
  safety refusals stay.

This changes accepted behavior; `skip_specs` does not apply.

## Impact

- Code: `.openspec-kit/lib/session-handoff/review.mjs` and focused cases in
  `tests/session-handoff.test.mjs`.
- Guidance: `.openspec-kit/standards/review-and-response.md` (Freeze a contained
  packet), `.openspec-kit/standards/isolated-agent-profiles.md`, and the isolated
  Stage 1 steps in `.agents/skills/osgk-plan-review/SKILL.md` and
  `.agents/skills/osgk-change-review/SKILL.md`.
- One owner-approved live receiving-agent check supplements deterministic proof. No Paseo configuration, runtime version, remote host or Windows action.
  Nothing is installed.

## Authority, origin and boundaries

- **Owner objective:** "No, the helper shouldn't reject the response. The
  helper should validate it. And if it's not the helper's validation doesn't
  work, then the agents should still review it to see if it's usable. I'd like
  to route this to a new change right away to fix."
- **Confirmation:** the owner answered "Approve . Use opus 5.5 low" to the
  protected-meaning preview. That answer confirmed a standalone change, the name
  `validate-local-review-results`, the four-part outcome above and the planned
  scope. The source session is Pi `01a144e3-86b9-7655-8948-eb51f688bb47`
  (Paseo agent `e8824e66-0877-4503-97eb-a34cd2cab658`). Planning confirmation
  grants no implementation authority.
- **Roadmap relationship:** standalone, by informed owner decision. Roadmap
  item 1's active change `configurable-recoverable-session-handoffs` (then in
  Plan Review) edits the same helper, standards and `governed-review`
  requirement. The owner received this overlap disclosure and the recommendation
  to deliver this change first from `main`. Item 1 will rebase onto it, which
  risks merge conflicts and a light plan update. This change writes no roadmap
  status, sequencing, pointer or link.
- **Base:** `main` at `4aa43e9e2790789c3fad3844e89b1f9d0eb297bd`.
- **Non-goals:** retry logic; reviewer follow-ups; changing which conditions
  route to external review apart from format; re-handling the Windows change's
  review, which keeps its own path; changing the external-advisory route.
