# Plan Review: planner-return-delivery

## Round 1

### Preflight

- **Entry provenance:** automatic, from Change Initiate in this planner session (Paseo agent 576d123f).
- **Baseline:** `change/planner-return-delivery`, base `bd9ba52b` (main), plan checkpoint `1a423f20f`.
- **Complete-plan readiness:** passed. `isPlanningComplete: true`, strict validation passes, and the task ledger is complete for execution.
- **Practice archive:**
  - First run on `1a423f20f`: `specs-invalid`. Two MODIFIED requirement texts were over 500 characters (`governed-work` "Escalations return to the change's planner" and "Work identities label work sessions and their planner").
  - Corrected through Change Update, bounded, in this session: the requirement wording was shortened, meaning unchanged, and the detail is kept in the scenarios. Commit `f7361e422`.
  - Rerun: `passed`, no paths.
- **Coverage / rigor:** `new` / Focused. The plan includes a new detached process, label rewriting and a live check, so Stage 1 is isolated.
- **Reviewer:** isolated Stage 1 session `841823cd-82fc-4f21-b031-f18be50c152b`, role `plan-reviewer`, `claude-bridge/claude-opus-5-5` / medium (requested matches observed). Post-check `completed`. Its limitation: it cannot detect writes outside the reviewed worktree.

### Stage 1 findings

These are summarized from the reviewer's return of 2026-11-21 (15,049 bytes; markers and limitations present).

1. Several waiters for one busy planner race each other (the batch case).
2. A failed queued delivery is silent; on the change route the review handoff is dropped.
3. Nothing proves the waiter survives the sender session stopping.
4. Recovery after a reboot relies on `/tmp` files that the host may delete at boot.
5. The running cost of long-lived waiters is not assessed.
6. The waiter's exec timeout and the `paseo wait` limits are unspecified.
7. The spec does not match the design on the change route's `planner-is-sender` and on the "unchanged" wording.
8. The Documentation Plan leaves contradicting sentences; "owner" is ambiguous in the result-file scenario.

Reviewer limitations: Paseo's wait, concurrent-send and teardown behaviour was not observed; the tmpfiles configuration was not read; the owner's confirmations were taken as given.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
| --- | --- | --- | --- |
| 1 | Accepted. Delivering a batch needs per-planner serialization and a further wait, which goes beyond confirmed item 1 ("recheck ... send once", no queue). | Protected-meaning change | Owner decision (Q1), then Change Update |
| 2 | Accepted. Who learns of a final fallback is unspecified; a fix changes what the waiter may do. | Protected-meaning change | Owner decision (Q2), then Change Update |
| 3 | Accepted. Add E6 steps: time `return` through the agent's bash tool, and stop and archive the scratch worker while the planner is busy; stop and return to planning if the waiter dies. Scratch-only effects, inside the confirmed envelope. | Within meaning | Change Update (bounded) |
| 4 | Accepted. Put waiter state under `${XDG_STATE_HOME:-~/.local/state}/osgk/returns/` (mode 0700); prune final result directories older than 7 days when a waiter starts. | Within meaning | Change Update (bounded) |
| 5 | Accepted. Measure the waiter's resident memory in E6 and record the per-waiter cost; keep the confirmed 24 h default. | Within meaning | Change Update (bounded) |
| 6 | Accepted. Set the exec timeout to the wait limit plus 60 s; extend the task 1.1 stop check to the largest accepted `--timeout`. | Within meaning | Change Update (bounded) |
| 7 | Accepted. Add a change-route `planner-is-sender` scenario and an E3 case; correct the "differs only by" wording. | Within meaning | Change Update (bounded) |
| 8 | Accepted. Add `harness-workspaces.md` lines 612–619 and 680–682 and the `returnToWorkPlanner` docstring to the Documentation Plan and tasks; say "the OS user running the helper". | Within meaning | Change Update (bounded) |

Reviewer note on the disposition link: it points at the active change path. Change Complete's archive moves the change; record for Change Complete to rewrite that link. No correction is needed now.

Expected coverage of the combined correction: `bounded`. It refines delivery and failure reporting; it does not replace the result or its framing.

Stability: **not stable**. Q1 and Q2 await the owner.

### Owner decision

- **Owner words:** "Appprve" (2026-11-21). This answers the round 1 Q1 and Q2 recommendations as presented.
- **Q1:** a lock per planner; a waiter may wait again before its single send, within the 24 h deadline.
- **Q2:**
  - change route: a failed queued return reruns the original start once, launching a fresh planner under every launch check;
  - work route: the `queued` result carries the result-file path and the manual handoff, and the sender includes the path in its final report.
- **Coverage:** `bounded`. The correction refines delivery and failure reporting; the result and its framing are unchanged. It stays in this session.
- **Execution:** the owner's confirmation of this protected-meaning correction also confirms Change Execute of the corrected plan once it is stable.

### Change Update (bounded, this session)

The correction is applied across all plan files:

- **Findings 1–8:** `design.md` Decisions 2–3, Risks, Documentation Plan, E2, E3 and E6.
- **Spec:** two new change-route scenarios, a new "Several returns to one busy planner" scenario, a rewritten waiter requirement, a work-route failure scenario, and wording fixes ("OS user", the "unchanged" scenario).
- **Tasks:** 1.1, 1.3, 3.1, 4.2 and 4.3.
- **Proposal:** the correction is recorded under Confirmed meaning.

## Round 2

### Preflight

- **Entry:** automatic, from the Change Update of round 1.
- **Coverage / rigor:** `bounded` / Focused, so Stage 1 runs context-integrated in this session. It is round 2 in the current count.
- **Readiness:** see the checks below. The practice archive is rerun on the round 2 checkpoint.
- **Practice archive** on `eff49d22f`: `passed`, no paths. Strict validation passes.

### Stage 1 (context-integrated)

Checked the correction against findings 1–8 and the owner's Q1 and Q2 decisions:

- **Findings 1–8:** each has an owning design decision, spec scenario, task and evidence case.
- **Superseded text:** none survives. "One wait only", "waiting again is out of scope" and the `/tmp` state are all gone, and the remaining "never a wait" mentions quote the sentence being replaced.
- **Live check:** the E6 effects grow only to scratch sessions (a task sent to the scratch worker, which is then stopped and archived, and a second return send to the scratch planner). E6 now has a finite retry allowance and stop conditions.
- **Requirements:** each is under 500 characters.

No new findings.

### Stage 2

- **Result:** stable.
- **Automated Evidence:** E1–E6 as planned. E6 is run by Change Execute.
- **Human Acceptance:** none planned beyond Change Review.
- **Execution authority:** the owner's "Approve" of the planning meaning (2026-11-21) and "Appprve" of the round 1 correction.
- **Next:** launch Change Execute in a fresh session.

## Round 3 (from Change Review round 1)

- **Entry:** automatic, from Change Review round 1 finding 2 in `findings.md`. This planner session presides.
- **Coverage / rigor:** `bounded` / Verification. Context-integrated.
- **Stage 2:** finding 2 is accepted as a Documentation Plan defect within protected meaning: one clause in an operation-list sentence, matching delivered and confirmed `--replace` behaviour. It goes to Change Update in this session without asking the owner.
- **Change Update:** the `design.md` Documentation Plan operation-list bullet is replaced, and `tasks.md` section 5 is added. Section 5 carries finding 2's correction plus the Change Review implementation corrections for findings 1, 3 and 4.
- **Stage 1 of the corrected plan:** the correction matches the delivered `markPlanner` behaviour and the confirmed meaning item 3; no other surface is affected. Strict validation passes. Practice archive: see the checkpoint below.
- **Result:** stable. Execution authority is unchanged (the owner's "Approve" and "Appprve"). Next: Change Execute for task section 5, and its delivery returns to Change Review round 2.
