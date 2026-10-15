## Why

When an agent executes a reviewed plan, it still stops far more often than the plan needs. OpenSpec Apply tells it to "report and wait for guidance" on any error. The Execute skill says to send "every plan edit" through Change Update and Plan Review, even though the accepted `change-execution` spec lets execution keep planning text accurate after an in-scope correction. So ordinary test and fixture fixes bounce back to review, repeated failing methods are retried without rethinking, and early stops leave the owner prompting "continue". While it works, the agent is a black box: the owner cannot see which task it is on or how much remains.

Items 1–4 of the roadmap are delivered, so execution now has a settled OpenSpec version (1.14.1) and plans with small, checkable tasks to work from.

## What Changes

Existing passages in the Execute skill are replaced, not appended to. No executor, scheduler, retry counter, approval registry, progress file, CLI action, delegation engine or fork of the generated Apply skill is added.

- **Approval envelope at entry.** Execute matches the plan's anticipated effects to the owner's grant once. If something is missing, it asks once for a bounded envelope (targets, limits, stops), and then does not ask again about unchanged operations.
- **Execute decides what an Apply pause means.** Execute is the "guidance" Apply waits for. It sorts each pause: ordinary defect (fix it), question answered by an approved source (read it), missing prerequisite, real plan contradiction, unauthorized effect, or external blocker. Only the last four can stop work, and only for the tasks they affect. A CLI `blocked` state is never bypassed.
- **Fixes stay in Execute; the line is what a fix changes.** A fix that keeps the outcome, requirements, safeguards and proof obligations stays in Execute, even when it replaces a test or fixture method. Planning text may be updated for accuracy, including splitting a task into subtasks without new obligations. Narrowing a requirement, weakening proof or adding an effect still goes through Plan Review Stage 2 → Change Update → Plan Review.
- **Reassess when stuck.** When a fix does not move the same problem forward, or the diagnosis is shaky, the agent rethinks in the same context before another attempt. If no in-scope path remains, it escalates that exact decision and continues independent tasks.
- **Recoverable progress.** Each task's proof is written to `evidence.md` when the task is completed. Blocked tasks are listed there with their unmet condition. A resumed or compacted session rebuilds its position from the task ledger, `evidence.md` and Git. The agent judges what evidence matters, keeps `evidence.md` concise, and saves bulky verbatim material (logs, transcripts) as linked files under the change's `evidence/` folder.
- **Progress reports.** Execute posts one short status line at task start, task completion, each pause or reassessment, and control return, naming tasks by their `tasks.md` label and taking counts from the OpenSpec CLI's Apply `progress`.
- **Check before returning control.** Before returning control, the agent states the remaining authorized scope, whether any safe work is left, and the exact completion, decision or blocker condition.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-execution`: adds Apply-pause supervision, same-context reassessment, a once-per-entry effect envelope, per-task progress records, progress reports and a pre-return continuation check; the existing correction-approval requirement gains a task-split scenario.

## Impact

- Kit skill: `.agents/skills/osgk-change-execute/SKILL.md` (authority gate, procedure, correction boundary, stop and return).
- Accepted spec (on archive): `openspec/specs/change-execution/spec.md`.
- Not changed: generated `openspec-*` skills, `openspec/config.yaml`, Change Review, Change Update, Plan Review, shared standards, roadmap. Consumers receive the skill on their next kit upgrade.

## Origin and planning authority

- **Roadmap:** `roadmaps/openspec-and-governed-workflows/roadmap.md`, Item 5 (`make-governed-execution-incremental`), at checkpoint `64429a01cfa39d3d2b4a4a27379ddca05782d5b0`. The roadmap's informational statuses for Items 2–4 are stale; that is out of scope here.
- **Predecessors:** Items 3 and 4 are archived at `openspec/changes/archive/2026-10-14-adopt-qualified-openspec-upgrade/` and `openspec/changes/archive/2026-10-14-plan-small-verifiable-changes/`, merged into `main`.
- **Advisory sources** (all remain advisory):
  - [Item 5 execution brief](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/support/05-execution-improvement-brief.md);
  - [Item 5 candidate Execute wording](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/drafts/item-5-candidate-execute-sections.md);
  - [Owner decisions and reasoning ledger](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/owner/decisions-and-reasoning-ledger.md), §§2, 6, 7;
  - related improvement packet [`prevent-premature-change-execute-returns`](../../../../improvements/archive/2026-10-15-prevent-premature-change-execute-returns/improvement.md), whose narrow behavioural part this change takes. The packet stays active and unchanged; its harness investigation is separate.
- **Confirmation:** on 2026-10-14 the owner asked to initiate this change, drawing on all roadmap support and on best practice for decomposed, reliable, self-recovering execution with minimal intervention. The owner added a request for progress reports ("right now it's like a black box"), then approved the planning meaning, including task splitting as an accuracy edit and proof by a fresh local agent session. During Plan Review Preflight the owner directed that the agent use discretion to record important evidence, with bulky source material kept as attachments or support ("Ok go"). After an external Plan Review Stage 1, the owner confirmed the nine resulting corrections and asked to add a real resume session to the proof ("Ok add the real resume"). Planning confirmation grants no implementation authority.
- **Publication policy:** `balanced`, as recorded in root `AGENTS.md`.
