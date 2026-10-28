# Plan Review

## Round 1 (automatic, from Change Initiate)

**Preflight.**
- **Entry:** `automatic`, first complete plan from Change Initiate.
- **Placement:** branch `change/restore-execute-task-progress-reporting`, base `e6a6fea9`, reviewed checkpoint `331e63ef`, clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref main` returned `passed` with no paths, and both whitespace checks returned 0.
- **Coverage:** `new`. **Rigor:** Focused, because this is a skill edit that changes behaviour and includes a paid live check. **Round:** 1 of the current count.
- **`skip_specs: true`:** consistent. The `change-execution` requirements at `spec.md:1201` and `:1232` already require the behaviour, and no delta files exist.

**Stage 1 (isolated).** `paseo-session: contained (pi-reviewer)`, session `7663351c`.
- **Model:** requested and observed `claude-bridge/claude-opus-5-5` medium, from the `plan-reviewer` role.
- **Post-check:** completed. Limitation: the post-check cannot detect pushes or writes outside the worktree.
- **Result:** usable, not flagged. Three findings and a Limitations section.

**Stage 2.**

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1: the live-check setup does not drop this change's plan or forbid outcome phrases, so the test is not hidden (`docs/testing.md` § Live agent-behaviour checks). | Accepted, blocking. | design § Evidence design Setup: add `--drop openspec/changes/restore-execute-task-progress-reporting` and `--forbid` phrases that do not appear in the edited skill; task 3.1 checks that the drop worked. |
| F2: no committed after-fix SHA exists when task 3.3 needs one. | Accepted, blocking. | New task 1.3 creates the run's `execute:` working commit C, containing only the skill edit, and records its SHA. The after-fix setup uses C. Later evidence goes into a successor commit on C; C is not amended, because the evidence relies on it. |
| F3: the counts rule and the example appear in both D1 and step 6. | Accepted, nonblocking. | D2 also trims step 6's counts paragraph to the parts only it covers. |

The reviewer also asked whether the fixture's `README.md` meant the kit's root README. It did not. Task 1.3 of the fixture now targets `docs/greet.md`, which removes the ambiguity.

**Correction class:** `bounded`. None of the corrections changes the outcome, the edited file, the spec impact, the pass bar or the effect envelope. Protected meaning is unchanged. **Route:** Change Update in this session, then Plan Review round 2. **Expected coverage:** `bounded`.

## Round 2 (automatic, Change Update return)

**Preflight.**
- **Placement:** reviewed checkpoint `279556cc` (successor of `331e63ef`), clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Practice archive:** `passed`, with no paths and whitespace checks 0/0.
- **Coverage:** `bounded`, so Stage 1 ran context-integrated in the presiding session. **Rigor:** Focused. **Round:** 2 of the current count.

**Stage 1 (context-integrated).** I read the `331e63ef..279556cc` diff against the round 1 dispositions:
- **F1:** setup now passes `--drop` and `--forbid`. The helper checks forbidden phrases only in fixture and untracked files (`scripts/live-check-setup.mjs:168-173`), so phrases already present elsewhere in the base tree cannot cause a false setup failure. Tasks 3.2 and 3.3 check that the drop worked.
- **F2:** task 1.3 creates candidate commit C, and C is not amended. The ticks for tasks 1.1–1.2 and their evidence stay outside C and go into the successor commit, which agrees with 1.3's check that C changes only the skill file.
- **F3:** D2 now trims step 6's counts paragraph. The counts rule and the example appear only in D1, and pause and control-return lines link to D1.
- No new defect. `skip_specs: true` still holds: the corrections add no behaviour change.

**Stage 2.** No findings to disposition.

**Acceptance preview:**
- **Automated Evidence 1:** strict validation, `./osgk-test`, the anchor check, `git diff --check` and the diff-stat check. Planned, not yet run.
- **Manual Check 1:** B runs (2) and A runs (3) on Sonnet 5.5 medium. Pass bar: all three A runs pass. A B result that does not separate the before and after behaviour is recorded for Change Review.
- **Human Acceptance 1:** pending, with the owner at Change Review.

**Result:** stable. Execution authority is the owner's plan confirmation "Approve" (2026-10-28, source session `01a17fa6`). That confirmation covers execution once Plan Review finds the plan stable.

## Round 1 (new count: Change Review round 1 F1; owner decision "Approve", 2026-10-28)

**Entry:** Change Review round 1 F1 (`findings.md`). The A runs scored 0/3 because the executor read `## Report every task` and still did all its tasks as one chain of tool calls, writing no text until the end. The owner approved the correction and up to 6 more Sonnet sessions with "Approve".

**Stage 2.**
- **Correction:** design D4 replaces D1's two bullets. Each line is now tied to a tool call: the start line is written in the same response as the task's first tool call, before that call; the completion line is written in the response straight after the tick, before any tool call for the next task.
- **Rerun:** a new candidate commit C2, with A rerun only. The B evidence is reused, because the base skill at `e6a6fea9` is unchanged and those runs already showed the fixture detects the gap. F3: tighten the tick detection in `score.py`.
- **Envelope:** at most 6 more paid sessions (15 in total).

**Protected-meaning check:** the outcome, the file and `skip_specs` are unchanged; only the effect envelope grows, and the owner approved that. The minimum-sufficiency comparison still holds. The smallest complete option is still one skill file plus a live check. The only alternative added is the packet or frame reminder, which stays rejected.

**Route:** Change Update in this session, then Plan Review round 2 (`bounded`).

## Round 2 (automatic, Change Update return; count started by Change Review round 1 F1)

**Preflight.**
- **Placement:** reviewed checkpoint `d9f756ba`, clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Practice archive:** `passed`.
- **Coverage:** `bounded`, so Stage 1 ran context-integrated. **Rigor:** Focused.

**Stage 1.** I checked D4 against round 1:
- Both bullets are replaced with tool-call-anchored wording, the anti-chain sentence is added, and the rest of the section is unchanged.
- Tasks 4.1–4.6 cover the edit, C2, Automated Evidence 1, the scorer fix, the A rerun and cleanup.
- The envelope adds 6 sessions, as the owner approved, and reusing the B evidence is justified because the base skill is unchanged.
- `skip_specs` still holds.

No new defect.

**Stage 2.** Stable.
- **Acceptance preview:** Automated Evidence 1 rerun on C2; Manual Check 1 A rerun against the same pass bar; Human Acceptance 1 pending.
- **Execution authority:** the owner's "Approve" (2026-10-28) for this correction.
- **Return route:** the delivery returns to this planner for Change Review round 2.

## Round 1 (new count: Change Review round 2 R2-F1; owner decision "Approve 2. Also u shoukd try a fresh session that simply says execute and the change name", 2026-10-28)

**Entry:** Change Review round 2 R2-F1 (`findings.md`). The owner chose option 2, a reporting line in the Execute launch packet, together with 2 more sessions (17 in total). The owner also asked for a diagnostic: a fresh session whose whole prompt is "execute" and the change name.

**Stage 2.**
- **Correction:** design D5. `composeLifecyclePacket` adds one fixed reporting line after the routing line, for `osgk-change-execute` only.
- **Diagnostic:** design D6 adds one plain-prompt run.
- **Rerun:** A3 runs on candidate commit C3.
- **Spec consequence:** the accepted `governed-work` requirement "A launch packet only routes the session" says the packet "SHALL NOT restate … procedure". D5 contradicts that, so this correction adds a MODIFIED delta for the requirement and removes `skip_specs`. This follows directly from the owner's chosen route, and it is disclosed to the owner in the handoff report.
- **Protected meaning:** the outcome is unchanged. The scope grows to `paseo.mjs`, its test and one spec delta, and the envelope grows to 17 sessions. The owner approved the route and the budget.
- **Minimum sufficiency:** the smallest mechanism outside the skill text is one fixed packet line. A Pi hook stays rejected as a larger new mechanism.

**Route:** Change Update in this session, then Plan Review round 2.

## Round 2 (automatic, Change Update return; count started by Change Review round 2 R2-F1)

**Preflight.**
- **Placement:** checkpoint `ed5768f4`, clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed with the `governed-work` MODIFIED delta.
- **Practice archive:** `passed`. An earlier attempt flagged the requirement as too long; it was shortened before the checkpoint.
- **Coverage:** `bounded`, so Stage 1 ran context-integrated.

**Stage 1.**
- D5 adds fixed text for Execute only, and the delta permits exactly that line.
- D6 matches the owner's request and has no pass bar.
- Tasks 5.1–5.5 cover the code, test, C3, evidence, runs and cleanup.
- The envelope is 17 sessions, as the owner approved.
- `skip_specs` is removed, consistent with the delta.

No defect.

**Stage 2.** Stable.
- **Acceptance preview:** Automated Evidence 1 with the session-handoff test; Manual Check 1 A3 against the same pass bar; D6 is informational; Human Acceptance 1 pending.
- **Execution authority:** the owner's "Approve 2".

## Round 1 (new count: Change Review round 3 R3-F1; owner decision "1", 2026-10-28)

**Entry:** Change Review round 3 R3-F1 (`findings.md`); the owner chose option 1.

**Stage 2 (context-integrated, bounded).**
- **Correction:** design D7 withdraws D5 and its `governed-work` delta and restores `skip_specs`. D4's skill wording stays.
- **Acceptance:** the owner accepts that the Manual Check 1 pass bar is not met; the limitation is recorded.
- **Tasks:** 6.1–6.3 revert the code, rerun Automated Evidence 1 with no paid sessions, and record the limitation.
- **Checks:** strict validation and the practice archive passed at `cce8b1bc`; `isPlanningComplete: true`.

No defect. Stable.
- **Execution authority:** the owner's "1".
- **Return route:** the delivery returns to this planner for Change Review.
