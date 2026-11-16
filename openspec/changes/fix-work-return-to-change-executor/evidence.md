# Evidence: fix-work-return-to-change-executor

## Task proof

- **1.1** `workPlannerLabel` and `findWorkPlanners` added in `paseo.mjs`; `node --check` passes. Behaviour is proved by E1/E3 (task 2.1).
- **1.2** `defaultGitCommonDir`/`sameRepository` (injectable) added; `findWorkPlanners` filters before counting; `deliverToPlanner` takes `find` and checks the exact worktree only when `cwd` is passed (change route). Proof: E3, E4.
- **1.3** `returnToWorkPlanner` now calls `deliverToPlanner` with `findWorkPlanners(run, workId, cwd, options.gitCommonDir)`; the `planner-not-found` fallback start is untouched. Proof: E3, E4.
- **1.6** `markPlanner`: role-conflict check removed; `--work-id` applies `workPlannerLabel(id)`. Remaining `mark-planner-role-conflict` mentions (test, standard, accepted spec) are handled in 2.1, 3.1 and the archive-time spec sync. Proof: E2.
- **1.4** Real daemon: `session-handoff.mjs mark-planner --work-id fix-wr-label-check` on this executor session returned `marked`/`planner-marked`. `paseo ls --all --json --label osgk-work-planner-fix-wr-label-check=yes` listed this session; a nonexistent id listed `[]`; a combined filter with `osgk-role=executor` and `osgk-change=fix-work-return-to-change-executor` still matched, so existing labels were kept. Paseo accepts the per-id key. Limitation: the test label `osgk-work-planner-fix-wr-label-check=yes` remains on this session, inert (no work uses that id).
- **1.5** `ensureWorkPlanner` runs after placement, admission and model selection, immediately before `launchSession`, for `--work` with `--work-id` and a role other than `planner`. Existing planner kept; otherwise the caller must have `PASEO_AGENT_ID`, be inspectable, live and in the target's repository, and the label must be confirmed by `ls --label`; every failure refuses `work-planner-not-registered` (with `manualHandoff` from `handoffResult`) before any launch. Proof: E1.
- **2.1** `tests/session-handoff.test.mjs`: fake runner sets labels by key (Decision 6); `world()` supplies a `gitCommonDir` stub (workspace/repository = one repository, `elsewhere` = another). New: E1 (three tests: registration per id with order and kept labels; existing planner/`--role planner` label nothing; seven refusal/no-label cases), E3 (real `git init` + `git worktree add`: sibling-worktree return, new-label-only, both styles counted once, other-repository planner ignored and not ambiguous, unreadable repository). Updated: E2 mark-planner test; the dagster-etl command-level work test (stub gains an optional calling agent); `returnOptions` passes `gitCommonDir`; `planner-wrong-worktree` work case now `planner-not-found` (as the design E4 states). `node --test tests/session-handoff.test.mjs`: 143 pass, 0 fail. Mutation check: forcing `sameRepository` to `true` makes E1-refusal, E3 and the fallback test fail; restored.
- **3.1** `harness-workspaces.md` "Work sessions" rewritten per the Documentation Plan: launcher auto-registration (`osgk-work-planner-<id>=yes`, one per id, `--role planner` exempt, existing planner kept, `work-planner-not-registered` incl. a caller outside the target repository), executor inherits the end-turn duty, `mark-planner --work-id` hands the role with the same label and no role conflict, `return` finds either label style within the same Git repository and the change route keeps the exact worktree; `planner-wrong-worktree` marked change-route-only in the fallback reasons list. `mark-planner-role-conflict` no longer appears in that file. Same-context rewrite: applied to the revised "Work sessions" text in this conversation (reader: an agent running work sessions; purpose: what to run and what is refused). The passage splits one dense paragraph into launch, mark-planner and return paragraphs, in the order a launcher meets them; every permission, refusal code, label name and condition from the design was kept, and no meaning was added or dropped. Roadmap and other documents unchanged.
- **4.1** E5 results are below.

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

```
pre-integration check: pass
tree: a51fe3f6bcee97a41a59bcdb5c041511ba3ccdb8
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 199372ms
mode=full base=8b457c733bfbe43c220acaff4bced783c46905a6
```

The recorded tree is the staged delivery before this record was added.

## Limitations

- Labels `osgk-work-planner-<id>=yes` accumulate on a launcher and are never removed (design Risks). The 1.4 test label `osgk-work-planner-fix-wr-label-check=yes` remains on the Execute session.
- The accepted `governed-work` spec still mentions `mark-planner-role-conflict`; the change's spec delta replaces that requirement at archive.
- Independent review and Human Acceptance are pending.
