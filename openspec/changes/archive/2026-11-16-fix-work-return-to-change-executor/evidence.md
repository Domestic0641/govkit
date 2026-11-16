# Evidence: fix-work-return-to-change-executor

## Task proof

- **1.1** `workPlannerLabel` and `findWorkPlanners` added in `paseo.mjs`; `node --check` passes. Behaviour is proved by E1/E3 (task 2.1).
- **1.2** `defaultGitCommonDir`/`sameRepository` (injectable) added; `findWorkPlanners` filters before counting; `deliverToPlanner` takes `find` and checks the exact worktree only when `cwd` is passed (change route). Proof: E3, E4.
- **1.3** `returnToWorkPlanner` now calls `deliverToPlanner` with `findWorkPlanners(run, workId, cwd, options.gitCommonDir)`; the `planner-not-found` fallback start is untouched. Proof: E3, E4.
- **1.6** `markPlanner`: role-conflict check removed; `--work-id` applies `workPlannerLabel(id)`. Remaining `mark-planner-role-conflict` mentions (test, standard, accepted spec) are handled in 2.1, 3.1 and the archive-time spec sync. Proof: E2.
- **1.4** Real daemon: `session-handoff.mjs mark-planner --work-id fix-wr-label-check` on this executor session returned `marked`/`planner-marked`. `paseo ls --all --json --label osgk-work-planner-fix-wr-label-check=yes` listed this session; a nonexistent id listed `[]`; a combined filter with `osgk-role=executor` and `osgk-change=fix-work-return-to-change-executor` still matched, so existing labels were kept. Paseo accepts the per-id key. Limitation: the test label `osgk-work-planner-fix-wr-label-check=yes` remains on this session, inert (no work uses that id).
- **1.5** `ensureWorkPlanner` runs after placement, admission and model selection, immediately before `launchSession`, for `--work` with `--work-id` and a role other than `planner`. Existing planner kept; otherwise the caller must have `PASEO_AGENT_ID`, be inspectable, live and in the target's repository, and the label must be confirmed by `ls --label`; every failure refuses `work-planner-not-registered` (with `manualHandoff` from `handoffResult`) before any launch. Proof: E1.
- **2.1** `tests/session-handoff.test.mjs`: fake runner sets labels by key (Decision 6); `world()` supplies a `gitCommonDir` stub (workspace/repository = one repository, `elsewhere` = another). New: E1 (three tests: registration per id with order and kept labels; existing planner/`--role planner` label nothing; one test with five refusal cases and one placement no-label case), E3 (real `git init` + `git worktree add`: sibling-worktree return, new-label-only, both styles counted once, other-repository planner ignored and not ambiguous, unreadable repository). Updated: E2 mark-planner test; the dagster-etl command-level work test (stub gains an optional calling agent); `returnOptions` passes `gitCommonDir`; `planner-wrong-worktree` work case now `planner-not-found` (as the design E4 states). `node --test tests/session-handoff.test.mjs`: 143 pass, 0 fail. Mutation check: forcing `sameRepository` to `true` makes E1-refusal, E3 and the fallback test fail; restored.
- **3.1** `harness-workspaces.md` "Work sessions" rewritten per the Documentation Plan: launcher auto-registration (`osgk-work-planner-<id>=yes`, one per id, `--role planner` exempt, existing planner kept, `work-planner-not-registered` incl. a caller outside the target repository), executor inherits the end-turn duty, `mark-planner --work-id` adds the caller as a planner with the same label and no role conflict (wording corrected by 5.1), `return` finds either label style within the same Git repository and the change route keeps the exact worktree; `planner-wrong-worktree` marked change-route-only in the fallback reasons list. `mark-planner-role-conflict` no longer appears in that file. Same-context rewrite: applied to the revised "Work sessions" text in this conversation (reader: an agent running work sessions; purpose: what to run and what is refused). The passage splits one dense paragraph into launch, mark-planner and return paragraphs, in the order a launcher meets them; every permission, refusal code, label name and condition from the design was kept, and no meaning was added or dropped. Roadmap and other documents unchanged.
- **4.1** E5 results are below.
- **5.1** `harness-workspaces.md` "Work sessions": `mark-planner --work-id` now reads as adding the caller as a planner; it removes no other planner, a second planner makes returns `planner-ambiguous`, and the receiving session should launch the work or mark itself first. Wording only. Same-context rewrite applied in this conversation to the one revised sentence group; meaning matches design Documentation Plan, nothing added or dropped.
- **5.2** E1 refusal count corrected in 2.1 (one test, five refusal cases, plus one placement no-label case); 2.1/3.1 "hands the role" wording aligned. Rerun: `node --test tests/session-handoff.test.mjs` 143 pass, 0 fail; `openspec validate fix-work-return-to-change-executor --strict` valid; staged whitespace check clean (below).

## Automated Evidence

| Label | Claim | Command / observation | Result | Limitation |
| --- | --- | --- | --- | --- |
| E1 | A work start registers the launcher per id just before launch, keeps existing planners, exempts `--role planner`, and fails closed with `manualHandoff` | `node --test tests/session-handoff.test.mjs` (tests "E1: …", three) and the command-level "dagster-etl work form" test | pass; the update call precedes `run`; refusal cases issue no `run` and no label | Fake Paseo runner; the real daemon is covered only by 1.4 |
| E2 | `mark-planner --work-id` adds `osgk-work-planner-<id>=yes`, keeps change labels, no role conflict | updated test "mark-planner --work-id adds the per-id planner label…" | pass | Fake runner |
| E3 | A work return reaches a planner in a sibling worktree of the same repository; other-repository planners are ignored; either label style; both counted once | test "E3: …" with real `git init` and `git worktree add` | pass | Fake Paseo; real Git |
| E4 | Existing tests keep passing; only the two named expectations changed (E2 labels; work-route `planner-wrong-worktree` case now `planner-not-found`) | full `tests/session-handoff.test.mjs` | 143 pass, 0 fail; change-route `planner-wrong-worktree` case unchanged | The fake runner now sets labels by key (Decision 6) |
| E5 | Suites, validation, links and whitespace | `node --test tests/session-handoff.test.mjs`; `node scripts/test-rules.mjs --check` (passed); `./osgk-test` (exit 0, 67 + 31 tests pass); `openspec validate fix-work-return-to-change-executor --strict` (valid); `git diff --cached --check <merge-base>` (clean); `./osgk integration-check run` (below) | pass | Timing-only "over budget" warnings for three unrelated medium tests under load; lane 191 s vs 120 s budget printed as a warning, exit 0 |

Real-daemon label check: task 1.4 above. Mutation check: task 2.1 above.

## Pre-integration check

Round 2 (staged correction 5.1/5.2; the first-round record was for tree a51fe3f6):

```
pre-integration check: pass
tree: c6757e20bbb0d8142b489b928572a3a6ec00016e
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 628603ms
mode=full base=8b457c733bfbe43c220acaff4bced783c46905a6
```

The tree is the staged correction before this record was added. Timing-only over-budget warnings appeared under load; exit 0.

## Completion: practice archive

- **Origin item:** standalone change; no roadmap Status edit (no-op).
- **A:** 13f3709e8d5abe9a60aa778598311b3f5e53748c. **T:** 8b457c733bfbe43c220acaff4bced783c46905a6 (origin/main, freshly fetched; equals the change's merge base).
- **Rehearsal:** `openspec-archive-rehearsal.mjs --run-integration-check` status `passed`; whitespace checks clean; `specCombination` passed for `openspec/specs/governed-work/spec.md` (digest 0d52921e40ed47035d40d1692b069fb216fccf5055ff532a3fcc0b1cecda8503). Saved JSON: `/tmp/osgk-fwr/rehearsal.json`.
- **integrationCheck:** pass; checked tree `c481afbe0b4d3973ec5a584557045e86d715caba`; target `8b457c733bfbe43c220acaff4bced783c46905a6`; declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`; `node scripts/pre-integration-check.mjs` exit 0 in 250579 ms.
- **Review:** Round 2 found nothing; owner acceptance and completion approval recorded 2026-11-16. No review blockers; no waivers.

## Completion: archive result

- Real archive: `openspec-native.mjs archive --json --yes` archived as `2026-11-16-fix-work-return-to-change-executor`; accepted-spec sync updated `openspec/specs/governed-work/spec.md` (3 modified, 0 added/removed/renamed), no warnings.
- `--compare-synced` against the saved rehearsal JSON: `passed`; `openspec validate --specs --strict`: 29 passed, 0 failed.
- Active change path absent; present only at the archive path.
- Link rewrite: `proposal.md` line 35 packet link now `../../../../improvements/bugs/kit-work-return-across-worktrees/improvement.md` (resolves). No other repository-relative links.
- Roadmap: standalone change, no Status edit, no reconciliation input. Packet `kit-work-return-across-worktrees` stays active (partly used, as planned).
- Pre-integration check: pass on tree c481afbe0b4d3973ec5a584557045e86d715caba (rehearsal); integration re-run recorded by the integrate command.
- Paseo workspace and worktree retained.

## Pre-integration check (integrated tree)

```
pre-integration check: pass
X (rehearsal tree): c481afbe0b4d3973ec5a584557045e86d715caba
I (integrated tree): a64da4d41275839e745a6820318386ea2e56f564  (T is an ancestor of C)
T: 8b457c733bfbe43c220acaff4bced783c46905a6
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]  exit 0, 573894 ms
```

Run on a throwaway two-parent commit; the declaration is identical on T and the change. Not reused (I differs from X by the archive, spec sync and link rewrite). Timing-only over-budget warning for the lane under load. The completion checkpoint adds only this record to the checked tree.
