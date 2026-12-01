# Proposal

## Why

Research for idea `action-framework` (research.md entries 10 to 13) found seven kit defects that make governed work fail, be redone or block, in every change since the cutover: the review round limit misfired in 5 of 5 changes; completion left records wrong or unsaved in 3; the completion step `ready-to-archive` cannot end inside the harness's 120 s command limit (the full check it embeds took 261 s on main on 2026-12-01); kit fixes broke other changes only at completion; a planner moving from its change to its idea was refused twice; plan readiness demanded the wrong done items; and isolated reviewers started on the wrong model. This is sequence item 3, urgent kit defect fixes.

## What Changes

- The review round count is computed and written by the kit, never typed by the agent. It counts only dispositions that route a correction and starts again at 1 whenever the owner has taken a turn since the last counted disposition, whatever the owner wrote. The third correction in a row stops for the owner. Nothing about review rounds or isolation matches the owner's words: `--continue`, the quoted-words checks, the delivery reset, the repeated-heading stop, the dispatch round guard and the in-context regex are removed. The principle (the kit measures what is mechanical; the agent judges what words mean) is stated once in existing rules, and the review templates mark what commands write.
- `change.complete`'s blocked route is refused without a blocker entry; a failed pre-integration check names the record to write; acceptance and completion read the waiver and publication state from one source; the archived route commits every follow-up draft for the change or names each one it could not.
- `change.complete --step ready-to-archive` starts the pre-integration check in the background and returns at once; running the step again reads the result: a pass continues, a fail writes the blocker. No check is skipped or weakened.
- A clash between main and a change's delivery is shown before delivery review, by a trial merge that writes nothing; the branch is never merged.
- A planner session moving from its finished change to that change's idea is the same lineage, not an overlap.
- Plan readiness asks only for the sequence item's own done items; `openspec/config.yaml` no longer points at a removed v1 standards file.
- `reviewer-dispatch` passes the review key, so reviewers start on the confirmed review pair.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The command contracts in `framework.md` are corrected to match; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/` (review.dispose round count, reviewer-dispatch isolation, change.complete routes and steps, the rehearsal gate, session hand-off, plan readiness, reviewer-dispatch) and its check cases.
- `.openspec-kit/framework.md` and the copies the kit renders from it; the review and review-disposition templates.
- `openspec/config.yaml`.
