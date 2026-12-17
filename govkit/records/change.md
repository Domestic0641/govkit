# Change

## Entry kind: intent

```
# Intent
Items: <item id>[, <item id>]

## Purpose
> Capability supported and practical owner intent.
- <capability and owner intent>

## Ratings & models
> Rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected.
Risk: <low | middle | high> (first guess): <why>
Openness: <low | middle | high> (first guess): <why>
Reach: <low | middle | high> (first guess): <why>
Models: <resolved slots for this path>

## What changes
> Plain-word bullets of what becomes true in the owner's terms.
- <what changes>

## Definition of Done
> Observable outcomes the owner can look at or run.
- <observable outcome>

## Not included
- <what this change will not do>

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- none

## Capability deltas
> Added, changed, or removed requirements with scenarios per capability, or `No requirement changes: <why>`.
- <capability and requirement delta>

## Actions that need a yes
> Always-ask actions (rule `always` + project rules): what, where, why; or `- none: <why>`.
- none: <why>

## Follow-ups taken up
> Each follow-up this change answers, by id, or "none".
- none
```

## Entry kind: meaning

```
# Plan

## Executive summary
> When: beyond
> Short plain-sentence bullets: what is built, what it does, what is left out.
- <what the owner reviews and approves>

## Decisions
> When: beyond
> For an owner decision, put `- **Ask:** <question>` first.

### <decision>
- **Choice:** <what was chosen>
- **Why:** <why>
- **Rejected:** <alternative and why not>

## Simpler alternatives considered
> When: beyond
> One to three simpler ways weighed and why not chosen, or why this is simplest.
- <simpler way and why not chosen>

## Risks and assumptions
> When: beyond
> One bullet per assumption and risk, or "none" with reason.
- Assumes: <taken as true> (checked: <how> | not checked)
- Risk: <what could go wrong> → <what limits damage>

## How each scenario is shown
> When: beyond
> Changed, added or removed scenarios: what the owner sees and who confirms (`owner` or `proof`).

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| <item id> | <requirement> | <scenario> | <what the owner sees> | <owner or proof> |

## Execution exceptions
> Optional. Worker mix, exceptional model/effort, task scope, reason, retry bounds, changed exposure; or `- none`.
- none

## Actions that need a yes
> Always-ask actions (rule `always` + project rules): what, where, why; or `- none: <why>`.
- none: <why>

## Not included
> When: beyond
- <what this change will not do>

## Parts affected
> One bullet per part: path in backticks (`new: dir/file.ext`), what changes, what uses it; last bullet: Evidence read.
- `<path>`: <what changes> · used by: <what uses it>
- Evidence read: <evidence read, or "none bears on this work", with reason>

## What changes where
> When: beyond
> Optional. Table, outline, interface, or schema of what changes where.

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |

## Kit text proof
> When: kit-text
> One row per sentence added or removed (`\|` for pipe). Place: per `capabilities/kit-text.md`.

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| <file> | <add or remove> | <sentence> | <place> | <why> |

## Research relied on
> When: beyond
> Research entries (`#n` and what it settled), or "none needed" with reason.
- <`#n` and what it settled; or "none needed", with reason>
```

## Entry kind: tasks

```
## Tasks
> Add no decision about the meaning and omit none. Each step names one file (or `(no file)`).

### Tests
> When: beyond
> "none" with reason, or one bullet per test (`govkit standard testing`).
- <behaviour> · <risk> · <cheapest test> · <task>

### Documentation
> When: beyond
> "none" with reason, or one bullet per document (`govkit standard documentation`).
- <file> · <reader> · <kind> · <point> · <task>

### <n>. <task>
> Realizes: exact requirement names (semicolon-separated).
> Verify: `command`, `structural`, or `observation`.
> Actions: approved actions or `none`.
> Proof: one named test or short check (<2m, never a suite) and expected result.
> Where: `a worker`, or `here: <reason>`.
> Profile: slot: reason (default executor; strong-executor or low.planner..high.reviewer).
Realizes: <requirement names, separated by semicolons>
Write: <edit files in backticks: `dir/a.ext`, `new: dir/b.ext`, or none>
Read: <read-only files in backticks, or none>
Verify: <command | structural | observation>
Actions: <approved actions, separated by semicolons, or none>
- <n>.1 <file>: <what becomes true there>
Proof: <one named test or short check, and expected result>
Where: <a worker, or here: why>
Profile: <optional: slot: reason>
```

## Entry kind: delivery

```
# Delivery

## Diff summary
> Concise summary of what changed across the branch.
- <what changed>

## What the agent proved
> Concise summary of tests and evidence, flagging real runs vs. mocked tests.
- <proof run and result>

## Human acceptance
> Numbered walkthrough of owner-verified outcomes with how to check and expected result.
1. <what to check> — <expected result>

## Follow-ups raised
> (written by the command)

## What acceptance does
> Merge, check, publish, and cleanup actions taken on acceptance.
- <what acceptance does>
```
