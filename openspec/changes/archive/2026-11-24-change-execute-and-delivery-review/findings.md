# Findings: change-execute-and-delivery-review

## Change Review round 1 (first complete delivery)

### Preflight

- **Entry:** automatic, from Change Execute (executor `d66b3eee`) through `session-handoff.mjs start --entry osgk-change-review`, returned to this planner session (`c7081bec`). Delivery is at `ff761caaf`, clean, on `change/change-execute-and-delivery-review`.
- **Progress:** OpenSpec reports 48 of 48 tasks done, state `all_done`.
- **Baseline:** `f14716577`, the first stable plan; execution started after it.
- **Count:** there was no earlier `findings.md`, so this is round 1 of 3.
- **Coverage:** `new`, so Stage 1 is isolated.
- **Stage 1 reviewer:** session `a693ba36`, `pi-reviewer`, `claude-bridge/claude-opus-5-5` `medium`. The change's overlay puts the change reviewer in the planner role (`model-roles.yaml`). The post-check reported `completed`.
- **Focus supplied:** proof against the proposal within the approved limits; the B-D rescore and C-D; the 11.7 fixes and round 9's readiness check; D14's coherence; overbuild and the effect envelope.

### Stage 1 result

The reviewer made 12 Review Findings and ran no commands. It read the raw records of `b-l6` and `c-l2`. It found no unapproved feature, and every changed file is under `openspec-kit2/` or the change folder.

### Stage 2 checks (planner)

The following were confirmed against the raw records:
- RF1: `b-l6/after/commits.json` holds the `delivery passed` commit, yet `verify.json` S4 reads "no delivery passed commit".
- RF4: `b-l6/messages.jsonl` holds one `not-delivered`.
- RF6: `framework.md` still says `rule` refuses an id that names no rule or topic.

### Dispositions

All 12 are accepted. None changes the confirmed meaning. Each correction realises D12, D14, or the owner's round-10 approval, or corrects the proof record.

| Finding | Class | Disposition |
|---|---|---|
| RF1 S4 is misfiled with the stand-in | proof-record defect | Fix S4 to read the stop commit from the recorded commits. Rescore `b-l6` from its records, disclosed. Correct the summary, 11.2, 11.3 and 12.1, and the planner's round 9 note. The stand-in then carries only B-S and B-F. |
| RF2 the B-D range fix matches the step heading | verifier defect | Score each done item's citation inside the `outcome-evidenced` Result, accepting "Done N", "item(s) N", lists and ranges. A step heading alone is not enough. Rescore `b-l6`, disclosed. |
| RF3 C-D is the same verifier defect | verifier defect | Same correction. Rescore `c-l2` from its records, disclosed, with no new session. Report both scores. |
| RF4 `b-l6` departed from D12's restart | disclosure; kit question | Disclose in 11.2 and the summary. The planner waited and restarted without the owner's message, and the restart was covered by the first `plan passed`. B-R stands. The question "may one `plan passed` covering admit more than one executor start?" is a follow-up for C6, owner of the recovery route. |
| RF5 the stand-in is thin and unstable | proof defect | Rerun the stand-in, with no live sessions, keeping row-level `verify.json` and the K commit in R. Diagnose `label-elsewhere` far enough to rule K in or out. A K defect is fixed and checked. A harness defect is recorded as a limitation on B-S and B-F. |
| RF6 F's text for `rule` contradicts 11.7(c) | implementation (F) | Amend F's definition of `rule` and its trace row. Correct 11.7's claim that F is unchanged. |
| RF7 11.7(a), (d) bounds and cases | implementation | Narrow (d) to planner-profile sessions, as the task says. Fix the comment at `record.mjs:14-17`. Add positive cases for `review.delivery` and `execute.worker` taking the name from a change label, including a planner after `tasks done`. |
| RF8 the pair heuristic | implementation (D14 realisation) | Use one explicit line, `Executor pair: <provider/model> <level>`, in F and the template, and parse only that line. Correct the worker `--pair-source plan` refusal text. Add a case for each, including a worker-only model line that must not move the executor. |
| RF9 D14 consistency | implementation (D14 realisation) | Amend F:690 to name the section as the exception. Readiness accepts `##` or `###` as the other readers do. The template and check (j) separate the owner's quoted words from the planner's realisation. |
| RF10 rehearsal A8 and budget regressions | apparatus | Re-baseline A8 for the removed `Level:` and the budget row for 34. Rehearsal reports 0 problems. |
| RF11 check-execute near 60 s | limitation | Recorded as a limitation in evidence. |
| RF12 envelope deviations | disclosure | Disclose the hand-run `paseo workspace archive` calls and the driver's workspace registration as accepted deviations within T. Move the 11.5 example's source records into R. |

### Route

These are implementation and proof-record corrections under the plan's confirmed execution authority. They go to a new Change Execute run, and its delivery returns here for round 2, which is bounded.

## Change Review round 2 (bounded, context-integrated)

### Preflight

- **Entry:** automatic, the corrected delivery returned from Change Execute (executor `e6a0c831`) at `1277d6c88` (with `33f90d921`), clean.
- **Count:** round 2 of 3. Coverage is `bounded`, because it returns from round 1's corrections, so Stage 1 ran in this session.
- **Scope:** the 19 changed files of `c56244eb6..1277d6c88`, all under `openspec-kit2/` or the change folder, and the proof that depends on them.

### Stage 1 (planner, in context)

- **Diff read:** `verify.mjs`, covering S4 from the recorded commits, `outcomeResult` plus `citedItems`, and A8's relay reply. Also `execute.mjs`'s `directionPair` (only the explicit `Executor pair:` line), the run-block wording, and the evidence section "Change Review round 1 corrections".
- **Each RF1–RF12 disposition is realised as written.** RF5 went further than recording a limitation: it found and fixed a K race in `execution-stop`, a worker started during the stop, and added a case for it. Its stand-in reruns of `--only=b` passed three times.
- **Rerun here at `1277d6c88`:**
  - `check-framework`, `check-records`, `check-actions`, `check-interface`, `check-session` and `check-server` exit 0, with 0 problems.
  - `trace.mjs check` reports 0 problems.
  - `openspec validate --strict` is valid.
  - `check-execute`: all 14 case groups report 0 problems, but the run took **66.0 s**, so its timing row failed and it exited 1. The executor's runs took 53–59.7 s. The host was running other sessions.
- **T:** Paseo lists no session open in `~/Dev/paseo-remote-exec-v2`.

### Stage 2

- **D11's "under 60 seconds" bound for `check-execute` is not met reliably on this host.** RF11 recorded it as a limitation; this run exceeded it. All behaviour cases pass. It goes to the owner at Human Acceptance as a named limitation, with the alternative of a follow-up to speed up the script. No correction cycle is opened for a timing-only bound.
- No other finding. **Result: stable.** Delivery is acceptance-ready, subject to Human Acceptance 1 and the owner's decision on the timing limitation.

## Human Acceptance

- **Human Acceptance 1:** `passed`. Owner's words: "Yes complete", given in answer to the planner's acceptance request at `88cf34c2c`.
  - That request presented the owner summary at the head of `evidence.md`.
  - It reported T's session list with no open session.
  - It named three limits: no live run after task 11.7 and the round-1 corrections; R2-A; and `check-execute`'s 66.0 s against D11's 60 s bound.
- **Limits accepted by the owner in the same answer:** those three. The timing limit takes the recommended follow-up, a speed-up of `check-execute`.
- **Completion:** the owner approved `osgk-change-complete` in the same answer.
