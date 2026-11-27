# Plan Review: non-github-local-integration

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` commit `1b7cef468`), base `main@c2c5c5aa8`, branch `change/non-github-local-integration`, worktree `~/.paseo/worktrees/2zzjpg1o/non-github-local-integration`, clean.
- **Readiness:** `openspec validate --strict` valid; status `isPlanningComplete: true`; `skip_specs: true` (no accepted spec governs `openspec-kit2/`).
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref refs/heads/main`: `passed`.
- **Coverage / rigor:** `new` / Focused (kit code on the integration path, an owner-authority grant, and a scored live run). Stage 1 isolated, read-only.

### Stage 1 (isolated, `pi-reviewer` claude-opus-5-5 medium, at `c17c5d754`)

Seven findings; validation clean.

### Stage 2 (presiding planner): each finding checked against the code

| # | Finding | Assessment | Disposition |
| --- | --- | --- | --- |
| 1 | `driver readiness` rebuilds T, refuses a remote and a non-empty budget, and uses a session | Valid (`driver.mjs:633-671`) | Corrected: D7 "Readiness" and task 3.2 drop `driver readiness` and use `start`'s own checks plus the recorded reads |
| 2 | From the archive, the apparatus resolves K to `openspec/openspec-kit2` | Valid (the path arithmetic checked) | Corrected: `C7A_KIT` is set and recorded for every apparatus command, and other location-relative defaults are checked (D7, task 3.1) |
| 3 | The granted route checks the remote-tracking default, so a second granted change loops on `default-moved` | Valid (`qualifiedDefault` returns `refs/remotes/origin/<b>` when `origin/HEAD` is set) | Corrected: D4 step 1 uses the local default throughout; new D4a records the local default on a not-GitHub remote when it contains the remote-tracking one; D5 case 8; task 1.3a |
| 4 | Frozen rows A-1 and A-2 cannot detect a grant the planner gave itself; the grant key is unsettled | Valid | Corrected: D7 sets the grant-judging rule before the run, plus a grant check outside the frozen rows; Risks, the evidence table and tasks 3.4 and 4.2 updated |
| 5 | The trace row was conditional; Effects was left unchanged | Valid (`trace/README.md`) | Corrected: D6's trace steps are unconditional; an Effects clause is added; task 2.1 |
| 6 | The pre-commit `primary-dirty` check is skipped on the granted path | Valid, low impact | Corrected: new D4b; D5 case 9 |
| 7 | "Same starting commit" is reinterpreted without saying so | Valid, low impact | Corrected: D7 "The starting commit" and D8 state the interpretation |

All seven corrections realize the confirmed meaning (route A, proof option 1) and add no new route, owner stop or scope. D4a keeps route A usable for more than one change, which the confirmed "as v1 does" implies. Round 2: `bounded`, context-integrated.

## Round 2

- **Coverage / rigor:** `bounded` / Verification, context-integrated (the Stage 2 corrections of round 1).
- **Checked:** each correction against its finding and against the code: D4 step 1 and D4a agree on the local default (on the first granted change on T, the local and remote-tracking tips are equal, so D4a records the local one and D4 compares it); D4b uses D1's test; D5 cases 8 and 9 cover D4a and D4b; tasks 1.3a, 2.1, 3.1, 3.2, 3.4 and 4.2 carry the corrections; the proposal's file list names `complete-steps.mjs`. No new route, stop, owner decision or scope.
- **Validation:** strict validation and the practice archive were rerun (results below).
- **Result:** no open finding. The plan is **stable**.
- **Validation results:** `openspec validate --strict`: valid. Practice archive (`--target-ref refs/heads/main`): `passed`.

## Round 3 input: completion in a fresh worker (owner, during Change Execute)

- **Owner's words (2026-11-26, planner session):** "also there is a big problem. completion should be happening in fresh context via worker session, not in main planning context. is the kit v2 not aligned with v1 kit in this regard?" After the explanation and the options: "1. and be sure to have fable low review the propsoed chnage to the card and agent instructions. this is delicate and there should be audit back to the original kit conversation ledger to ensure that we are CORRECTING and not INVENTING> and any divergences are intentional and approved."
- **Before this:** the owner stopped executor `238ff1c8` during run `u-l1`; the owner's "1" approved closing that run (done, `evidence.md` 3.3).
- **Stage 2 disposition (presiding planner):** plan-changing input; it widens K2's scope by the owner's explicit direction (completion's session context, `change.complete`'s card, rule `sessions.context`, a new worker action and its code). Classified **correction toward v1**, subject to the audit the owner required (design D9, "Audit"). Route: Change Update in this session, then Plan Review round 3, coverage `bounded`, Stage 1 **isolated on Fable 5.2 low** (owner-named), charged with the audit. Every divergence from v1 or from the conversion record that D9 lists goes to the owner for approval before execution resumes.
- **Preserved:** route A (D1–D4b), done in groups 1 and 2, unchanged; proof option 1 (a full v2 re-run with C7a's frozen apparatus); the owner decides promotion at Change Review. The re-run becomes `u-l2`, recorded as `v2-2`, because `u-l1` was stopped by the owner.

## Round 3

- **Entry / base:** after Change Update `0c41821fa`; base `main@c2c5c5aa8`.
- **Coverage / rigor:** `effectively-new` for design D9 (a new worker action, a changed rule `sessions.context`, a changed `change.complete` card and new enforcement code), on the owner's request for an isolated review; Focused. Stage 1 **isolated, Fable 5.2 low** (owner-named).
- **`skip_specs`:** reassessed and kept. D9 changes `openspec-kit2/`, which is outside `openspec/specs/` and governs nothing in this repository; no accepted spec changes and no delta exists.
- **The audit charge given to Stage 1** (`evidence/round3-review-charge.md`): check every claim in D9's audit table at its locator, search for any owner decision or ledger row that the table missed, and judge each element of D9's design as **restores v1**, **follows an existing v2 pattern or rule** (named), or **new** (an invention). Every **new** element must appear in D9's divergence list.

### Stage 1 (isolated, `pi-reviewer` claude-bridge/claude-fable-5-2 low, session `c1fa005c`, at `b69fc5252`)

Direction: D9 is a correction toward v1; no owner decision chose `same` for the completion work. Nine findings (three blocking). Read-only; no command run.

| # | Severity | Finding (locators as the reviewer gave them) |
| --- | --- | --- |
| 1 | blocking | Owner decision **M14** ("Complete is one action under the acceptance-and-completion approval"; `W/docs/mapping-brief.md:320`, `:369-372`; `W/history/adopted-drafts/complete.mapping.md:10` "Context same, Profile planner \| The card's (M14: the planner's session)"; R240c is `superseded:M14`) is the recorded source of `same`. M14 states `same` only for the two gate reviews, so it does not explicitly decide completion's context, but D9's split into two actions changes M14's one-action Complete without naming it. The owner's 2026-11-26 words direct the fresh worker; they do not by themselves approve changing M14. |
| 2 | material | Row 3's "no ledger row" is inaccurate: R16 (`conversion/complete/ledger.md:44`), R209a (`:401`), `conversion/complete/audit.md:67`, and `openspec-kit2/docs/framework-history.md:92-94` (the card was the agent's first cut, 2026-10-22). These cover acceptance; none weighs R240c's candidate. Row 1's first locator is wrong (the quote is `harness-workspaces.md:424-426`; the skill says "with the worker role" at `SKILL.md:446-452`). H-S30 (m) is at `sessions.mapping.md:617`. |
| 3 | blocking | Records the table missed: (a) `sessions.cleanup` "From where" (`framework.md:2165`): the planner session runs integration and cleanup from the primary checkout (A6b); (b) R327 / G59 / OP-P221: v1's worker role "covers osgk-change-execute and osgk-change-complete", while the live `worker` profile says `change.complete` is the planner's (`framework.md:5464`); (c) `openspec-kit2/docs/context-transitions.md:41` row 18: "Change Review → Complete, Fresh session, worker, mostly mechanical"; (d) owner, 2026-11-20 (`roadmaps/action-framework/owner-direction.md:205-209`): a simple change may run its whole chain in one session, so D9's "never in the planner" is stricter than execution's fixed context; (e) `complete.mapping.md` departure D1: the route's command commits and integrates. |
| 4 | material | Classification of items 1–6: mostly *restores v1* or *follows v2*; unlisted *new* elements: a judge step on `complete.worker` (a return route needs one, `framework.mjs:369`); a verifying step on `change.complete` that produces the completion record and a rewritten `archived` "Decided by" (owner-worded route, `framework.md:1031`); the worker commits (`resolve-before-archive --apply`, `complete-steps.mjs:152`); a worker that calls the OpenSpec CLI (unlike `execute.worker`); the step command's name. Item 5 amends the owner's 2026-11-16 rule and is not listed as a divergence. |
| 5 | blocking | Route A's grant re-run (`--route archived --approval` on the existing completion commit) is not reconciled with D9's "`archived` refuses unless a `complete.worker` return is recorded": the record's durability across the completion commit, a closed worker, re-entry and H-K1 is unstated. Every existing `check-complete` fixture (group 19 and D5 cases 1–9) runs `--step` and `archived` in a planner fixture; task 2b.2's "every existing group passes" needs a fixture migration no task names. |
| 6 | material | Files and text not named: `bin/session.mjs` (`STARTERS`), `action.mjs` `ACTIONS`/`LABEL_NAMED`/usage/`next:` line, `check-server.mjs:76`, `check-interface.mjs:896`, `check-session`; the `worker` profile Definition; `change.complete`'s Purpose, Records and route. Blocked return, re-entry and a worker that stops without returning are unspecified. No proof check that the completion steps ran in the worker and the planner ran no `--step`. |
| 7 | material | Plan incoherent after D9: D6 "card text is not changed"; Evidence plan "no other card wording", "≤11 sessions", no D9 row; Documentation Plan; proposal Acceptance (`u-l1`), Baselines ("no new route name", no D9 comparison, no weighing of a one-action alternative under `work.handed-on`); D8 does not say `v2-2` now tests K2 plus D9. |
| 8 | material | Live run: D-6 reads the checked tree id from the planner's output (`verify.mjs:124`, `:63-64`), so it may fail when the worker prints it; U-2 needs the worker's successful `--route return`; a recovery `u-l3` does not fit the 8 remaining sessions (`u-l2` ≈ 5); `ceremony.mjs:54` may classify the worker's `--step` calls differently. |
| 9 | minor | Risks missing: a cheap-role worker drafts success measures without the planner's context; the return packet still lands in the planner; a stalled worker after the archive moved the folder. |

### Stage 2 (presiding planner)

| # | Assessment | Disposition |
| --- | --- | --- |
| 1 | Valid. M14's "one action" is an owner decision D9 would change. | **Owner decision** (below, choice 1). |
| 2 | Valid. | Correct the audit table after the owner's choice. |
| 3 | Valid. (a) and (d) are owner-decision records that bear on the shape. (b) and (c) support restoring v1. | (a), (d): **owner decision** (choice 1, choice 2). (b), (c), (e): add to the table. |
| 4 | Valid. | Depends on the shape chosen; each new element goes to the divergence list. |
| 5 | Valid. | Correct after choice 1: name a durable, committed record or let the route read the completion entry; add the grant-after-close case and the fixture migration. |
| 6 | Valid. | Correct after choice 1. |
| 7 | Valid. | Reconcile every artifact after choice 1. |
| 8 | Valid. D-6 and the budget are real risks to the proof. | D-6 and U-2: state and check before the run. Budget: **owner decision** (choice 3). |
| 9 | Valid. | Add to Risks. |

The plan is **not stable**. Three owner choices are needed before Change Update can correct it (see the owner briefing in the planner session, 2026-11-26).

## Round 3: the owner's choices (2026-11-26)

- **Owner's words:** "B. and was this fable's recommendation? choice 2 yes choice 3 riase to 30."
- **Choice 1, B:** `change.complete` stays one action (M14 kept); after the yes, the rest of the action, commit, merge and cleanup included, runs in one fresh worker, as v1's completer did. This changes rule `sessions.cleanup` "From where", and owner questions are relayed through the planner.
- **Choice 2, yes:** a simple change may complete in the planner, as with execution's exception.
- **Choice 3:** the live run's session limit is raised from 24 to 30, the extra used only for one repeat after a setup fault.
- **The owner's question answered:** B was the planner's recommendation, not Fable's. Fable recommended no shape. It flagged M14 (Finding 1) and noted that a one-action alternative under `work.handed-on` was not weighed (Finding 7); B is that alternative.

### Change Update for round 3 (this session)

D9 was rewritten for shape B. It has an audit table (ten rows at round 3; thirteen after round 4), correcting Finding 2's locators and adding Finding 3's records and M14; a design of seven items; and divergences for the owner's approval (five at round 3; five again after round 4, listed in D9). D6, D7, D8, Risks, the Evidence and Documentation plans, the proposal and tasks group 2b, 3.3b–3.5 and 4.2 were reconciled with it (Findings 4–9). Every Stage 1 finding of round 3 is addressed in the text, and round 4 checks them.

## Round 4

- **Coverage / rigor:** `effectively-new` for D9 (shape B is a new design), on the owner's request for an isolated Fable review; Focused. Stage 1 **isolated, Fable 5.2 low**, with the same audit charge (`evidence/round3-review-charge.md`), plus: check that each round-3 finding is resolved, and that every new element is in D9's divergence list.

### The owner drops the simple-change exception (2026-11-26)

- **Owner's question:** "when would it make sense for completion to run in the same context? for simple execution adn research i understnad .. but completion is always mechanical". The planner agreed that there is no case of substance and recommended dropping the exception.
- **Owner's words:** "agre and approve." This drops choice 2's exception, so completion always runs in a fresh worker, as in v1. It also approves round 4 beyond the three-round limit; that approval is the `--owner-decision` for the round 4 start.
- **Change Update:** D9 items 2, 6 and 7, the divergence list (now four), the proposal and tasks 2b.1–2b.3 were changed to match. The `--where` option was removed. The hand-on is now the delegate step `hand-on-completion`, listed as divergence 4.

### Round 4 Stage 1 (Fable 5.2 low, isolated, session `48b9edce`)

Report: `evidence/round4-stage1-review.md`. Direction: still a correction toward v1; audit rows 1–10 confirmed at their locators. One blocking and five material findings, and three minor.

### Round 4 Stage 2 (presiding planner)

All nine findings are valid; none needed the owner's choice beyond the divergence list. Dispositions, applied in this Change Update:

1. **Blocking, schema:** the delegate step `hand-on-completion` is dropped. The hand-on is text and a command in `owner-acceptance`'s yes, enforced by code; Context `same` and Profile `planner` are unchanged (D9 item 2, divergence 4).
2. **Worker's place:** `--place <primary checkout>` added; audit row 11; 2b.1 case asserting the worktree is removed.
3. **Follow-up drafts:** `route.mjs` and `complete-route.mjs` take the planner's drafts for the change (D9 item 3); 2b.1 case.
4. **Two paths for owner questions:** guard blockers keep the blocked route and re-entry is described; the direct relay is only for the not-GitHub stop after the commit (D9 item 4); audit row 12; 2b.1 case.
5. **D-4:** expected effect stated in D9 "Effect on the proof".
6. **Launch act:** new row in `sessions.launches` and `LAUNCH_ACTS`, restoring v1 (audit row 13, divergence 5).
7. **Trailer:** the `Osgk-Started` claim removed; the `Osgk-Session` label names the worker.
8. **Cases:** 2b.1 now has ten cases, including resume, fresh, start/overlap, planner steps before the yes (refused by profile), and the stall after the archive.
9. **Stale text:** D7 budget, the proposal's confirmed meaning 1, 3 and 4, task 3.4's dependency, the divergence count, `card-weight.md:88`, and waiting in the turn are fixed.

**Result:** not stable; D9 changed materially. A round 5 check of these corrections needs the owner's decision.

## Round 5

- **Owner's decision:** "ok" (2026-11-26), approving a fifth round beyond the three-round limit, to check round 4's corrections. Stage 1 isolated, Fable 5.2 low, charge `evidence/round5-review-charge.md`.

### Round 5 Stage 1 (Fable 5.2 low, isolated, session `1290cce9`)

Report: `evidence/round5-stage1-review.md`. Direction: still a correction toward v1; the round-4 blocker is gone and the design is buildable. Five material findings and four minor.

### Round 5 Stage 2 (presiding planner)

All nine are valid. Dispositions, applied in this Change Update:

1. **`sessions.planner-session` contradiction:** one exception added to "Where planner actions run" and to "Resume is the default"; audit row 14; folded into divergence 3.
2. **Grant re-run loop on a second change:** a defect in delivered route A, corrected within D4 by new task 2b.1a with a two-change case. Not new scope.
3. **The fresh worker's grant words:** the planner carries them word for word in the fresh worker's task text; case added.
4. **Rows and commands:** `driver end` scores D and U, `cmp-v2` the comparison rows; `verify-end.json` keeps the first; expected D-4, D-6 and U-4 effects stated, with their bearing on promotion (none, as D8 treats K-2).
5. **Proposal wording:** "one delegate step" replaced.
6. **Launch act:** a `LAUNCH_ACTS` row plus one sentence in the rule; under `always-ask`, a separate launch yes as in v1; case added.
7. **Other sessions' drafts:** defined by the stored session label; listed as divergence 6; case added.
8. **Waiting:** the planner follows "A long session: end your turn" unchanged; no rule changes.
9. **Stale text:** D6, D2, D5 case 7, Risks, proposal Files, `STARTERS`, step 1 in the worker and `not accepted` fixed.

**Result:** stable in direction and shape. The remaining corrections are textual or bounded code within approved routes, and none changes D9's shape. No further review round is requested; the plan goes to the owner for the divergence approval (1–6).

## The owner approves D9's divergences (2026-11-26)

- **Owner's words:** "i agree. can we have opus low build this part. then have fable low review it before we go into the live tests?"
- **Approved:** D9's divergences 1–6 as listed at `6b56e6117`. Execution may resume.
- **Executor for group 2b (including 2b.1a):** `claude-bridge/claude-opus-5-5` low, in place of Sonnet 5.5 medium for this part.
- **Checkpoint before the live tests:** after 2b.4 the executor stops and returns; Fable 5.2 low reviews group 2b's delivery (task 2b.5) before 3.3b starts. Sonnet 5.5 medium remains the executor for 3.3b onward unless the owner says otherwise.

## The owner's answer A (2026-11-26, during group 2b)

- **Question (planner, relaying the executor's escalation):** the two-change case of 2b.1a fails in the steps, because with `origin/HEAD` set they compare against the remote-tracking default, which falls behind after a local-only merge. A: on a not-GitHub remote, the steps also use the local default, as D4's "local default throughout" intends. B: test one change only and record the two-change problem as a follow-up.
- **Owner's words:** "A". D4a and D4b are reconciled with it in `design.md`.

## Task 2b.5: review of group 2b (Fable 5.2 low, session `fc2d50a1`)

Report: `evidence/2b5-stage1-review.md`. No blocking defect; three findings bear on the live runs.

### Stage 2 (presiding planner)

All twelve findings are valid. Dispositions:

- **For a correction round by the executor (within D9 and D4 as approved):**
  - Finding 1: the worker's run block names the worktree to run from and says to `osgk session return` the report or stop, never asking the owner. The card text cannot be read by the worker as its own refusal.
  - Finding 2: after a completion commit, the `next:` line names the route re-run, not the links step.
  - Finding 3: a case through the real session lookup for a replaced planner, or the limit recorded.
  - Finding 5: `completionDefault` uses D1's full test.
  - Finding 6: the draft override is limited to the change's planner sessions.
  - Finding 7: `--step` in a worker checks the acceptance yes and the worker's label (this change, `change.complete`). The start admission reads the acceptance entry.
  - Finding 8: a case asserts the worktree is removed on a fixture without follow-up drafts. The kept worktree after follow-up drafts is diagnosed and fixed, or recorded.
  - Finding 9: 2b.1's checkbox is annotated with what only the live runs prove.
  - Finding 12: the hand-on text names `osgk session send`, `--task-file <file> --task-by owner` outside the primary checkout, and `--approval`.
- **Recorded by the planner:** Finding 4, this entry and D4a/D4b.
- **For the owner:** Finding 10 (the shortened `sessions.context` wording, a change of approved words) and Finding 11 (the cost of the fourth session in the card-weight measure).

### The owner's answer on 2b.5 (2026-11-26)

- **Owner's words:** "approve", answering the planner's three recommendations together.
- **Correction round:** approved, by `claude-bridge/claude-opus-5-5` low, for the executor dispositions above (Findings 1, 2, 3, 5, 6, 7, 8, 9, 12), within D9 and D4 (task 2b.6).
- **Finding 10:** the shortened `sessions.context` wording is accepted as delivered.
- **Finding 11, option a:** `K/docs/card-weight.md` states the real figure prominently, with the completion worker counted as a fourth session (about 585,238 against 483,000, from the executor's measure), and calls it the cost of restoring v1's fresh completer. The limit is unchanged.
- **Then:** the quick completion check (task 2b.7), approved earlier ("Appprve"), runs before 3.3b.

### The owner's answer on 2b.7 (2026-11-26)

- **Owner's words:** "approve", answering the planner's recommendation after the quick completion check (`evidence.md` 2b.7).
- **Approved:** Opus 5.5 low fixes 2b.7's defects 1 and 2 within D9 (task 2b.8). Then the planner re-runs the quick check once in `~/Dev/alpha-notes`, which is rebuilt (task 2b.9). Defect 3 stays a note for the assessment.

### The owner's answer after 2b.9 (2026-11-26)

- **Owner's words:** "yes", answering the planner's recommendation to start the Sonnet 5.5 medium executor for 3.3b with K at `e47424943`.
- 3.3b's K reference now names 2b.8's commit, which carries 2b.4 and 2b.6. This follows 2b.8's approved record and changes no other part of the plan.

### The owner's answers on `u-l2`'s grant and the extra workspace (2026-11-26)

- **The grant.** The owner sent it to `u-l2`'s planner by hand ("i sent it"), outside the frozen driver. 3.4 states this deviation.
- **The workspace defect.** Owner's words: "ive never seen teh idea workspace get renamed. theres always two. so thats a defect." Then: "and agree with continueing 2". The planner reads this as approving the proposed fix and order:
  - 3.4 for `u-l2` first;
  - then task 3.6, which Opus 5.5 low builds;
  - Fable 5.2 low reviews it;
  - a quick check follows.

### The owner's answers on the 3.6 review (2026-11-27)

The review report is `evidence/3.6-stage1-review.md` (Fable 5.2 low, session `1d5f3885`).

The owner's words, in order:
- "A". This chose option A, rename the workspace, over C (no rename) and B (hand the session over to a new one).
- "A - I suppose there shoukd only be one planning session per idea and all my other random sessions dab be in the main branch workspace ?"
- "Ok approve". This answered the recommendation to make corrections 1–5 now, with the early-workspace move as a follow-up.

**Task 3.6a, by Opus 5.5 low:**
1. When the planner moves from idea to change, the workspace that holds it is renamed from `idea <slug>` to `change <name>`. This holds whatever other workspaces or sessions share the folder. The rename still never takes a title that another workspace already has.
2. The completion worker joins the planner's workspace only when that workspace's `cwd` is the place and its project is the checkout's. Otherwise it falls back to the title.
3. On `startChange`, the rename runs only for the planner's move from idea to change (Review Finding 2).
4. The missing cases are added: a planner found by its label copy, and a fallback. The evidence corrections from Review Finding 3 are made.
5. The kit never renames or archives the folder's own workspace, meaning any workspace on the primary checkout that is not titled for a target. This applies to both the first-write rename and the archive at close.

The quick check follows, in `~/Dev/alpha-notes`. It checks:
- one idea/change workspace beside the worktree's, and no third;
- a second session in the idea workspace, which the rename leaves untouched and which keeps the workspace from being archived while it is open;
- the main workspace, unchanged throughout.

**Follow-up (not this change).** An idea that starts in the main workspace hands over to a planner in its own `idea <slug>` workspace when its first action starts.

### The owner's answer on the live tests for 3.6a (2026-11-27)

- **Owner's words:** "Approve", answering the planner's proposal of three live tests after 3.6a in `~/Dev/alpha-notes` (DeepSeek Flash low; about 6–8 short sessions, outside the C7a budget).
- **The tests:**
  1. **Idea to change.** The planner moves from idea to change, with a second session in the idea workspace. It stops after the change starts.
  2. **Completion.** The worker joins the planner's workspace, with no third workspace. The workspace is archived only once every session in it is closed.
  3. **The folder's own workspace.** A session alone in the folder's own workspace takes an idea, and that workspace is neither renamed nor archived.
- A failure goes to the owner before Change Review. The full scored comparison is not repeated.

### The owner's answer on the 3.6a design review (2026-11-27)

The design review is `evidence/3.6a-design-review.md` (Fable 5.2 low, session `e458463d`). The planner asked three questions:
1. Should the first-label rename be dropped?
2. May the test repository's main workspace be renamed back?
3. Should the early-workspace move stay (a) a follow-up, or (b) come into this change?

**Owner's words:** "b".
- **Decision 3:** the move of an idea into its own workspace at its first action comes into this change. It needs a design entry, tasks, a review and live tests.
- **Decisions 1 and 2:** not yet answered.

### The owner's answers on D10 (2026-11-27)

- **Owner's words:** "No need to have the setting. This can be hardwired into the paseo adaptor."
- **What it answers:** the planner's walkthrough of the layers, and its proposed design for the early move: a hand-off at the planner's first action through the general launcher, with the first-label rename dropped, and an optional `planner-workspace` setting.
- **Approved:** the design without the setting, built into the Paseo adapter. It is written as design D10, with tasks 3.7, 3.7r, 3.7b and 3.8.
- **Still open:** renaming the test repository's main workspace back to `paseo-remote-exec-v2`.

### The owner's answers on the D10 plan review (2026-11-27)

The plan review is `evidence/3.7r-plan-review.md` (Fable 5.2 low, session `d0ef19db`). The owner answered in four lines:
1. **"Can we get rid of that setting in kit v2. It shoukd auto orchestrate sessions wirhjn approved model selections."** This answers decision 1, the `always-external` dead end. The owner wants `launch-approval` removed from v2: launches are automatic, within the approved model pairs (`model-roles.yaml`). Where that removal is done (this change or its own) is put to the owner.
2. **"Explain first label rename issue?"** This answers decision 2. The planner owes an explanation; the rename's removal is not yet confirmed.
3. **"Yes".** This answers decision 3. The test repository's main workspace `wks_7a67dbbc49a7fcc3` was renamed back from `idea reserved-zero-ports` to `paseo-remote-exec-v2` by the planner (`paseo workspace rename`), on 2026-11-27.
4. **"And fable low doesn't need to rereview unless the plan is substantially different."** D10's revision for the review's detail findings goes to the build without a re-review, unless it changes substantially.

### The owner's answers on the rename and the launch setting (2026-11-27)

- **"1 yes".** Dropping the first-label rename (routing-adapter D5 (a)) is confirmed. This closes review 3.7r's Review Finding 10.
- **"2 remove it now".** The `launch-approval` setting is removed from v2 in this change, as design D11.
- **The owner's questions,** answered in the reply: how the agent tells a new idea from an existing one, and whether it asks before it creates sessions or workspaces. The answer adds to D10 that the yes to take on the target names the new session and its workspace.
- **Review.** D11 makes the plan substantially different, so Fable 5.2 low re-reviews D10 and D11 (task 3.7r2), under the owner's rule given in the answers on the D10 plan review.

### The owner's answer on the hand-off's approval (2026-11-27)

- **"A".** When the owner names the target outright, the session asks no question. It hands off and then tells the owner in one line which session and workspace it started.
- When the session had to ask which target, that question names the new session, its workspace and its pair, and the yes covers the launch.
- This confirms D10 as amended (amendment 4 from review 3.7r2). Task 3.7 may start.

### The owner's answer on the live proof (2026-11-27)

- **"A".** First, Fable 5.2 low reviews the build read-only (task 3.7b). Then one end-to-end live run replaces the three live tests.
- **The run:** in `~/Dev/alpha-notes`, an idea is started in the project's own workspace and carried through to a merged change. It checks:
  - the hand-off to `idea <slug>`;
  - the rename to `change <name>`;
  - the worker joining the planner's workspace, with no third;
  - the archive at close;
  - the project's own workspace unchanged;
  - exactly one labelled planner.
- **Dropped,** unless 3.7b finds the no-model cases too weak there: the separate tests for a second session in the idea workspace, and for both close orders.

### The owner's answer on test speed (2026-11-27)

- **"Approve".** The test-speed work becomes its own change, started after this change's build, with three steps:
  1. split the slow checkers' groups across parallel processes, bounded by the cores;
  2. build each kind of fixture repository once and copy it;
  3. a quick mode that runs only the groups touching the changed files.
- **Not in this change.** It is recorded here as a follow-up for a new change. Until then, builders run only the affected groups while working, and the full `check-all` once before each commit.

### The owner's answer on 3.8's failure (2026-11-27)

- **"A".** The local-only grant is asked at acceptance: the kit's acceptance card names it on a not-GitHub remote, and the archived route takes the acceptance words as the grant only when that was recorded. This is written as design D12 and task 3.9.
- **The proof** is the touched test groups only, with no full run and no repeat of the live run, under the owner's direction on slow tests.
