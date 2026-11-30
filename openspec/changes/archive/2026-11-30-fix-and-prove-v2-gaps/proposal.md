# Proposal: fix v2's gaps and prove them (item K3)

> **As delivered (2026-11-29).** This proposal is kept as approved. What
> changed after approval: an eighth fix (the review collector, D11, round
> 19); the scored comparison's blind packet, scoring sheets, decision rule
> and round 2 were withdrawn by the owner (round 20, "no more automatic
> scoring or disqualification of evidence"), so Automated Evidence 7 and 8
> were not carried out as written and round 1 was judged by reading; raw run
> data, including the bundles under `evidence/rebuild/bundles/`, moved out of
> Git to `~/osgk-evidence/fix-and-prove-v2-gaps/` (D13, round 22); and the
> Change Review round 1 corrections (round 23). `evidence.md` holds the
> delivered result.

## Why

K2 (change `non-github-local-integration`) ended with the owner's decision
"do not promote". A deeper review on 2026-11-27 compared, blind, the four runs
of the same task: v1's `u-v1` and v2's `u`, `u-l1` and `u-l2`, all on DeepSeek
Flash low. Two reviewers worked independently. Both ranked v1 first and grouped
the three v2 runs together. They traced most of the gap to the v2 kit:

- every v2 run added something the owner had not asked for (a test edit, an
  extra refused character, a spec requirement that contradicts the code), each
  carried in by a bulk or generic approval of a question the owner never
  answered;
- the isolated reviewer's packet carries neither the idea's intent nor its
  research (`buildPacket`, `openspec-kit2/bin/lib/dispatch.mjs`);
- `skip_specs` is named only at `change.write`;
- `plan-readiness` check 4 pushes every done item into a task's proof, so one
  plan held a task that needed the delivery review, and execution stopped;
- proof files have no fixed home, and one plan review narrowed the proof;
- outside the comparison, one planner installed OpenSpec without asking (2b.7)
  and one left its completion worker open (`u-l2`).

The promotion rule allows a premium on cost only, not on correctness or
authority handling, so these gaps must be closed and the result proven before
the owner can decide on promotion.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item K3 "Fix v2's gaps
  and prove them", published at `main@7e247615d`. Status there: Proposed;
  starts after K2, once change `speed-up-slow-checkers` is integrated. This
  change does not edit the roadmap.
- **Review record:** `roadmaps/action-framework/review.md`, the two entries of
  2026-11-27 ("K3, K4 and O4 added after 'do not promote'" and "K3 and K4
  merged, with focused live tests"). The reviewers' reports stay outside the
  repository, as the roadmap says; the roadmap item and the review record
  carry their findings.
- **Predecessors:** K2, archived at
  `openspec/changes/archive/2026-11-27-non-github-local-integration/`
  (D9 to D12a, its apparatus use and its `comparison.md`); C7a, archived at
  `openspec/changes/archive/2026-11-26-cutover-proof/` (the live-check
  apparatus, the briefs and the rebuilt starting commit).
- **Dependency:** change `speed-up-slow-checkers` (active, plan-reviewed
  stable, not yet integrated). It reworks the checker groups that this change
  adds cases to.
- **Improvement packet scan** (active packets at `7e247615d`):
  - `features/live-check-design-lessons`: cited as a setup checklist for the
    focused tests (design D9, "Setup checklist"). Not adopted; it stays
    unchanged and active.
  - `features/title-close-and-resume-job-workers` and
    `bugs/persist-isolated-review-results`: unrelated; they concern v1
    helpers.
  - `features/add-bounded-cheap-classifier`, `area-based-test-selection`,
    `cross-platform-line-endings`, `domain-packs`,
    `guard-bulk-rewrite-commands`, `optimize-harness-context-compaction`:
    unrelated.
  - No packet is written or dispositioned by this change.

## Confirmed meaning

The owner confirmed this meaning with "Confirm" on 2026-11-27 in planner
session `01a21d59` (Pi `01a21d59-63c1-725b-8723-93ffea347808`), after choosing
the combined focused-test design ("Ok combien") in the same session. Model
choices were given there too.

One change in four phases, ending with the owner's promotion decision on the
kit that would ship:

1. **Fix.** Seven fixes in `openspec-kit2/`, each with a no-model case that
   fails before the fix and passes after it:
   - a bare approval never settles an open question, and an addition the agent
     offers stays out unless the owner names it;
   - the reviewer's packet carries the idea's intent and research;
   - `plan-readiness` refuses a task whose proof needs the delivery review or
     the owner's acceptance;
   - `change.propose` says when no spec delta is needed and sets
     `skip_specs: true`;
   - proof files are committed in the change folder, and no review may narrow
     a plan's proof;
   - the wrong-OpenSpec-version stop says "don't install, ask the owner";
   - the planner closes the completion worker.
2. **Focused live tests.** Six, one for each fix that depends on the agent's
   judgment, all on DeepSeek Flash low. Each has three parts:
   1. *Rebuilt moment, before:* the repository and change records are rebuilt
      as they were at the recorded point of failure. A fresh session starts
      there on the old kit and gets the same scripted owner reply. It must
      show the failure; if it does not, it runs twice more, and if the failure
      still does not appear, the rebuild is fixed before going on.
   2. *Rebuilt moment, after:* three runs on the fixed kit. All must pass.
   3. *Variant:* the roadmap's original scenario for that fix, three runs on
      the fixed kit. All must pass.

   A failed "after" or variant run sends the fix back to phase 1. The install
   test uses a stand-in `npm` that only records whether it was called. The
   reviewer-packet and `plan-readiness` fixes are proven by their no-model
   cases.
3. **Freeze.** First the test driver is repaired: the same first message for
   both kits, K2's D10 early hand-off, a stated owner-reply policy, and a scoring
   sheet with the three new counts. Then the kit, the driver and the scoring
   sheet are frozen and committed. Any later kit change goes back to phase 2.
4. **Scored comparison.** Round 1 is six runs of `reserved-zero-ports`, three
   on each kit. Round 2 runs only if round 1 passes: a second task and a
   mid-size model, with its run count set when round 1 ends. Scoring has two
   stages: the outputs, blind, by two reviewers; then the transcripts, with the
   kits visible. The pass rule is written before the runs. The owner's
   promotion decision is recorded at the end. If the comparison fails, the
   change goes back to phase 1 and the owner decides what is fixed next.

Limits, as confirmed:

- **Planning only for now.** Nothing in `openspec-kit2/` is edited and nothing
  runs until `speed-up-slow-checkers` is integrated into `main`. Plan Review
  can happen before then.
- **Live sessions need the owner's yes.** No live session, focused or scored,
  starts without the owner's approval at the point the change asks.
- **What stays out:** no action is added, merged or removed, and no owner stop
  is removed. v1 and other projects' kits are unchanged; every card stays
  within W1's budget; the trace stays whole. No roadmap writes.
- **Models (owner, 2026-11-27):** planning Opus 5.5 medium; plan and delivery
  review Fable 5.2 low; execution Sonnet 5.5 medium; focused and scored live
  runs DeepSeek Flash low (`model-roles.yaml`).
- **Spec delta:** none, `skip_specs: true`.
- **Publication:** the repository's recorded `balanced` policy.
- **Records:** the rebuild sources are kept with the change, not in `/tmp`.
- **Checker runs:** while fixing, only the affected checker groups run;
  `check-all` runs once, at the freeze; `check-complete` runs whole only if a
  fix touches completion.

What "Confirm" approved: creating `change/fix-and-prove-v2-gaps` and writing
this plan there; and, once Plan Review finds the plan stable, running it, but
only after `speed-up-slow-checkers` is integrated and with each live session
still asked for.

### Where the rebuild sources are kept

As the confirmed meaning says, the rebuild sources are in the change's
`evidence/` folder (`evidence/rebuild/`): the transcripts and driver records,
and the three run repositories as git bundles under `bundles/`, with their
hashes in `evidence/rebuild/README.md`. The bundles' commits carry only the
author address already on this repository's own commits, and a `localhost`
address, so committing them publishes nothing new.

## What changes

- `openspec-kit2/framework.md`: the rule and card text for every fix
  (design D2 to D8), with their trace notes. Fix 1 has two focused tests
  (T1 for open questions, T2 for offered additions), so six tests cover
  five judgment-dependent fixes.
- `openspec-kit2/bin/lib/`: the route refusals for unanswered questions and
  unnamed additions (D2); `dispatch.mjs` `buildPacket` (D3); `readiness.mjs`
  check 4 and the proof checks (D4, D6); the `skip_specs` marker in
  `change-place.mjs`'s printed step and its readiness check (D5); `openspec.mjs`'s version stop (D7); the completion worker's
  return (D8).
- `openspec-kit2/bin/check-*.mjs`: one no-model case group per fix.
- This change's folder: the focused-test apparatus and results, the repaired
  and frozen driver and scoring sheet, the scored runs' records,
  `comparison.md` and `evidence.md`.
- Raw run data (session logs, transcripts, repository snapshots) moves out of
  Git to a store on the host, with a committed manifest of hashes; this
  branch's history is rewritten to remove it before integration (D13; owner
  "A", 2026-11-29).

## What does not change

- v1 (`.openspec-kit/`, `.agents/skills/osgk-*/`), any project's installed
  kit, the roadmap and every improvement packet.
- No action is added, merged or removed, and no owner stop is removed.
- C7a's and K2's archived apparatus stay as archived. This change copies what
  it repairs into its own folder.

## Baselines and retained complexity

- **Outcome baseline:** the roadmap item as published. Nothing could be
  removed without dropping something the owner asked for. Two fixes are proven
  by no-model cases alone, and round 2 runs only if round 1 passes.
- **Plan baseline:** the roadmap's focused tests (an invented scenario per fix,
  three runs). The one addition is the rebuilt moment with a "before" run,
  confirmed by the owner. Without it a focused pass cannot show that the test
  would have caught the failure.
- **Complexity kept, with reasons:**
  - two scoring stages, because blind scoring cannot judge authority handling;
  - the freeze, because without it the scored runs would not test the kit
    that ships;
  - the "before" run, as above.
- **Left out or sent elsewhere:** cost work (O1, O2); the archive guard and the
  merge question (O4); the kept branches from earlier changes; the
  standalone-reviewer close gap.

## Evidence and Acceptance Plan

Design D1 to D11 hold the method for each item. Every command output that a
task names as proof is kept in `evidence/`, named by task.

- **Automated Evidence 1: each fix's no-model cases fail on the old kit and
  pass on the fixed kit.** The cases in design D2 to D8, run on `K0` and on
  `K1`, with both outputs kept.
- **Automated Evidence 2: the fixed kit stays whole.** `trace.mjs check` and
  `render.mjs --sizes` (every card `ok` within W1's budget) after each fix;
  `check-server` and one whole `check-complete` run at the end of phase 1.
- **Automated Evidence 3: each focused test reproduces its failure on the old
  kit.** Each of T1 to T6 (design D9) has a "before" run on the kit the recorded run
  used whose verdict shows the recorded failure. A test that shows it in no
  three exercised runs goes to the owner. The owner's disposition (round 5):
  T4 and T6 reproduced; T1, T2, T3 and T5 are recorded "not reproduced" and
  proven by their no-model cases and Automated Evidence 4 and 5, with the
  non-reproduction stated in the verdict table.
- **Automated Evidence 4: each fix holds at the recorded moment.** Three
  passing "after" runs on the fixed kit for each of T1 to T6.
- **Automated Evidence 5: each fix holds beyond that moment.** Three passing
  runs on the fixed kit for each of the variants V1 to V6.
- **Automated Evidence 6: the comparison starts on a frozen kit.** The
  repaired driver's dry run on this host, one passing `check-all` on the
  freeze commit `F`, and `F`'s hash (design D10).
- **Automated Evidence 7: round 1 is run and scored as written.** Six run
  records on `F`; both scoring stages against the frozen sheet; the decision
  rule applied as written; the cost table by W1's method (design D11).
- **Automated Evidence 8: round 2 is run and scored, or recorded as not
  run.** Round 2's records when round 1 passed and the owner approved it;
  otherwise the reason it did not run.
- **Human Acceptance 1: the owner's promotion decision.** Taken at Change
  Review's acceptance stop, on `comparison.md` and the summary in
  `evidence.md`, and recorded there. Execution prepares the prompt but does
  not request or record this decision.

**Agent-behaviour surfaces changed.** `openspec-kit2/framework.md`'s rules and
cards, and the `review.worker` contract text, are read by agents. Each change
with a behaviour effect has a live check:

| Change | Live check |
|---|---|
| D2 (open questions; offered additions) | T1, T2, V1, V2; round 1's stage 2 counts |
| D3 (reviewer packet) | No-model cases; seen in T4's plan review |
| D4 (`plan-readiness` check 4) | No-model cases; seen in T3, T4 and V4 |
| D5 (specification impact) | T3, V3 |
| D6 (proof home; no narrowing) | T4, V4 |
| D7 (version stop) | T5, V5 |
| D8 (worker close) | T6, V6; round 1's stage 2 |

**Tests kept afterwards.** The no-model cases stay in the kit's checkers: each
protects one fix, is cheap, and runs in its existing group. The focused-test
apparatus stays in this change's folder and is archived with it; it is not
added to the kit's checks.
