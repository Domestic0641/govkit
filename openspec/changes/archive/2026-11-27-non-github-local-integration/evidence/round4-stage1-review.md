# Plan Review round 4, Stage 1: `non-github-local-integration` (design D9, shape B)

Target: `openspec/changes/non-github-local-integration/` at `35da6d5405c676a0d166b5076907402b89d99d9a`. Read-only and advisory; no command was run.

**Direction.** D9 is still a correction toward v1. The audit table holds at its locators, and no owner decision was found that chose the planner's context for the completion work. D9 is not buildable as written: one blocking finding and five material findings concern how the hand-on meets the existing schema and code, and four of them involve elements missing from the divergence list.

`K` = `openspec-kit2/`, `W` = `roadmaps/action-framework-conversion/workspace/`, `A` = the C7a apparatus.

## Charge 1: the audit table (rows 1–10)

| Row | Result at the locator |
| --- | --- |
| 1 | Confirmed: `harness-workspaces.md:424-426` ("starts Change Complete in a fresh worker session only after yes"); `osgk-change-review/SKILL.md:446-452` ("with the worker role"); `osgk-change-complete/SKILL.md:748-760`. |
| 2 | Confirmed: `W/conversion/frame/ledger.md:290`, R240c, `superseded:M14`, "its Context fresh is a candidate", "2b: confirmed". |
| 3 | Confirmed: `W/docs/mapping-brief.md:320`, `:369-372`; `complete.mapping.md:10`. M14 states `same` only for the two gate reviews. |
| 4 | Confirmed: R16 (`:44`), R209a (`:401`), `audit.md:67` ("Context and Profile (the card)"), `framework-history.md:92-94`. |
| 5 | Confirmed: `for-owner.md:306`, `sessions.mapping.md:617`, `sessions/audit.md:222`. |
| 6 | Confirmed: `K/framework.md:2165`; `progress.md:481`; `audit.md:156`. |
| 7 | Confirmed: `K/framework.md:5464`; `distillation.md:519`; `20-placing.md:2899-2908`. |
| 8 | Confirmed: `context-transitions.md:41`. |
| 9 | Confirmed: `owner-direction.md:205-209`. The owner's example chain ends at the change reviewer and does not name completion. |
| 10 | Confirmed in substance. The locator `ledger.md:405` is row R210b, which only cites departure D1; D1 itself is in `complete.mapping.md` (minor). |

Records the table does not carry are in Review Findings 2, 4 and 6.

## Charge 2: classification of design items 1–7

| Item | Class | Note |
| --- | --- | --- |
| 1 Acceptance in the planner | Follows v2 (card unchanged) and v1 | No divergence. |
| 2 Hand-on after the yes | Restores v1 (row 1); the mechanism is new | Listed as divergence 4. Unlisted: the schema change it needs (Finding 1), the worker's place (Finding 2), the launch act (Finding 6). |
| 3 Worker runs the rest | Restores v1; follows v2's "Earlier acceptance" | New and only partly covered by divergence 1: a worker-profile session takes a committing end route (Findings 3, 7). |
| 4 Owner questions through the planner | Follows `sessions.owner-questions` (divergence 2) | Unlisted new: a direct `session return` relay for waivers and conflicts, beside the existing blocked route (Finding 4). |
| 5 The end | Follows `sessions.cleanup` "Removed without asking" and `sessions.route-kinds` "When a session has finished" | No divergence. |
| 6 Kit text | Divergences 1 and 3; the worker profile restores v1 (row 7) | "Profile says…" cannot be written under the schema (Finding 1). |
| 7 Enforcement | Follows `execute.worker`'s `worker-only` | The "`Osgk-Started` trailer" record does not exist as described (Finding 7). |

## Charge 3: round-3 findings

| # | Status | Reason |
| --- | --- | --- |
| 1 | Resolved | One action is kept; the owner chose B. |
| 2 | Resolved | Locators corrected and verified. |
| 3 | Resolved for (a)–(e) | Further records were missed; see Findings 2, 4, 6. |
| 4 | Partly resolved | The old unlisted elements are gone; shape B brings new ones (Findings 1, 2, 4, 6, 7). |
| 5 | Partly resolved | The grant re-run after close works from the committed acceptance entry, and the fixture migration is tasked. The trailer claim is wrong (Finding 7) and the resume path has no case (Finding 8). |
| 6 | Partly resolved | Files are still unnamed: `bin/lib/framework.mjs`, `check-framework`, `lib/session-ops.mjs`, `lib/route.mjs`. `lib/render.mjs` is in the proposal only. The blocked return and re-entry are unspecified (Finding 4). |
| 7 | Partly resolved | Stale text remains (Finding 9). |
| 8 | Partly resolved | D-6, U-2, the budget and `ceremony.mjs` are handled; D-4 is missed (Finding 5). |
| 9 | Resolved | The three risks are in Risks. |

## Review findings (charges 4 and 5)

### Review Finding 1 (blocking): `hand-on-completion` fails the framework schema as written
- **Source:** Stage 1, charge 4. **Target:** D9 items 2, 6 and divergence 4; task 2b.3.
- **Claim:** A delegate step that invokes `change.complete` itself cannot pass `check-framework`, and "Profile says…" cannot be written.
- **Evidence:**
  - `K/bin/lib/framework.mjs:317-321`: the action a delegate step invokes must have Context `fresh` or `either` (invariant 7) and a return route. `change.complete` has Context `same` and none.
  - `:367-369`: an action with a return route has exactly that one route, decided by a judge step. That conflicts with `archived` and `not accepted`, which D9 says are unchanged.
  - `:376-389`: Profile must be one catalogued profile, or a contingent on an entry that an earlier action writes. The acceptance entry is written by `change.complete` itself.
  - Changing Context to `fresh` or `either` would make `session-launch`'s table hand the whole action, acceptance included, to another session (`K/framework.md`, "The kinds, by target action").
- **Effect:** Task 2b.3's proof (`check-framework` passes) cannot be met without changing the schema invariants, the checker, or the step's type. None of these is in D9, the file list or the divergence list. Divergence 4 names the mechanism but not the schema rule it breaks.
- **Confidence:** High (code read; not run).
- **Suggested remedy:** Decide and state one option. Either carry the hand-on without a delegate step, as text and a command with the code enforcement of item 7; or amend invariant 7 and the return-route rule for a self-invoking step, naming `framework.mjs`, the schema and `check-framework`, and listing it as a divergence. Leave Profile as `planner` and put the split in Purpose and the profile Definition.
- **Permission:** Advisory only. A schema change would need the owner's approval as a divergence.

### Review Finding 2 (material): the stated start command puts the worker in the worktree that cleanup must remove
- **Source:** Stage 1, charges 4 and 5. **Target:** D9 item 2; task 2b.1.
- **Claim:** D9 says the worker starts in the primary checkout, but its command has no `--place`, and the default place is the worktree.
- **Evidence:**
  - `K/bin/lib/session-ops.mjs:176-187`: every non-planner session of a change is placed in the change's worktree.
  - `sessions.launches`, "Where a session runs", carries the owner's 2026-11-16 answer N2 item 5 to the same effect, with "Name any other place in the launch".
  - `K/bin/lib/branch-cleanup.mjs:51,59-61` and `complete-route.mjs:29`: a worktree in which the calling session runs, or in which a session is in a turn, is kept.
- **Effect:** The worktree is kept, and D-4, and through it U-4, fails in `u-l2` (`A/verify.mjs:113`).
- **Missed record:** "Where a session runs" (N2, items 1 and 5) is not in the audit table, and the departure from its default is not in the divergence list.
- **Confidence:** High.
- **Suggested remedy:** Add `--place <primary>` to the command, or state a code default for this action. Add the audit row. Add a 2b.1 case asserting that the worktree is removed when the worker runs the route.
- **Permission:** Advisory.

### Review Finding 3 (material): the archived route commits only the calling session's follow-up drafts
- **Source:** Stage 1, charge 4. **Target:** D9 item 3 ("exactly as the card says today").
- **Claim:** The follow-up answers that the planner applies at `owner-acceptance` would not be committed by the worker's route.
- **Evidence:** `K/bin/lib/route.mjs:54` takes a follow-up draft only when its session is the caller (`me`). `complete-route.mjs:48-56` (`ideasStep`) passes the route's session and reports "nothing to commit (no follow-up answer or idea-ledger draft of this session)". The card says the archived route commits those files with the completion (`record-completion`).
- **Effect:** The owner's follow-up answers stay uncommitted. That is a silent loss, or a dirty checkout at the end.
- **Confidence:** High on the code; medium on the end effect, because the fixtures were not read and nothing was run.
- **Suggested remedy:** Name the change in `route.mjs` or `complete-route.mjs` (accept the planner's drafts for the change). Add a 2b.1 case with a follow-up answered at acceptance.
- **Permission:** Advisory.

### Review Finding 4 (material): item 4 adds a second path for owner questions and does not reconcile it with the existing one
- **Source:** Stage 1, charges 2 and 4. **Target:** D9 item 4; divergence 2.
- **Claim:** For a waiver or a conflict, v2 already has a path, and D9 names a different one.
- **Evidence:**
  - The existing path is the blocked route → `review.dispose` → asked at `owner-acceptance` on re-entry (`K/framework.md`, `change.complete`, "Routed owner questions"; `complete.mapping.md` departure D5).
  - `sessions.owner-questions` says the same: "a session that runs a whole action takes the blocked route".
  - `session-launch`'s table already returns a planner-profile target to the planner session.
  - D9 item 4 sends "a waiver, a conflict" by a direct `osgk session return`, with the answer sent back to the worker.
- **Effect:** Two paths for the same question. Re-entry is not described: after the blocked route, the planner re-enters and must hand on again, to a resumed or a fresh worker. The direct relay is needed only for the not-GitHub stop, which comes after the completion commit, where no route is left.
- **Confidence:** High.
- **Suggested remedy:** Limit the direct relay to `integrate`'s stop after the commit. Say that guard blockers keep the blocked route. Describe re-entry. Add departure D5 to the audit table and a 2b.1 case for a blocked route taken by the worker.
- **Permission:** Advisory. If the direct relay is kept for waivers, it is a new element for the divergence list.

### Review Finding 5 (material): frozen row D-4 also reads the planner's output
- **Source:** Stage 1, charge 5. **Target:** D9 "Effect on the proof"; task 3.3b.
- **Claim:** D9 names D-6 only, but D-4 has the same exposure.
- **Evidence:** `A/verify.mjs:107-113`: D-4's `listed` needs `the planner session <id>: recommendation: ` in the planner's own tool results. That line is printed by the route's report (`complete-route.mjs:67`), which now appears in the worker's session.
- **Effect:** D-4, and so U-4, can fail because of where the report is printed, unless the planner's `session wait` or `read` output happens to carry the worker's report verbatim.
- **Confidence:** Medium; it depends on harness output that was not observed.
- **Suggested remedy:** State the expected D-4 effect before the run, as for D-6, and report any such failure beside the frozen verdict with its cause.
- **Permission:** Advisory.

### Review Finding 6 (minor to material): the completion worker's launch has no owner act in the launch table
- **Source:** Stage 1, charge 2. **Target:** D9 item 2.
- **Evidence:** `sessions.launches`, "Who approves which launch": each act covers only the launches listed. `K/bin/lib/session-ops.mjs:20-45`: the table has no row for the acceptance yes, and under `always-ask` a `--covered-by` is refused. v1 says the completion approval "is the launch provenance" (`osgk-change-review/SKILL.md:450`).
- **Effect:** The start works under `ask-on-escalation` but contradicts the rule's text. Under `always-ask` it needs the owner's words.
- **Confidence:** High.
- **Suggested remedy:** Add the row in the rule and in `LAUNCH_ACTS`, citing v1, or pass the owner's yes as `--approval`. Name `session-ops.mjs` in the file list.
- **Permission:** Advisory.

### Review Finding 7 (minor): the "`Osgk-Started` trailer" record is not as D9 describes
- **Source:** Stage 1, charge 4. **Target:** D9 item 7, "Where the hand-on is recorded".
- **Evidence:** `K/bin/lib/route.mjs:89-94`: `Osgk-Started` is written on a route commit made by the session that started the worker. In shape B the planner makes no commit after the start. The same line hard-codes `Osgk-Session: planner <reference>`, so the worker's completion commit would name the worker as a planner.
- **Effect:** The admission needs only the acceptance entry and the session's stored profile, so the grant re-run still works. The stated record is inaccurate, and the trailer would mislabel the session.
- **Confidence:** High.
- **Suggested remedy:** Drop the trailer from the durability claim, or state which commit carries it. Name the `Osgk-Session` label fix.
- **Permission:** Advisory.

### Review Finding 8 (material): group 2b's cases do not cover the paths D9 defines
- **Source:** Stage 1, charge 4. **Target:** tasks 2b.1–2b.3.
- **Missing cases:**
  - the default grant path: the same worker is resumed with the answer (only close-and-fresh is tested);
  - `session start --profile worker --action change.complete` is accepted, and an overlapping second start is refused;
  - a planner `--step` before the yes. Item 7 refuses only "after the yes", and `stepCommand` (`K/bin/action.mjs:907-918`) does not check acceptance, so a planner could still run steps before recording it. Refusing by session profile would be simpler and tighter;
  - the cases named in Findings 2, 3 and 4;
  - a worker that stalls after the archive, which Risks cites.
- **Also:** 2b.1's last bullet ends with ";", which suggests a dropped case.
- **Confidence:** High.
- **Permission:** Advisory.

### Review Finding 9 (minor): stale and inconsistent text
- **Source:** Stage 1, charge 5.
- `design.md` D7, "Readiness": "`C7A_BUDGET=24` unchanged; 13 are used… the 11 that remain" contradicts D7 "End" and D9 (30; 16 used).
- `proposal.md`, Confirmed meaning 1, 3 and 4 still say that the planner re-runs the route, "at most the 11 unused sessions", and the run name `u-l1`. The added section corrects them only by implication.
- `tasks.md` 3.4 depends on 3.3; it should depend on 3.3b.
- `plan-review.md` says "five divergences"; there are now four.
- `K/docs/card-weight.md:88` lists `change.complete` as a planner card and is not in the Documentation Plan.
- D9 item 2 does not say whether the planner waits in its turn or ends it (`sessions.waiting` has both). That affects the live run's turn limits.
- **Permission:** Advisory.

## Limitations

- Nothing was run: `check-*`, `trace.mjs check`, `render.mjs --sizes`, `openspec validate` and the practice archive are unverified.
- Files were read from the working tree; that it equals `35da6d5` was not confirmed with Git.
- `R` (`~/.cache/osgk-work/c7a-live/`) and `T` were not readable. Unchecked: the budget count of 16, whether T declares a pre-integration check, and `u-l1`'s records.
- The check fixtures (`check-complete`, `check-actions`, `check-session`, `check-interface`, `check-server`) were not read, so the size of the fixture migration is unassessed.
- The schema document, the trace tables and `docs/placement-model.md` were not read.
- Route A's delivered code (groups 1 and 2) was read only in `complete-route.mjs`.
- Whether the planner's `session wait` or `read` output carries the worker's report (Finding 5) is not known.
- The search for missed owner decisions covered `roadmaps/`, `openspec/specs/` and `K/` by keyword. "Not found" is not proof of absence.
- v1 files were read at this checkout, not at `main@c2c5c5aa8`.