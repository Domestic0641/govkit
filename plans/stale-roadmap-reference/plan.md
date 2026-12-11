# Plan: stale-roadmap-reference

Items: stale-roadmap-reference
Risk: low: One documentation reference in AGENTS.md; no runtime or requirement effects.
Openness: low: Replace the stale roadmap pointer with the existing live queue command as agreed.
Reach: low: One instruction bullet in one repository file (AGENTS.md).

## Parts affected
- `AGENTS.md`: replace the startup instruction that points to the removed `govkit/PLAN.md` with an instruction pointing to the live work queue command (`bin/govkit next`), without changing other instructions · used by: every agent session working in this repository
- Evidence read: `AGENTS.md` lines 56-58 and `git grep -n "PLAN\.md"` across the repository; no other runtime or startup instruction points new sessions to `govkit/PLAN.md`.

## Actions that need a yes
- none: edits one file on the change's own branch; none of the always-ask actions apply.

## Kit text proof
not applicable: no kit text changes

## Tasks

### 1. Point startup instructions in AGENTS.md to the live work queue
Realizes: stale-roadmap-reference
Read: `AGENTS.md`
Actions: none
- 1.1 `AGENTS.md`: replace the `govkit/PLAN.md` bullet under `## In all work` (lines 56-58) so new sessions are directed to the live work queue command (`bin/govkit next`) instead of reading or updating the removed `govkit/PLAN.md`, leaving all other instructions unchanged
Proof: `! grep -q "govkit/PLAN.md" AGENTS.md && grep -q "bin/govkit next" AGENTS.md` exits 0
Where: a worker
Profile: strong-architect: edits repository agent rules and final wording in AGENTS.md
