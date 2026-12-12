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
- `govkit/rules/always.md`: define intake by eligibility rather than physical workspace · used by: sessions in every project
- `govkit/cards/planning.md`: keep immediate wanted-item planning available to every eligible intake session · used by: Phase 1 agents
- `AGENTS.md`: synchronize generated static rules · used by: this project’s agents
- `govkit/docs/hand-over.md`: correct placement and naming guidance · used by: users and maintainers
- `govkit/text-limits.txt`: lower only affected limits when text shrinks · used by: framework check
- Evidence read: the current research worker report in the planning drafts, prior session placement and completion trials, the approved item and its three taken-up follow-ups, and the merged research-filing fix.

## Actions that need a yes
- none: Linux-local code and isolated tests; no live host trials, publishing outside policy, or external state changes.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Intake | CLI boundary | Resolve caller separately from the requested plan; refuse unrelated mutations by an active caller before side effects. |
| Research | Host adapter | Explicitly select a primary-checkout workspace for eligible Phase 1 research on both start paths. |
| Handoff | Existing change launch | Reuse approve-and-stop, fresh planner, already-wanted and in-place paths with existing ownership checks. |

## Kit text proof
| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| govkit/rules/always.md | remove | A session in the project's main workspace is a main session. | always-on rule | Workspace alone is no longer the boundary. |
| govkit/rules/always.md | add | Main sessions take requests; finished planners can too. | always-on rule | Intake responsibility applies across conversations. |
| govkit/cards/planning.md | remove | A main session told to work on a wanted item … continues into Phase 2 after rating. | planning card | Replace workspace-role ambiguity at the immediate handoff. |
| govkit/cards/planning.md | add | For a wanted item, an intake session rates it at `rate-starting` and starts its planner (`govkit hand <name> --unit planning --items <id>[,<id>]`); without a launcher it continues into Phase 2. | planning card | The decision and next action belong at intake. |

## Simpler alternatives considered
- A title-only fix still leaves research in the wrong workspace; routing by target alone can let unfinished sessions start unrelated work.

## Decisions
### Caller eligibility
- **Choice:** Use canonical caller origin and recorded terminal state for the exact change; an active or ambiguous incarnation wins over a stale receipt. Accept finished changes and only recognize a withdrawal where a durable terminal record confirms a previously owned change ended.
- **Ownership precedence:** Match the current caller session ID against repository-local ownership evidence written when in-place or no-launcher continuation takes responsibility, keyed by plan and place incarnation. Acquire before returning control, release only on matched terminal receipt or confirmed transfer; hold, refusal and findings are not release. On hosts without stable session ID use the current owning worktree context and direct the caller there before continuation; never grant unrelated intake to conflicting or unproven callers. Known owners in the primary shell or retired folder can still run their own plan.
- **Why:** A title, missing worktree or stopped action does not establish that an owning session is free.
- **Rejected:** Infer permission from title, folder emptiness or requested target alone.

### Workspace and ownership
- **Choice:** Keep actual caller cwd for relative inputs; use primary context for Phase 1, explicitly select the primary research workspace, and keep existing Phase 2 placement and write guards. In-place edits remain isolated in their temporary worktree.
- **Placement proof:** Resolve a workspace whose reported canonical folder is the primary checkout and bind both Paseo launch paths to its ID; use returned cwd or verify agent workspace identity by inspection when cwd is absent. Refuse before launch if no primary workspace can be selected; if verification after launch is inconclusive, preserve the uncertain receipt and do not retry blindly. Plain spawn uses explicit cwd.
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
- #48: session naming and placement constraints; #49: completed workspaces and folder retention; #122: scope boundaries for planning changes. #139: current repository paths for retired origin, placement and handoff.

## Tasks

### Tests
- Caller and receipt decision, stale receipt, ambiguous and active refusals, normal primary and own-change paths · prevents unintended writes or loss of normal planning · in-memory cases at decision seam, plus one existing Git fixture to exercise actual CLI routing · caller task.
- Retired caller research placement, both host start paths, fallback refusal and title protection · prevents inheritance and active-role rename · fake host, no network · host task.
- Accepted session to new intake and existing handoff outcomes, including approve-only, already-wanted, in-place and no-host · prevents stale-path integration failures or duplicate ownership · reuse bounded Git lifecycle fixture because the receipt, retired cwd and real dispatch must agree; use existing proofs where unchanged · lifecycle task.
- Same-session continuation and alternate handoffs · prevents idle-looking but still owning sessions from taking unrelated work · shared in-process decision inputs and existing Git fixture only for committed receipts · continuation task.
- Existing Phase 1 fake-host research fixtures · prevents testing obsolete workspace inheritance and preserves return evidence · adjust existing cases, no duplicate fixture · research fixture task.
- Completion reminder distinguishes eligible intake from general command location · existing reminder case · completion hint task.
- Fresh-planner caller origin, recorded withdrawal and stale-item fixture · guards session ownership without stranding finished sessions · extend existing narrow fixture cases, committing new regressions before the corresponding code · delivery correction tasks.
- Existing held-item readiness fixture · prevents test setup from tripping ownership before item readiness is checked · keep the existing test and give the second plan its own session · held-item fixture correction.
- Existing uncertain-launch fixture · keeps protection against duplicate launches while checking durable evidence rather than obsolete wording · correct the existing case only · uncertain-launch fixture task.
- Existing diverged-clone fixture · tests branch divergence, not session ownership · retain the existing scenario with separate callers · clone fixture task.
- No new large tests; the project's growing-level file limit applies. Use named runs and clean up every fixture on failure as well as success.

### Documentation
- `govkit/docs/hand-over.md` · owners and maintainers · user guidance · how finished sessions take another request, where Phase 1 research starts and when the done title changes · guidance task.

### 1. Guard intake by its caller
Realizes: A session is named by its role and what it works on; One session owns a piece of work at a time
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/git-store.test.mjs`
Actions: none
- 1.1 `tests/govkit/git-store.test.mjs`: pin caller decisions across current, retired, same-name reused and ambiguous origins before implementation.
- 1.2 `govkit/bin/lib/complete.mjs`: expose a read-only receipt predicate shared with completion where needed.
- 1.3 `govkit/bin/lib/git-store.mjs`: distinguish actual origin from a primary Git top discovered from a retired child.
- 1.4 `govkit/bin/govkit.mjs`: apply the eligibility guard ahead of mutating pre-dispatch and named intake, retaining actual cwd and own-change access.
- 1.5 `govkit/bin/lib/action.mjs`: carry the validated intake context into naming and planning without granting authority based on target alone.
Proof: `node --test --test-name-pattern='intake caller origin' tests/govkit/git-store.test.mjs` passes; active and conflicting callers are rejected.
Where: a worker
Profile: normal-planner: caller and receipt boundaries need judgment.

### 2. Place research and rename the retired session
Realizes: A session is named by its role and what it works on; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 2.1 `tests/govkit/launch.test.mjs`: prove the explicit Phase 1 placement and scoped rename on a fake host before implementation.
- 2.2 `govkit/bin/lib/launch.mjs`: resolve or select the primary workspace without using the new change name, forward it on both launch paths, and permit contextual retired-role rename only.
- 2.3 `govkit/bin/lib/hand.mjs`: require validated primary placement for all Phase 1 research and keep notification and return ownership intact.
- 2.4 `govkit/bin/lib/action.mjs`: switch the retired title only on a new topic or valid new intake.
Proof: `node --test --test-name-pattern='Phase 1 research placement' tests/govkit/launch.test.mjs` passes for both start paths, missing cwd and unsafe placement.
Where: a worker

### 3. Verify the complete intake and handoff path
Realizes: A session is named by its role and what it works on; A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Read: `capabilities/sessions.md`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/action-intent.test.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`
Actions: none
- 3.1 `tests/govkit/hand-end.test.mjs`: add a bounded regression for accepted old folder to new Phase 1 to fresh planner, test-first for any follow-on wiring; prove an active caller cannot make unrelated intake writes.
- 3.2 `govkit/bin/lib/hand.mjs`: preserve or wire already-wanted handoff to use primary intake without changing Phase 2 workspace or ownership.
- 3.3 `govkit/bin/lib/action.mjs`: preserve or wire approve-only, approve-and-plan and in-place dispatch from the eligible retired caller without changing existing guards.
- 3.4 `capabilities/sessions.md`: apply the approved scenario updates for naming, placement and ownership.
Proof: `node --test --test-name-pattern='completed session intake' tests/govkit/hand-end.test.mjs` passes: new intake, return receipt, fresh planner and unchanged refs, drafts, launch and timer logs on refusal. Assert the fixture root, registrations and fake resources are gone in a finally block on both passing and injected-failure paths.
Where: a worker
Profile: strong-architect: reconcile lifecycle evidence with the approved requirement wording.

### 4. Protect same-session continuation and handoff variants
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`
Actions: none
- 4.1 `tests/govkit/action-intent.test.mjs`: before continuation changes, exercise approve-only, already-wanted, simple and local continuation using the same eligible caller context; assert owned-plan operations succeed and unrelated intake is refused from primary and retired origins until the matching terminal receipt.
- 4.2 `govkit/bin/lib/action.mjs`: bind local continuation ownership before returning from in-place or no-launcher dispatch.
- 4.3 `govkit/bin/lib/hand.mjs`: preserve existing fresh planner transfer and surface uncertain launch without double start.
- 4.4 `govkit/bin/govkit.mjs`: use the new ownership evidence ahead of physical-origin fallback.
Proof: `node --test --test-name-pattern='intake continuation' tests/govkit/action-intent.test.mjs` passes. Reuse existing open.test.mjs simple one-yes and action-intent.test.mjs approve-and-stop/model-gating cases for unchanged approval and profile policy.
Where: a worker

### 5. Align intake guidance
Realizes: A session is named by its role and what it works on; A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Read: `govkit/bin/govkit.mjs`, `govkit/rules/always.md`, `govkit/cards/planning.md`, `AGENTS.md`, `govkit/docs/hand-over.md`, `govkit/docs/placement.md`, `govkit/text-limits.txt`
Actions: none
- 5.1 `govkit/rules/always.md`: describe eligibility rather than equating intake with a physical workspace.
- 5.2 `govkit/cards/planning.md`: apply the already-wanted instruction to any eligible intake session.
- 5.3 `AGENTS.md`: regenerate the static rules from their maintained source.
- 5.4 `govkit/docs/hand-over.md`: correct the research placement and done-title claims without duplicating the requirement.
- 5.5 `govkit/text-limits.txt`: lower changed limits only; no raises, additions or removals.
- 5.6 `govkit/bin/govkit.mjs`: align name help with the eligible retired caller behavior without relaxing live-role protection.
Proof: `node govkit/bin/text-limits.mjs` exits successfully with no over-limit or stale limits.
Where: a worker
Profile: strong-architect: final wording and placement need judgment.

### 6. Align existing Phase 1 research fixtures
Realizes: A change's sessions sit in the change's own workspace
Read: `tests/govkit/hand-shared.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/usage.test.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`
Actions: none
- 6.1 `tests/govkit/hand-packets.test.mjs`: assert explicit verified primary placement rather than no workspace flag for Phase 1.
- 6.2 `tests/govkit/hand-return.test.mjs`: update fake host primary workspace data where needed, preserving result and ownership assertions.
- 6.3 `tests/govkit/hand-end.test.mjs`: update fake host primary workspace data where needed, preserving cleanup assertions.
- 6.4 `tests/govkit/hand-rereview.test.mjs`: update fake host primary workspace data where needed, preserving non-placement assertions.
- 6.5 `tests/govkit/usage.test.mjs`: update only Phase 1 research fixtures that depended on workspace inheritance, if any.
- 6.6 `tests/govkit/hand-shared.mjs`: supply verified primary workspace metadata for shared Phase 1 fixtures while preserving optional misplacement cases and explicit change workspace behavior.
Proof: `node --test --test-name-pattern='Phase 1 research uses verified primary placement' tests/govkit/hand-packets.test.mjs` passes and proves the explicit workspace reaches the launch call; rename the existing regression to match rather than duplicate it. Verify an affected return or rereview case by name as well, against the corrected shared fixture.
Where: a worker
Profile: cheap-executor: mechanical fixture alignment with a runnable proof.

### 7. Correct the completion reminder
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/complete.mjs`, `tests/govkit/command-reminders.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/hand-end.test.mjs`
Actions: none
- 7.1 `tests/govkit/command-reminders.test.mjs`: cover the new-intake hint after acceptance without removing the primary launcher location.
- 7.2 `govkit/bin/lib/complete.mjs`: distinguish eligible intake from the retained folder after acceptance from the primary checkout direction for general use; do not promise intake for unverified callers.
- 7.3 `tests/govkit/complete-merge.test.mjs`: preserve completion report structure without pinning the old universal direction.
- 7.4 `tests/govkit/hand-end.test.mjs`: preserve existing cleanup and withdrawn-case coverage while allowing the acceptance hint.
Proof: `node --test tests/govkit/command-reminders.test.mjs` passes and verifies the reminder tells an accepted planner how to take another request.
Where: a worker
Profile: strong-architect: concise user-facing wording and policy distinction.

### 8. Prove the delivery corrections before changing behavior
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/open.test.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/hand-end.test.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`
Actions: none
- 8.1 `tests/govkit/open.test.mjs`: use distinct session identities in the stale-item fixture; preserve the original stale-item assertion.
- 8.2 `tests/govkit/hand-end.test.mjs`: use an actually launched planner identity to refuse unrelated intake from primary while allowing own-change calls; test a legitimate recorded withdrawal with retained folder and reject a stale terminal record for a reused place.
- 8.3 (no file): record the expected pre-fix failures and commit these tests alone on the change branch before implementation starts; do not rewrite earlier commits, as the owner approved. Disclose the earlier test ordering gap in delivery.
Proof: `node --test --test-name-pattern='delivery ownership correction' tests/govkit/hand-end.test.mjs` exposes only the two reported gaps before the fix; task 9 proves the same tests pass afterward.
Where: a worker

### 9. Repair launched ownership and recorded withdrawal
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/git-store.mjs`, `tests/govkit/hand-end.test.mjs`, `tests/govkit/open.test.mjs`
Actions: none
- 9.1 `govkit/bin/lib/hand.mjs`: honor current launched planner ownership from its validated session identity and existing launch records, not cwd alone; transfer and release only on matching evidence.
- 9.2 `govkit/bin/lib/action.mjs`: allow the verified withdrawn planner to take intake from its retained folder after matching terminal withdrawal; keep current ownership ahead of old receipts.
- 9.3 `govkit/bin/lib/git-store.mjs`: distinguish current canonical places and stale receipts from verified terminal withdrawal.
- 9.4 `govkit/bin/govkit.mjs`: enforce on the same explicit and implicit dispatch boundaries as existing intake guards.
Proof: `node --test --test-name-pattern='delivery ownership correction' tests/govkit/hand-end.test.mjs` passes the previously failing regressions. Run the corrected stale-item case by name once as well.
Where: a worker

### Supplemental kit-text placement evidence
The following reconciles what was delivered with the approved guidance task; it records placement, not a change to approved behavior. Generated `AGENTS.md` mirrors the rule and is not a second source.

| File | Removed or changed sentence | Delivered replacement and placement reason |
|---|---|---|
| always.md | Summary … a main session owns a request and one planner owns a change, and only work done in place stays with the main session … | Summary … one session owns intake and one owns the change …; overview of the ownership rule, not a separate instruction. |
| always.md | A session in the project's main workspace is a main session. | A main session or a planner whose change was accepted can take a new request. Eligibility is an ongoing cross-action rule. |
| always.md | It owns a request until the owner's yes to what is wanted: it takes the request, has the research done, and asks. | That session owns intake until the owner directs work on a change. Cross-action authority boundary. |
| always.md | It names itself by its topic … the kit names it for that change. | Use `govkit name <keyword>` when taking up a new topic. Voluntary naming needs an agent instruction; automatic naming stays with code. |
| always.md | From that yes, one planner owns the change to its end, simple work included. | From then on, one planner owns the change to its end, simple work included. Connects the ongoing owner rule to the preceding intake boundary. |
| always.md | The kit starts it in the change's own workspace; the main session tells the owner where it is and writes nothing more for that change. | The intake session tells the owner where the planner is and writes nothing more for that change. Placement is enforced by the command; the handoff and reporting duty needs to remain with the session. |
| always.md | Two cases have no separate planner. Work done in place: the main session makes the edit itself and owns the work to its end. A host that cannot start a session: the main session carries on as the planner. | The intake session keeps the work if it is done in place or the host cannot start a planner. One cross-action ownership exception replaces three sentences. |
| planning.md | Runs only when the request is unclear: ask only what is unclear, and go on when the owner has answered. | Ask only what is unclear; wait for the answer. The intake judgment belongs at this step. |
| planning.md | A main session told to work on a wanted item … continues into Phase 2 after rating. | If intake starts from a wanted item, rate it at `rate-starting` and start its planner (`govkit hand <name> --unit planning --items <id>[,<id>]`); if the host cannot start one, continue into Phase 2. The immediate handoff applies to all eligible callers and stays at the step that makes the decision. |

### 10. Restore the held-item readiness fixture
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/open.test.mjs`, `tests/govkit/fixtures.mjs`
Actions: none
- 10.1 `tests/govkit/open.test.mjs`: use a genuinely distinct session for the second plan in the held-item readiness case, preserving the existing assertion. Do not change production code or relax ownership guards.
Proof: `node --test --test-name-pattern='plan written: the plan keeps the items it was opened for' tests/govkit/open.test.mjs` passes and reaches the held-item assertion.
Where: a worker
Profile: cheap-executor: mechanical fixture correction with a named proof.

### 11. Restore the uncertain-launch fixture
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/hand-packets.test.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`
Actions: none
- 11.1 `tests/govkit/hand-packets.test.mjs`: update the existing failed-or-uncertain planner case to verify the durable recorded uncertainty and retained place without depending on the obsolete phrase; preserve the prohibition on blind retries or local continuation. Change no production code.
Proof: `node --test --test-name-pattern='planner: a failed or uncertain start leaves the place' tests/govkit/hand-packets.test.mjs` passes.
Where: a worker
Profile: cheap-executor: fixture-only correction with a named proof.

### 12. Restore the diverged-clone fixture
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/fixtures.mjs`
Actions: none
- 12.1 `tests/govkit/complete-clones-and-checks.test.mjs`: assign a distinct session to the third plan's intake and preserve both divergence refusals and pull recovery. Change no production code; report if the focused test identifies a real implementation defect.
Proof: `node --test --test-name-pattern='in a clone whose local and remote default diverged' tests/govkit/complete-clones-and-checks.test.mjs` passes.
Where: a worker
Profile: cheap-executor: a small fixture correction with a named proof.

### 13. Diagnose and restore the diverged-clone proof
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/fixtures.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/git-store.mjs`
Actions: none
- 13.1 (no file): Identify which caller-origin or current-ownership input causes the second plan’s completion refusal; inspect the actual caller, worktree and session claims. Report the cause and evidence.
- 13.2 `tests/govkit/complete-clones-and-checks.test.mjs`: if the cause is fixture setup, make the smallest correction there. Preserve both divergence refusals and successful pull recovery. If the cause is in production code, report it as a finding with a proposed focused regression rather than weakening the guard or masking the defect.
Proof: `node --test --test-name-pattern='in a clone whose local and remote default diverged' tests/govkit/complete-clones-and-checks.test.mjs` passes with all original divergence and recovery assertions.
Where: a worker
Profile: executor: ownership diagnosis precedes the bounded fixture correction.

### 14. Keep locally accepted ownership retired across divergence
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/git-store.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/hand-end.test.mjs`
Actions: none
- 14.1 `govkit/bin/lib/action.mjs`: for continuation ownership, recognize matching accepted completion on the local default as well as on the currently selected default when the two differ. Check the same claim base and existing worktree and branch ancestry constraints against each receipt, so an old or reused place does not gain authority. Do not change general default selection, the divergence refusals, or unrelated intake checks.
- 14.2 (no file): use the existing diverged-clone regression as the red proof already observed in entry 23 and the green proof after the change; keep the first two plans on the same session. Run the focused ownership correction cases once as well.
Proof: `node --test --test-name-pattern='in a clone whose local and remote default diverged|delivery ownership correction' tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/hand-end.test.mjs` passes; both divergence refusals and pull recovery are asserted by the clone test.
Where: a worker
Profile: executor: narrow ownership correction with existing red evidence and runnable proofs.

### 15. Restore the approval draft comparison fixture
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/check-route.test.mjs`, `tests/govkit/fixtures.mjs`
Actions: none
- 15.1 `tests/govkit/check-route.test.mjs`: correct the setup of the second plan in the owner-route comparison test so the first plan does not block intake. Preserve all first-plan, draft-comparison and withdrawal assertions. Change no production code.
Proof: `node --test --test-name-pattern='an owner route records unchanged drafts' tests/govkit/check-route.test.mjs` passes.
Where: a worker
Profile: cheap-executor: fixture-only correction with a named proof.

### 16. Separate independent owners in the audited intake fixtures
Realizes: One session owns a piece of work at a time
Read: `tests/govkit/action-shared.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `govkit/bin/lib/action.mjs`
Actions: none
- 16.1 `tests/govkit/action-intent.test.mjs`: give the held item a distinct p9 owner throughout start, rating and open in the failed draft case. Trace the analogous direct-route case and separate its holder if it overlaps. Keep all delivered, dropped, held, moved-record and no-write checks.
- 16.2 `tests/govkit/action-corrections.test.mjs`: verify overlapping ownership in the unchanged-plan comparison and offered follow-up listing; use a consistent separate caller for the second plan and the independent holder respectively where confirmed. Preserve review, wording, refusal and list assertions.
- 16.3 `tests/govkit/check-route.test.mjs`: trace the second plan’s direct routes in the approval comparison; align only calls representing its owner if inconsistent. Record any no-edit decisions. Do not change shared defaults, production code, intentional refusals or post-acceptance reuse. Report any guard defect rather than masking it.
Proof: Run once after edits: `node --test --test-name-pattern="draft: a delivered, dropped or elsewhere-in-progress item|an item delivered, dropped or in progress is not drafted over|plan written with --unchanged|the planning start lists, under its own heading|an owner route records unchanged drafts" tests/govkit/{action-intent,action-corrections,check-route}.test.mjs`. Verify all five named cases ran and passed with original assertions before the governed delivery check.
Where: a worker
Profile: executor: distinguish ownership lifetimes and direct calls before editing fixtures.

### 17. Distinguish branch refusals before intake writes
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/git-store.mjs`, `tests/govkit/action-intent.test.mjs`
Actions: none
- 17.1 `tests/govkit/action-intent.test.mjs`: trace the two admission checks. In the existing start-refusal case assert active-change naming other on change/other and retain the precise wrong-checkout check using an ordinary non-default branch. Check no writes after each and preserve all earlier assertions. If the code does not support both intended protections report the discrepancy rather than changing production or accepting either error indiscriminately.
Proof: `node --test --test-name-pattern="start refuses what is not allowed" tests/govkit/action-intent.test.mjs` runs and passes the named case with both refusal checks.
Where: a worker
Profile: executor: distinguish branch classification and checkout guards.

### 18. Retain the intent checkout protection at its own boundary
Realizes: One session owns a piece of work at a time
Read: `govkit/bin/lib/target.mjs`, `tests/govkit/action-intent.test.mjs`
Actions: none
- 18.1 `tests/govkit/action-intent.test.mjs`: supersede the impossible ordinary-branch intent expectation in task 17. In the same named case while on change/other before p2 opens, directly invoke the exported checkout with the real p2 target and inferred stage. Assert the original specific no-open-change wrong-checkout refusal and no writes. Retain both start refusals and all no-write checks from entry 31. No production changes.
Proof: `node --test --test-name-pattern="start refuses what is not allowed" tests/govkit/action-intent.test.mjs` passes with the direct checkout check and both start checks.
Where: a worker
Profile: executor: verify the correct target and inferred stage.

### 19. Leave requirement application to completion
Realizes: One session owns a piece of work at a time; A session is named by its role and what it works on; A change's sessions sit in the change's own workspace
Read: `govkit/bin/lib/complete.mjs`, `capabilities/sessions.md`
Actions: none
- 19.1 `capabilities/sessions.md`: completion preflight refused direct requirement edits from step 3.4. Supersede that step: verify only the nine duplicated scenario and ownership lines differ from the merge base with main, then restore this file alone to that base in the change worktree. Leave approved item blocks untouched for completion to apply once. No edits to wording, no commits or merge.
Proof: `git diff --exit-code main -- capabilities/sessions.md` exits zero. Report the verified scope before restoration.
Where: a worker
Profile: executor: mechanical restoration only, without writing requirement wording.
