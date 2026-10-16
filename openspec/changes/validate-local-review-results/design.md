# Design

## Context

`extractReviewResult` in `.openspec-kit/lib/session-handoff/review.mjs` returns
`null` unless the text after the packet contains a complete marked block, is at
most 256 KiB, and has a line matching `^(#+\s*)?\**Limitations\b`. On `null`,
`startReview` returns `refused` / `review-result-malformed`, which carries the
external-reviewer packet and drops the text. The identity block tells the
reviewer only about the markers. The accepted rules are
`governed-review` ("A result without a limitations section is malformed"),
`review-and-response.md#freeze-a-contained-packet` and
`isolated-agent-profiles.md`. Each currently requires that refusal.

The source incident output used `**Limitation 1: …**` headings inside correct
markers. The post-check and cleanup both passed.

## Goals / Non-Goals

- **Goals:** the reviewer is told every shape rule the helper validates. Format
  defects never discard collected text. Flagged results get an explicit,
  recorded usability decision by the presiding agent. Safety refusals keep
  their meaning and get distinct reasons.
- **Non-goals:** retries, follow-ups, model substitution, new statuses for the
  external route, live reviewer-generation proof, and changes to roadmap item 1's change.

## Decisions

### 1. Split extraction into collection and validation

Replace `extractReviewResult(log, packetTail)` with
`validateReviewResult(log, packetTail)`, which returns
`{ text, validation }` or a refusal reason:

- `after` is the log after the last packet tail. If the tail is not found in the log, refuse with `review-result-unlocated`; never fall back to the whole log.
- When both markers exist in order, `text` is the trimmed marked block and
  `markersFound: true`. Otherwise `text` is `after.trim()` and
  `markersFound: false`.
- Empty `text` → reason `review-result-empty`. `Buffer.byteLength(text)` over
  `MAX_RESULT` → reason `review-result-oversized`. Both are refusals.
- `limitationsFound` requires a section-shaped line: a Markdown heading
  (`/^#+\s*Limitations?\b/im`), a bold label (`/^\*\*\s*Limitations?\b/im`) or a
  label ending in a number or colon (`/^Limitations?(\s+\d+)?\s*:/im`). This
  accepts `## Limitations`, `**Limitations**`, `Limitation 1:` and
  `**Limitation 1: …**`, but not a prose sentence that starts "Limitations of…".
- `validation = { markersFound, limitationsFound, bytes, limit: MAX_RESULT, problems }`.
  Oversized text has already refused, so `bytes <= limit` always holds for a
  returned result. The size is reported, not a constant flag.
  `problems` lists fixed codes: `missing-markers` and `missing-limitations`.

`startReview` keeps status `completed`. Its reason is `review-collected` when
`problems` is empty and `review-collected-with-warnings` otherwise. Both
reasons carry `review` and `validation`. A `review-collected-with-warnings`
result also carries `manualHandoff` (the same frozen packet) plus
`externalReviewer`, `stage1ContractIncluded` and `askBeforePublication`. The
unusable decision then uses that handoff directly, with no second helper call
and no reconstruction. `handoffResult` in `session-handoff/index.mjs` and the
`result` helper in `review.mjs` change only as needed to include these fields
for that reason. Each refusal reason passes through
`finish`, so the post-check and cleanup still override the result as today.
`review-result-malformed` is removed.

*Rejected:* only loosening the regex. A result that still fails would be
discarded, which contradicts the owner outcome. *Rejected:* a new top-level
status. Callers already treat `completed` as "text returned", and the
validation report carries the distinction with less contract churn.

### 2. State the shape in the identity block

`reviewIdentity` appends one fixed sentence to the marker sentence. The sentence
says the result must include a section headed `Limitations` that lists what the
review could not check. This is part of the helper's fixed identity, so it is
not caller free text and appears on the external packet too. A test asserts
that every validated rule (markers and Limitations) appears in the composed
packet.

### 3. Intake directs the usability decision

`reviewIntake` gains a `flagged` input. When it is true, the intake line is
prefixed with: "Validation flagged problems (see validation). Read the text and
record it as usable (problems become limitations) or unusable (reason, then the
external-reviewer handoff) before Stage 2." The unflagged text is unchanged.

### 4. Guidance

- `review-and-response.md#freeze-a-contained-packet`: replace "a result without
  limitations is malformed" and "invalid output" in the refusal list. The new
  text has three parts:
  - format problems return with a validation report;
  - a flagged result requires the usable or unusable decision, with
    `isolated-agent-profiles.md` as the decision owner;
  - empty or oversized output, timeout, cleanup failure and post-check failure
    still refuse.
- `isolated-agent-profiles.md`: in the local-review paragraph, reject
  mutations, empty or oversized output, timeout and cleanup failure. Add the
  usability-decision rule: record the decision, admit a usable result's
  problems as limitations, and route an unusable result to the external
  handoff with no retry or follow-up. Record the validation report and
  decision in the runtime record list.
- The isolated Stage 1 steps in Plan Review (`SKILL.md` step 4 near line 255)
  and Change Review (step 2 near line 205) each add one clause: "record the
  usability decision for a flagged result before Stage 2." The procedure stays
  in the standards.

### 5. Smallest complete proof

Extend the existing deterministic cases in `tests/session-handoff.test.mjs`.
Live Paseo or model runs were not needed for the original helper proof: the behavior is pure text handling
behind already-tested dispatch, and `docs/testing.md` already describes this
group as deterministic adapter cases. The plan adds no new fixtures or test
groups.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/standards/review-and-response.md` (Freeze a contained packet) | Revise the result-shape and refusal sentences as in Decision 4 | 2.1 |
| `.openspec-kit/standards/isolated-agent-profiles.md` (local review and refusal paragraphs) | Same split, plus the usability-decision rule and its record | 2.2 |
| `.agents/skills/osgk-plan-review/SKILL.md`, `.agents/skills/osgk-change-review/SKILL.md` | One clause each, linking to the standard | 2.3 |
| `docs/testing.md` `session-handoff` row | Unchanged: its purpose, setup and trigger stay the same | none |

## Risks / Trade-offs

- **An agent admits weak text.** The decision is recorded, and the problems
  become disclosed limitations. Stage 2 still verifies each finding.
- **Conflict with roadmap item 1's change.** It touches the same function and
  paragraphs. The owner accepted a rebase there. Keep the edits local to the
  named functions and sentences.
- **Unmarked text can include tool chatter.** The `--filter text` log is
  assistant text only, and the decision step judges usability.

## Migration Plan

Callers that keyed on `review-result-malformed` now see `completed` plus
`validation`, or the two new refusal reasons. No stored records need changes.

## Approved supplemental live check (Decision 6)

The owner requested a live malformed-output test after Change Review and approved
one bounded receiving-agent check using `openai-codex/gpt-6.1-sol`, reasoning
`low`. This supplements, rather than replaces, Decisions 1–5 and their proof.

- **Claim:** given substantive located review text missing result markers and
  a Limitations heading, the helper preserves it with validation warnings and
  a live presiding agent inspects it and records a usability decision rather
  than discarding it or automatically requesting another review.
- **Input:** one fixed substantive review of this delivery, deliberately lacking
  both shape elements. Use the delivered validator and intake/result boundaries
  to produce the flagged input. Preserve the exact source text and helper JSON.
  This is injected malformed input, not a claim that a live reviewer generated it.
- **Method:** one fresh receiving work session in the canonical workspace,
  provider `pi`, model `openai-codex/gpt-6.1-sol`, reasoning `low`. Use the
  session-handoff work helper and owner-approved exact task text. The task names
  the input and review context, without prescribing a usable/unusable answer.
  It permits repository reads and a conversational advisory response only.
- **Support:** the agent reads the preserved review text, records a reasoned
  usable/unusable decision and, if usable, treats format defects as limitations.
  The fixed input is substantive and on-target, so automatic discard or an
  external-review request based only on formatting contradicts the claim.
- **Inconclusive:** dispatch, collection or runtime identity cannot be proved,
  the response does not expose the decision, or safety/cleanup fails. Preserve
  the result without retry or model substitution. A genuine unusable rationale
  must be assessed on its merits, not relabelled as a pass.
- **Effects and limits:** one local model session and bounded evidence capture;
  no implementation edits, publication, installation, configuration/permission
  changes, Windows actions, retries or second reviewer. Read and preserve the
  actual response, helper result, requested/observed identity, relevant Git
  before/after and cleanup. Stop after one observation; do not generalize to
  arbitrary models, uncoached operation or all possible malformed output.
- **Outcome:** a contradiction or inconclusive observation reopens the relevant
  Change Review evidence claim; a supported result strengthens owner acceptance
  evidence only. No acceptance or completion authority is granted.

Record setup, frozen inputs, actual outcome and limitations in `evidence.md`
and change-local `evidence/`. No enduring test framework or new test group is
needed. Obtain exact task-text launch approval before starting the fresh session.
