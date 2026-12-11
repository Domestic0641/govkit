# Plan: completed-session-starts-planning
Items: completed-session-starts-planning
Risk: middle: Changing session placement and ownership can strand an active planner if the boundary is wrong.
Openness: low: The wanted item fixes the finished-session behavior and excludes unfinished sessions.
Reach: middle: The change spans session naming, research placement, and handoff to a fresh workspace.

## Executive summary
- After accepting a change, use the same conversation to start planning the next one and see its title follow the new topic.
- Research for the new request runs in the primary checkout; when you say to continue, the next planner opens in a fresh workspace unless the work is in place or the host cannot start a planner.
- An unfinished planner cannot take unrelated work; completed workspaces still remain readable.

## Parts affected
- `govkit/bin/`: resolve caller origin and guard intake before dispatch; reuse terminal receipts, update naming and explicitly place Phase 1 research; preserve the existing Phase 2 paths · used by: the CLI and host adapters
- `capabilities/sessions.md`: apply only the three approved requirement changes · used by: planners and reviewers
- `tests/govkit/`: bounded caller, launcher and lifecycle regressions · used by: the change and delivery checks
- Evidence read: the current research worker report in the planning drafts, prior session placement and completion trials, the approved item and its three taken-up follow-ups, and the merged research-filing fix.

## Actions that need a yes
- none: Linux-local code and isolated tests; no live host trials, publishing outside policy, or external state changes.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Intake | CLI boundary | Resolve caller separately from the requested plan; refuse unrelated mutations by an active caller before side effects. |
| Research | Host adapter | Explicitly select a primary-checkout workspace for retired-caller Phase 1 research on both start paths. |
| Handoff | Existing change launch | Reuse approve-and-stop, fresh planner, already-wanted and in-place paths with existing ownership checks. |

## Kit text proof
not applicable: no kit text changes; the approved capability scenarios are updated as specification. Completion's existing primary-launcher direction remains usable.

## Simpler alternatives considered
- A title-only fix still leaves research in the wrong workspace; routing by target alone can let unfinished sessions start unrelated work.

## Decisions
### Caller eligibility
- **Choice:** Use canonical caller origin and recorded terminal state for the exact change; an active or ambiguous incarnation wins over a stale receipt. Accept finished changes and only recognize a withdrawal where a durable terminal record confirms a previously owned change ended.
- **Why:** A title, missing worktree or stopped action does not establish that an owning session is free.
- **Rejected:** Infer permission from title, folder emptiness or requested target alone.

### Workspace and ownership
- **Choice:** Keep actual caller cwd for relative inputs; use primary context for Phase 1, explicitly select the primary research workspace, and keep existing Phase 2 placement and write guards. In-place edits remain isolated in their temporary worktree.
- **Why:** This fixes inherited workspace placement without weakening approvals or moving any existing session.
- **Rejected:** Implicit host workspace inheritance, editing the default checkout directly, or moving existing sessions.

## Risks and assumptions
- Assumes: a retained canonical folder can reach the primary launcher (checked: completion cleanup and launcher paths in the worker report).
- Risk: older receipts or changed cwd could misclassify a live planner → use current ownership and verified host origin where available, reject conflicts, test reuse and leave own-change operations alone.
- Risk: the host could ignore placement or return an uncertain launch → validate the placement and retain existing return and retry guards.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| completed-session-starts-planning | A session is named by its role and what it works on | A main session | The same conversation gets a main title for its new topic. | owner |
| completed-session-starts-planning | A session is named by its role and what it works on | A session of a change | Workers and planners retain their role and change titles. | proof |
| completed-session-starts-planning | A session is named by its role and what it works on | A finished change | The finished planner stays marked done until it takes up new intake. | owner |
| completed-session-starts-planning | A session is named by its role and what it works on | A host without session names | Planning still works without session titles. | proof |
| completed-session-starts-planning | A change's sessions sit in the change's own workspace | The planner of a change | The new planner opens in a workspace for the new change. | owner |
| completed-session-starts-planning | A change's sessions sit in the change's own workspace | A worker of a change | Active-change workers still use their change workspace. | proof |
| completed-session-starts-planning | A change's sessions sit in the change's own workspace | Research before the change exists | Research starts in the primary checkout without creating a new change workspace. | owner |
| completed-session-starts-planning | A change's sessions sit in the change's own workspace | A host without workspaces | A host without workspaces still starts sessions and says no workspace was made. | proof |
| completed-session-starts-planning | One session owns a piece of work at a time | The owner approves what is wanted and says to plan now | Approving and continuing opens one fresh planner; the original conversation hands off. | owner |
| completed-session-starts-planning | One session owns a piece of work at a time | The owner approves and stops | Approving and stopping leaves the item wanted and opens no planner. | owner |
| completed-session-starts-planning | One session owns a piece of work at a time | An item that is already wanted | Choosing an already wanted item opens its planner directly. | owner |
| completed-session-starts-planning | One session owns a piece of work at a time | Simple work | Simple work opens its planner at the item approval. | owner |
| completed-session-starts-planning | One session owns a piece of work at a time | Work done in place | In-place work stays with the intake session without editing the default checkout directly. | owner |
| completed-session-starts-planning | One session owns a piece of work at a time | The session that handed the change on | The first session cannot write for the new change while its planner owns it. | proof |
| completed-session-starts-planning | One session owns a piece of work at a time | A host that cannot start a session | Without a launcher the same session carries the change on. | proof |

## Not included
- Unrelated intake from active changes, automatic workspace closure, session migration, arbitrary non-project directory recovery, or redesign of planning phases.

## Research relied on
- #48: session naming and placement constraints; #49: completed workspaces and folder retention; #122: scope boundaries for planning changes. The submitted current report verifies the relevant paths at the packet base.

## Tasks

### Tests
- Caller and receipt decision, stale receipt, ambiguous and active refusals, normal primary and own-change paths · prevents unintended writes or loss of normal planning · in-memory cases at decision seam, plus one existing Git fixture to exercise actual CLI routing · caller task.
- Retired caller research placement, both host start paths, fallback refusal and title protection · prevents inheritance and active-role rename · fake host, no network · host task.
- Accepted session to new intake and existing handoff outcomes, including approve-only, already-wanted, in-place and no-host · prevents stale-path integration failures or duplicate ownership · reuse bounded Git lifecycle fixture because the receipt, retired cwd and real dispatch must agree; use existing proofs where unchanged · lifecycle task.
- No new large tests; the project's growing-level file limit applies. Use named runs and clean up every fixture on failure as well as success.

### Documentation
- none: requirements capture the approved policy; existing guidance for invoking the primary launcher remains valid.

### 1. Guard intake by its caller
Realizes: A session is named by its role and what it works on; One session owns a piece of work at a time
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/git-store.test.mjs`
Actions: none
- 1.1 `tests/govkit/git-store.test.mjs`: pin caller decisions across current, retired, same-name reused and ambiguous origins before implementation.
- 1.2 `govkit/bin/lib/complete.mjs`: expose a read-only receipt predicate shared with completion where needed.
- 1.3 `govkit/bin/lib/git-store.mjs`: distinguish actual origin from a primary Git top discovered from a retired child.
- 1.4 `govkit/bin/govkit.mjs`: apply the eligibility guard ahead of mutating pre-dispatch and named intake, retaining actual cwd and own-change access.
- 1.5 `govkit/bin/lib/action.mjs`: carry the validated intake context into naming and planning without granting authority based on target alone.
Proof: named caller-origin case in git-store.test.mjs passes and rejects an active or conflicting caller.
Where: a worker
Profile: normal-planner: caller and receipt boundaries need judgment.

### 2. Place research and rename the retired session
Realizes: A session is named by its role and what it works on; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 2.1 `tests/govkit/launch.test.mjs`: prove the explicit Phase 1 placement and scoped rename on a fake host before implementation.
- 2.2 `govkit/bin/lib/launch.mjs`: resolve or select the primary workspace without using the new change name, forward it on both launch paths, and permit contextual retired-role rename only.
- 2.3 `govkit/bin/lib/hand.mjs`: require the validated primary placement from retired intake and keep notification and return ownership intact.
- 2.4 `govkit/bin/lib/action.mjs`: switch the retired title only on a new topic or valid new intake.
Proof: named retired-intake host case in launch.test.mjs passes; no old workspace inheritance or active role replacement.
Where: a worker

### 3. Verify the complete intake and handoff path
Realizes: A session is named by its role and what it works on; A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Read: `capabilities/sessions.md`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/action-intent.test.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`
Actions: none
- 3.1 `tests/govkit/hand-end.test.mjs`: add a bounded regression for accepted old folder to new Phase 1 to fresh planner, test-first for any follow-on wiring; prove an active caller cannot make unrelated intake writes.
- 3.2 `govkit/bin/lib/hand.mjs`: preserve or wire already-wanted handoff to use primary intake without changing Phase 2 workspace or ownership.
- 3.3 `govkit/bin/lib/action.mjs`: preserve or wire approve-only, approve-and-plan and in-place dispatch from the eligible retired caller without changing existing guards.
- 3.4 `capabilities/sessions.md`: apply the approved scenario updates for naming, placement and ownership.
Proof: named accepted-to-new-intake lifecycle case in hand-end.test.mjs passes with one new planner and no unrelated active-caller writes.
Where: a worker
Profile: strong-architect: reconcile lifecycle evidence with the approved requirement wording.
