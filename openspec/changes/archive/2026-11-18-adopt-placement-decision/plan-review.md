# Plan Review: adopt-placement-decision

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, IR is
`K/docs/infrastructure-requirements.md`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate. The handoff came through the
  session-handoff helper with the owner's launch approval (ask-on-escalation,
  model role `plan-reviewer`, Opus 5.5 high, through `claude-bridge`). The
  owner's direction for this review is in `confirmed-meaning.md`, "The
  owner's direction for Plan Review".
- **Placement:** branch `change/adopt-placement-decision`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/adopt-placement-decision`, Paseo
  workspace `wks_db4cc984a871b709`. `HEAD` is `9c0c5dbb1ea2`, the tree is
  clean and the branch is unpublished. Trusted base: `origin/main` at
  `0d9942017e91`, which is the merge base. Local `main` is at `001383614`,
  one docs commit ahead of `origin/main`
  (`.openspec-kit/docs/pre-integration-check.md` only, outside this change's
  paths).
- **Source session close:** `close-source` for planner agent
  `5dcaf5cb-802d-4473-af12-b81e40221251` returned `closed`
  (`source-closed`).
- **Plan readiness:** `openspec status` reports `isPlanningComplete: true`.
  Artifacts: proposal, design and tasks are done; specs are skipped. The
  action context is repository-local. `openspec validate --strict` is valid.
  `skip_specs: true` holds: K is outside `.openspec-kit/distribution.txt`, no
  accepted requirement describes K, and no delta exists. The task ledger has
  16 open tasks, which match the Structure-delivery tasks.
- **Practice archive:** `openspec-archive-rehearsal.mjs` returned `passed`
  against `origin/main` (`0d9942017e91`) and against local `main`
  (`001383614`), with no paths, no detail and no whitespace findings.
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`.
- **Overlap:** no other change folder is active. `change/build-ledger-layer`
  exists at `001383614`, with a clean worktree and no change folder yet. No
  plan exists to compare with. If it later plans edits to F, it is a merge
  concern for Change Complete.
- **Coverage and rigor:** round 1 of the current count; coverage `new` (no
  earlier review baseline). Factors:
  - Scope: design text only, 13 files, non-normative, and nothing is built.
  - Risk: the runtime items C2, C3 and S build from this text, so an error
    would spread.
  - Complexity: F is about 4,350 lines, and the old placement is stated in
    many places.
  - Uncertainty: D1 reads the owner's word "route".
  - Reversibility: fully reversible by revert.
  - Alternatives: the owner asked for every possible alternative design to
    be assessed.

  Rigor: **Deep**, because there are several credible approaches per
  decision and consequential interactions with S and the routing layer.
  Stage 1 is isolated, as the rule requires for an automatic `new` Deep
  review.
- **Isolated Stage 1:** `session-handoff.mjs start --kind plan --coverage
  new --round 1 --feedback-file <owner's verbatim item-1 answer>`.
  - Session `327a485a-e2f7-4420-b4eb-e2bf7874e032`,
    `paseo-session: contained (pi-reviewer)`.
  - Requested and observed: `claude-bridge/claude-opus-5-5`, high; the role
    comes from the change overlay `model-roles.yaml`.
  - Status `completed` (`review-collected`). Validation found no problems
    (23,257 bytes).
  - The repository post-check completed. Its limit: it cannot detect pushes,
    writes outside the reviewed worktree, or changes to other branches,
    worktrees or the stash.
  - The result is not flagged, so it is usable.

### Stage 1 result (isolated reviewer, advisory)

The reviewer read the plan, the placement decision, roadmap item P, the A4b
owner file, F, S, IR, principles, rule-mechanics, harness-adapters and the
examples. It found that the plan matches option 3 and its boundary, and it
raised one owner-direction item and eight findings:

- **Feedback Item 1:** an assessment of the alternatives for the plan as a
  whole and for D1 to D7, against the criteria C1 (fewer commits to `main`),
  C2 (no conflicts or overlaps between agents) and C3 (less overhead and
  complexity).
- **RF1:** the proposal says `refs/archive/change/<name>`, but D5 chooses the
  branch `archive/change/<name>`. D5 also departs from the roadmap's gloss
  without saying so.
- **RF2:** the new `Blocked if:` at `write-meaning` blocks the re-entry that
  F's Notes require. It also leaves an interrupted first run unrecoverable.
- **RF3:** S §1 ("Steps only change the working tree") and S §3 (the `act`
  exception) contradict D1, and D8 does not edit them.
- **RF4:** rebuilding on a moved `ideas` tip can overwrite another session's
  change to the same path. `point`, `done` and `drop` change existing
  follow-up files.
- **RF5:** some readers of active changes are missing from D8: the orphaned
  follow-up classification, "Choose the primary target", "Reading related
  ideas" and `objective-sound`. Two example lines also cite `openspec list`.
- **RF6:** `active-changes` is called "Read-only" although it may fetch.
- **RF7:** the restated principle 15 says that planning on the default
  branch would put "every change planner in the shared primary checkout".
  Under option 3, planners still work there.
- **RF8 (low):** after D7, roadmap item C3 still names a `label` operation.
  IR §3.2 item 3 says "each commit naming the other", which content-addressed
  commits cannot do.

Its limitations: it could not run commands, it did not see the owner's
original message, exhaustiveness cannot be proven, it read F only around the
named passages, and it did not read B3's report.

### Stage 2: assessment and dispositions

The presiding session checked each item against its primary source.

| Item | Checked against | Disposition | Class | Route |
|---|---|---|---|---|
| Feedback Item 1 | `confirmed-meaning.md`; the decisions D1 to D7 | Accepted. The assessment follows. It confirms every chosen option except D4's retry, which changes (RF4) | Owner direction to the review | Recorded here; the material rows go into the design |
| RF1 | `proposal.md` item 4; D5; `roadmap.md` P outcome bullet 5; `review.md` N6; `placement-decision.md` condition 3; `confirmed-meaning.md` item 4 | Accepted. The proposal and the design contradict each other. The gloss "a Git reference kept outside the branch list, a new mechanism" was added by the roadmap review (N6, accepted by the presiding session). The owner's decision and the confirmed meaning say only "an archive ref", and `refs/heads/archive/change/<name>` is one. D5 is the better choice on C2 and C3. | Fidelity correction inside the confirmed meaning; the departure from the gloss is disclosed | Change Update |
| RF2 | F 540-546 (`write-meaning`), F 589 (Notes: "A correction from review.dispose re-enters … the procedure runs whole"), F 4275 (create-or-reuse) | Accepted | Fidelity correction inside D1 | Change Update |
| RF3 | S lines 36-47 and 109-117 | Accepted | Missing passage in the D8 inventory | Change Update |
| RF4 | D4; F 3732-3738 (`point`, `done`, `drop`); IR 178-180 | Accepted, with the simpler of the two remedies: no three-way merge | Correction inside confirmed item 3 ("old-tip guard … retry") | Change Update |
| RF5 | F 182, 888, 1349, 1459, 3505, 3729; `idea-ledger-run.md:232`; `idea-ledger/review.md:35` | Accepted, with the reviewer's remedy: define "active changes" once and point the passages that would misjudge at it | Missing passages inside confirmed item 2 | Change Update |
| RF6 | D2; F 4261 (`target-creation-check`'s Effects) | Accepted | Wording | Change Update |
| RF7 | D8 principle 15; F 1573 ("Where planner actions run") | Accepted | Accuracy of the restated principle (confirmed item 5) | Change Update |
| RF8 | `roadmap.md:602`; IR 168-171 | Accepted. The C3 wording is recorded as a note for the later Roadmap Develop lane; no roadmap write. IR item 3 is restated. | Roadmap note and missing passage | Change Update |
| Minor (reviewer, Documentation) | Automated Evidence 3's pattern is split across a line break | Accepted | Wording | Change Update |

#### The alternatives, assessed against the owner's criteria

The reviewer's tables stand as recorded in its result. The presiding session
adds the alternatives below and reaches one verdict per decision.

- **The plan as a whole.** Chosen: P adopts option 3 now, as one design-text
  change. Rejected:
  - Folding P into C3 (the owner turned this down on 2026-11-17).
  - Adopting only the placement and leaving conditions 1 to 3 to later
    items. C2 and C3 would then build without them, which is worse on C2.
  - Splitting the label fixes out of P. That makes one more change on the
    same text, which is worse on C3.
  - Planning change folders on the `ideas` branch and forking at execution
    (added by the presiding session). It is equal on C1. It is worse on C3:
    every planning write would need a checkout-less commit, and OpenSpec
    validation would need a temporary checkout. Execution would need a move
    step. It is also outside option 3.
- **D1.** Chosen: (a). It is the only option with no commit to `main`, no
  folder in the shared checkout and one write method, so it is best on C1,
  C2 and C3 together.
  - (e) splits `change.propose` so that a separate route creates the
    worktree. It fits the word "route" literally, but it costs one more
    route or action for the same result.
  - (f) creates the branch only and makes the worktree later. It costs the
    same as (d).
  - So (a) is the faithful reading of the owner's words, provided the branch
    exists only on the approved path and the change folder is committed on
    `change/<name>`. RF2 and RF3 are the two gaps that (a) opens, and both
    are fixed. **Plan Review confirms D1's reading.**
- **D2.** Chosen: one helper. Rejected:
  - per-reader Git reading (worse on C3);
  - a stored index (forbidden machinery);
  - reading only the default branch (fails condition 1);
  - `git worktree list` or `openspec list` per worktree (local only, worse
    on C2);
  - reusing `target-creation-check` (mixes two purposes).
- **D3.** Chosen: `.gitignore` lines written by `kit-update`, which adds no
  commit of its own. Rejected:
  - `.git/info/exclude` (missing on fresh clones, worse on C2);
  - a global exclude per user, or drafts outside the repository (as D3
    says);
  - no ignore at all (drafts are easy to commit by mistake).
- **D4.** Changed. Chosen: B3's method with the old-tip guard. When the tip
  moved, the commit is rebuilt only when the new commits touch none of the
  route's paths. Otherwise the command stops with nothing lost and reports
  the paths, and the action re-reads them and re-applies its writes before
  its route commits again. Rejected:
  - Blind rebuild (it can lose another session's write, which is worse on
    C2).
  - A three-way merge on overlap (more machinery for a rare case, which is
    worse on C3).
  - Rebase then push (needs a checkout).
  - A lock (forbidden).
  - A persistent `ideas` checkout (brings back the Q4 to Q6 problems).
  - One branch per idea (option 2).
- **D5.** Chosen: the branch `archive/change/<name>`. Rejected:
  - `refs/archive/…`, which the default fetch does not carry, so the link
    breaks on other hosts (worse on C2).
  - A tag, which reads as a release.
  - Never deleting the branch: `active-changes` would list it forever.
  - Recording the tip only in a ledger: unreachable commits can be
    garbage-collected.
  - Making the change tip a second parent of the `ideas` withdrawal commit
    (added by the presiding session). It joins the orphan `ideas` history to
    `main`'s whole history, so `git log ideas` would show every `main`
    commit. That is worse on C3, and it changes how `ideas` is designed,
    which the boundary forbids.
  - Integrating the withdrawn change into `main` to keep it reachable. That
    adds commits to `main`, which is worse on C1.
- **D6.** The answers are the owner's and are not reopened.
- **D7.** Chosen: only `session-label`. Rejected: only the `label`
  operation (more references to change), and an alias (keeps the
  duplication).

#### The correction (bounded, inside the confirmed meaning)

No item changes the outcome, the confirmed meaning items 1 to 7, the
boundaries, the effect envelope or the acceptance criteria, so no owner
confirmation is needed. Change Update makes these exact edits:

1. **`proposal.md`.**
   - Item 4 of "What Changes" names the archive branch
     `archive/change/<name>` and says that it is a branch, so that other
     hosts fetch it.
   - Item 2 adds that "active changes" is defined once, as what
     `active-changes` returns, and that the follow-up orphan check and the
     overlap readers use it.
   - Item 3 says the retry rebuilds only when the moved commits touch none
     of the route's paths; otherwise it stops with nothing lost.
   - "Boundaries and non-goals" gains "Notes for the Roadmap Develop lane"
     (no roadmap write):
     - item P's gloss "kept outside the branch list" differs from D5's
       archive branch;
     - item C3's "`label`, `read` and `find` operations" differs from D7.
   - Automated Evidence 3's pattern goes on one line.
   - Automated Evidence 2 gains a check: `grep -rn "openspec list"
     templates/examples` gives no hit that says what the active changes are.
   - Human Acceptance 1 names the archive-branch choice and its departure
     from the roadmap's gloss.
2. **`design.md` D1.**
   - `write-meaning` creates or reuses the branch and worktree.
   - `Blocked if:` is limited to:
     - an existing `archive/change/<name>`; or
     - an existing `change/<name>` that is not this change's own.

     The branch is this change's own when its ledger's origin entry names
     this idea, or when it is a branch with no commit of its own, left at
     the observed default commit by an interrupted first run.
   - On re-entry (a fidelity finding, or a correction from `review.dispose`)
     the branch and worktree are reused, and the proposal and design are
     rewritten whole.
   - Alternative (e) is added to the table.
   - The "Plan Review should confirm" sentence becomes the recorded
     confirmation.
3. **`design.md` D2.**
   - The helper's Effects become "No working-tree, record or branch write;
     under a policy that permits remote reads, its fetch updates
     remote-tracking refs."
   - "Active changes" is defined once, in the helper and in
     `project.inventory`.
   - The readers' list gains:
     - the `follow-ups` rule's "Choose the primary target";
     - the rule paragraph "Reading related ideas";
     - `idea.intent` › `objective-sound`;
     - the orphan classification in `routing.follow-up-outcomes`,
       "Orphaned follow-ups", and in `follow-up list --orphaned`. A change
       name counts as matching when it names an active change or an
       archived one.
4. **`design.md` D4.** The path-overlap rule replaces the blind rebuild in
   the S §7 text and in IR "Concurrent writers". A row for the three-way
   merge is added and rejected.
5. **`design.md` D5.**
   - Add the departure note: the owner's words are "an archive ref"; the
     roadmap's "outside the branch list" gloss came from the roadmap
     review (N6), and the branch reaches other hosts.
   - Add alternatives (iv) "record the tip only in a ledger" and (v) "a
     second parent on `ideas`", both rejected.
6. **`design.md` D8.**
   - **S:** add §3 `act` (the exception extends to the change's branch and
     worktree through helper `worktree`, at `change.propose`'s
     `write-meaning`, with provenance) and §1 (a pointer to that exception
     in "Act steps mutate the worktree").
   - **F:** add the passages of item 3 above.
   - **Examples:** `idea-ledger-run.md` around line 232 and
     `idea-ledger/review.md` around line 35 change "(none; `openspec list`
     shows no active change)" to "(none; `active-changes` lists no change
     branch)".
   - **IR §3.2 item 3:** "the `ideas` commit names the change's commit"
     replaces "each commit naming the other".
   - **Principle 15:** "and every change's planning writes and commits in
     the shared primary checkout" replaces "and every change planner in the
     shared primary checkout".
7. **`tasks.md`.**
   - 2.1 carries the RF2 rule.
   - A new task 2.4 covers S §1 and §3.
   - 3.1 carries the Effects wording.
   - 3.2 carries the added readers and the definition.
   - 4.1 carries the path-overlap rule.
   - 8.1 and 8.2 carry RF7 and RF8.
   - 9.1 adds the two example lines.

Expected coverage of the return: `bounded`. It corrects passages and
adds missing ones, and it replaces neither the result nor its framing.
Checkpoint action: the reviewed `9c0c5dbb1` is preserved. This record and
Change Update's edits are checkpointed together as one `update:` successor
in this session, with no interim commit: the same agent, branch, worktree
and authority, and no recipient needs an intermediate commit.

## Round 2 (2026-11-18): bounded recheck of the round 1 correction

### Preflight

- **Entry:** the Change Update return from round 1's Stage 2, in this same
  session. It is automatic.
- **Checkpoints:** the reviewed `9c0c5dbb1` is preserved. The correction
  successor is `481da452c` ("update: … Plan Review round 1 corrections"),
  on `change/adopt-placement-decision`. It is unpublished and the tree is
  clean.
- **Changed paths:** `proposal.md`, `design.md` and `tasks.md`, plus this
  record. Implemented labels: RF1 to RF8 and the minor AE3 fix.
- **Coverage:** `bounded`. Each edit corrects or adds passages named in
  round 1, and none replaces the result or its framing. Round 2 of the
  current count. Stage 1 stays in this session (context-integrated); rigor
  stays Deep for the changed surfaces.
- **Practice archive** on `481da452c` against `origin/main`: `passed`, with
  no paths and no whitespace findings. `openspec validate --strict`:
  valid. `isPlanningComplete`: true. Task ledger: 17 open tasks (2.4 is
  new).
- **`skip_specs`:** reassessed and kept `true`. The corrections stay in
  K's design text, and no accepted behaviour contract changes.

### Recheck

| Item | Fix found | Result |
|---|---|---|
| RF1 | Proposal item 4 names the branch `archive/change/<name>`. D5 states the departure from the roadmap's gloss and why. Boundaries carry the note for the Roadmap Develop lane. Human Acceptance 1 shows it to the owner. | Resolved |
| RF2 | D1 "Re-entry and an interrupted run" defines what counts as the change's own branch: the origin entry names this idea, or the branch is empty at the observed default commit. `Blocked if:` covers only an archive branch or another change's branch. D8 item 1, the Risks and task 2.1 match. A fidelity finding at `review-meaning`, which comes before the route's commit, is the empty-branch case. | Resolved |
| RF3 | D1 points at S. D8 "S" adds §3 `act` and §1. New task 2.4. | Resolved |
| RF4 | D4 rebuilds only when the moved commits touch none of the route's paths; otherwise it stops and re-reads. The same rule applies after a rejected push. Alternatives (iv) to (vi) are added. Proposal item 3, the D8 IR "Concurrent writers" entry and task 4.1 match. | Resolved |
| RF5 | One definition of the active changes, in the helper and `project.inventory`. D2's readers and D8 add `objective-sound`, "Reading related ideas", "Choose the primary target" and both orphan passages. The two example lines are in D8 and task 9.1. Automated Evidence 2 searches for `openspec list`. The orphan wording keeps "an archived change" as its own orphan case. | Resolved |
| RF6 | D2, D8 and task 3.1 carry the Effects wording. No "Read-only" remains for the helper. | Resolved |
| RF7 | Principle 15 in D8 says "every change's planning writes and commits in the shared primary checkout". Task 8.1's proof matches. | Resolved |
| RF8 | The D8 IR §3.2 item 3 restatement and task 8.2 (with a search) cover the IR wording. The Boundaries note covers C3. | Resolved |
| AE3 | The search is on one line, in a code block. | Resolved |

The recheck found no newly introduced defect. The effect envelope,
boundaries, confirmed meaning items 1 to 7 and the Q2 to Q9 table are
unchanged.

### Acceptance preview

- **Automated Evidence 1:** reachable. The baseline is 41 `ok` lines and
  `0 problems`, verified in round 1.
- **Automated Evidence 2:** reachable. The searches are named, and the
  provenance exceptions are listed in `evidence.md`.
- **Automated Evidence 3:** reachable. The pattern is runnable as written.
- **Automated Evidence 4:** reachable. D8 is the inventory, and extra hits
  are listed.
- **Automated Evidence 5:** reachable. The D6 sentences and places are
  exact.
- **Automated Evidence 6:** valid at `481da452c`.
- **Human Acceptance 1:** stays the owner's. It now also shows the archive
  branch and its departure from the gloss. It is not inferred.

The proof method is proportionate. Searches and K's two checkers find
missed passages, and the owner judges the meaning. No durable test is
added. No live behaviour check is needed: K is outside the payload, and no
installed agent reads it.

### Result

**Stable.** The plan is complete and Apply-ready at the checkpoint that
carries this record. Execution authority: the owner's protected-meaning
confirmation covers Change Execute once Plan Review returns the plan
stable (`proposal.md`, "Origin and roadmap trace"; `confirmed-meaning.md`).
No plan-only choice and no unmet recorded dependency exists. Next: start
Change Execute in a fresh session through the session-handoff helper, with
the worker role (Opus 5.5 medium, from `model-roles.yaml`).

Checkpoint action: `481da452c` has had no reliance beyond this presiding
session's own bounded recheck, and it is unpublished. So this record is
amended into it, as the run's one durable commit, after the amendment
safety checks.

## Round 1, new count (2026-11-18): Plan Review for Change Review round 1

This count starts because a Change Review finding entered Plan Review. The
originating round is Change Review round 1 of delivery `b8360088f`
(`findings.md`, "Change Review round 1"). One Change Update, then Plan
Review, then Change Execute, then a return to Change Review, is one Change
Review correction.

- **Reviewed checkpoint:** the plan at `f57ffed99`, as delivered at
  `b8360088f`.
- **Provenance:** the automatic return from Change Execute to this planner
  session, under the owner's execution authority.
- **Coverage:** bounded: RF1 to RF8 and the plan passages they touch.
  **Rigor:** Deep.
- **Stage 1:** the Change Review isolated reviewer's findings, read in
  `findings.md`. Plan Review runs no second Stage 1 for the same items.

### Stage 2: dispositions

Every item is accepted. None changes the confirmed meaning: items 1 to 7,
the Q2 to Q9 answers and the boundaries stay as they are. So no owner
approval is needed first, and the correction is made inside the meaning by
a bounded Change Update. Each remedy below is the smallest that removes the
defect, judged against the owner's criteria: no new commits to `main`, no
new conflicts between agents, and the least added mechanism.

| Item | Disposition | Correction (plan) | Alternative rejected |
|---|---|---|---|
| RF1 | Accept | D3: the text states that `git status`, and so fact `git.changes` and rule "Governed commits", does not show drafts under the ignored paths. The passages that promise "the next action reports them" say the next action reads the draft paths themselves. How it does so stays A1d's open point (`follow-up` Kit source), which now names idea drafts as well as follow-up files. | Specify a detection command now: that would settle part of A1d's held item, which is the roadmap lane's. |
| RF2 | Accept | D3: the lines are anchored, `/ideas/` and `/follow-ups/`, in every passage that quotes them. | A per-directory exclude: needs host setup, as D3 (ii). |
| RF3 | Accept | D5: `branch-cleanup` names the guards that apply to a withdrawn change: the archive branch is verified at the observed tip, the branch's worktree is clean, there are no recovery artifacts, no other worktree or running session needs the branch, and no Git operation is unresolved. The integration guards (completion tip, accepted checkpoint, exact parents) do not apply to it. The local delete is forced only after the archive branch is verified at the same tip, and the remote copy is deleted only when its tip is the one observed. | Merge the withdrawn branch somewhere before deleting it: adds commits, as D5 (vi). |
| RF4 | Accept | D8, worked examples: the origin entry, and the idea ledger's review entry and disposition, name the idea at `a6c91d2`, the last `ideas` commit before the transition, which `change.propose` read. `9b3e5f1` stays only as the commit that records the review entry and the disposition. Later entries that read `9b3e5f1` (change ledger review, baseline) are unchanged. | Reverse the commit order: contradicts IR §3.2 item 3 (RF8 of the first count). |
| RF5 | Accept | D2 and D5: a withdrawn change counts as active until `branch-cleanup` has moved its tip to `archive/change/<name>` on the owner's release. The `session` overview and the orphan classification state the same rule, and the window is a stated limit of the result. | Read a withdrawal record in `active-changes`: how a change is withdrawn after creation is the routing layer's and is not designed, so there is no record to read. |
| RF6 | Accept | D1: `target-creation-check` runs at `write-meaning` only on a first run, and treats the change's own branch, as `write-meaning` defines it, as reuse, not a collision. On re-entry it is work on an existing target, and the check does not run. The rule "Before creating a target" (F:1248) says the same. | Delete the empty branch on a rerun: a destructive step for no gain. |
| RF7 | Accept | D3 and D1: D3's placement sentence is adopted into F and IR. A draft is written in the checkout of the target it belongs to. The idea's drafts, which are the review entry, the `became` disposition and the follow-ups the idea settles, are written in the primary checkout, even when `osgk follow-up done` runs from the change's worktree. A change's own follow-ups are written in its worktree. The route's command reads each draft from that checkout. | Drafts wherever the command runs: one route's `ideas` drafts would be split across two checkouts. |
| RF8 | Accept | D7: `session start` stores a new session's label by `session-label`'s rules, through its adapter. "Where it is kept" says the label is read and written only through `osgk`: `session-label` for the calling session, and `session start` for the session it starts. The harness-adapters intro (lines 1 and 5) names both commands. | Give `session-label` a session-reference argument: one more parameter for one caller. |

The plan changes go into `design.md` (D1, D2, D3, D5, D7, D8),
`proposal.md` (the `.gitignore` lines, plus one Boundaries note for the
Roadmap Develop lane: A1d's open point now covers idea drafts too) and
`tasks.md` (section 11).

### Checkpoint action

- **Entry route:** Change Review Stage 2, then this Stage 2, then a
  bounded Change Update, all in the same context.
- **Source mutation owner:** Change Execute, at `b8360088f`. It has been
  relied on, so it is preserved.
- **Selected action:** one linked successor with prefix `update:`. It
  holds `findings.md`, this section and the corrected plan.
- **Why a commit is needed:** the Change Execute session needs the exact
  checkpoint.

## Round 2, new count (2026-11-18): bounded recheck of the correction

- **Reviewed:** the working-tree correction to `design.md`, `proposal.md`
  and `tasks.md`, before its checkpoint. The record is committed with it.
- **Coverage:** bounded: the corrected passages, and the plan passages
  they touch. The recheck ran in this presiding session, with no helper
  call.

### Recheck

| Item | Check | Result |
|---|---|---|
| RF1 | D3 "Uncommitted drafts" states the gap and leaves the mechanism to A1d. The proposal's Boundaries note records the widened open point for the Roadmap Develop lane. No roadmap write. | Resolved |
| RF2 | The anchored lines are in D3, the proposal and task 11.1. The owner's unanchored words stay in `confirmed-meaning.md`, which is a record, and the earlier `evidence.md` entry, which is history. Anchoring is within "for example". | Resolved |
| RF3 | The withdrawn-change guards in D5 cover the guards that the integration path keeps and nothing more. The forced delete has a precondition. Publication comes first, as before. | Resolved |
| RF4 | `a6c91d2` is timeline item 6's commit, the last `ideas` commit before item 7. Item 5 makes no commit. The baselines kept at `9b3e5f1` are in later commits, so the IR §3.2 ordering holds. | Resolved |
| RF5 | After cleanup, the withdrawn change matches no active change and no archived change. Its open follow-ups become orphaned, which is the intended result. | Resolved |
| RF6 | A rerun after an interrupted first run still checks for every other collision, so the check keeps its protection. | Resolved |
| RF7 | Every `ideas` draft of `change.propose` has exactly one checkout. The helper finds the primary checkout through Git's worktree list, and no new mechanism is needed. | Resolved |
| RF8 | Removing the sense of "only" removes the contradiction without adding a parameter. D7 and D8 both name harness-adapters lines 1 and 5. | Resolved |

The recheck found no newly introduced defect. The effect envelope
(files under K), the boundaries, confirmed meaning items 1 to 7 and the Q2
to Q9 table are unchanged. Automated Evidence 4 covers the new D8 block.
`openspec validate --strict` is valid.

### Result

**Stable.** The corrected plan is Apply-ready at the checkpoint that
carries this record. Execution authority: the owner's protected-meaning
confirmation covers Change Execute once Plan Review is stable
(`confirmed-meaning.md`). Next: start Change Execute for tasks 11.1 to 11.9
in a fresh session through the session-handoff helper, with the worker
role. Its delivery returns to Change Review round 2 (`findings.md`).
