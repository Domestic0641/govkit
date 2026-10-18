# Change Review

## Round 1

- **Reviewed commit:** `745a90de`.
- **Stage 1:** isolated session `b34e959d-080a-406c-a5f6-e461f853b8b5`
  (`claude-bridge/claude-opus-5-5`, medium thinking, model named by the
  owner).
- **Stage 1 limitation:** the review baseline was set to the reviewed commit,
  so the delivery diff was empty, and Stage 1 reviewed the tree directly. In
  Stage 2, `git diff --stat c424fb5c..745a90de` showed that only the declared
  files changed: `index.ts`, the two test files,
  `governance-confirmation.md` and this change's artifacts.

| Finding | Disposition | Route |
| --- | --- | --- |
| RF-1: the preparation-failure headline always says `re-establish`, even for `loaded-definition-mismatch` (`new-session`) | Accepted. An implementation defect against D2 that leaves contradictory advice in one message | Change Execute: take the headline class and fix from the `confirmationFailureDetails` code and cause, then add a rendered-delivery test |
| RF-2: a chained follow-on overwrites the origin and loses the original class | Accepted. An implementation defect against D4 | Change Execute: keep the existing origin when the new failure is a follow-on, then add a two-step test |
| RF-3: task 5.2 ticked despite the pre-existing catalog failure; no Evidence 4 privacy assertion; base commits not reconciled | Accepted | Change Execute: add a privacy assertion on delivered text and `osgk.cgf-failed`, record 5.2 as passing with a disclosed pre-existing exception, and reconcile the bases (`c424fb5c` is the change base) |
| RF-4: the settings assertion was weakened from `equal` to `startsWith` | Accepted | Change Execute: restore an exact `equal` on the full new message |
| RF-5: the review input didn't show the delivered change | Accepted. Partly resolved by the Stage 2 diff above | The next review round uses `--baseline c424fb5c` |

- **Observation:** the `source-changed` text replacement. In the next
  correction round, check its meaning against the `c424fb5c` text.
- **Result:** not accepted. All corrections stay within the approved
  meaning and are routed to Change Execute, then a fresh review round.

## Round 2

- **Reviewed commit:** `4aabe03c`, with baseline `c424fb5c`.
- **Stage 1:** isolated session `11fd1bd1-e235-4cba-bf7f-a88f4f8e1413`
  (`claude-bridge/claude-opus-5-5`, medium thinking). Stage 1 confirmed
  that the round 1 corrections RF-1 to RF-5 are present.

| Finding | Disposition | Route |
| --- | --- | --- |
| RF2-1: marker present but rules missing counts as diverged and continues | Accepted. The owner's direction was to fail only when the rules are absent, and this case is rules absent. | **Owner decision.** Recommended: treat it as absent (`system-prompt-missing`) when neither rule heading is in the prompt, and add a test. This refines D0, so it goes through Change Update and then Plan Review. |
| RF2-2: restoration proofs are incomplete | Accepted. | Change Execute: re-run the `retained-entry-missing` and `state-result-mismatch` proofs with the fault left in place and a single `establish`. **Owner decision** for `receipt-unverified` and `input-rejection-mismatch`, which can't be proven without a forged transport: keep them `re-establish` as a disclosed limitation (recommended), or reclassify them `new-session`. |
| RF2-3: link and structure check and the D0–D2 walkthrough not recorded | Accepted. | Change Execute: run both and record the results. |
| RF2-4: inaccurate doc and message wording; `history-too-long` fix text contradicts its `stop` class | Accepted. | Change Execute: wording fixes only; classes unchanged. Specifically, scope "fails only" to rules failures, scope follow-on attribution, drop the self-citing repeat, make the `history-too-long` fix "Stop and report", and change "4096 messages" to "4096 owner messages". |
| RF2-5: artifacts contradict themselves | Accepted. | Change Execute: reconcile the counts and the stale §3.4 text, rename the stale-kernel test, and reorder the evidence sections. |
| RF2-6: always-passing `assert.ok(true, …)` | Accepted. | Change Execute: move the message onto `assertUnavailable`. |
| RF2-7: possible stale "stale context blocks" and "edited rules do not govern" text | Accepted for checking. | Change Execute: check both sentences and fix the source if needed. |

- **Result:** not accepted. Two owner decisions are needed (RF2-1 and the
  unprovable rows in RF2-2). The defect-batch limit is reached, so this
  stops for the owner.

- **Round 2 routing update:** the owner decided RF2-1 as warn-and-continue
  ("it just gives an alert and asks them to read the live file"), so its
  Change Update / Plan Review route was not needed. The unprovable RF2-2
  rows were kept ("that's fine"). Corrections are at `f90013d9`.

## Round 3

- **Reviewed commit:** `f90013d9`, with baseline `c424fb5c`.
- **Stage 1:** isolated session `ee13de2b-1cf3-4534-8973-cae276a65495`
  (`claude-bridge/claude-opus-5-5`, medium thinking). Stage 1 confirmed
  the round 1 and round 2 corrections.

| Finding | Disposition | Route |
| --- | --- | --- |
| RF3-1: four or five other accepted requirements still require refusal on a loaded/current rules mismatch (`governance-action-qualification` ~600; `governed-work` 2363 and 6370; `agent-action-runtime` 1986; possibly "no policy hot reload") | Accepted. Without deltas, the accepted specs would contradict D0 after archive. | **Owner decision:** approve adding MODIFIED deltas that change only the divergence meaning, including the third capability `governed-work`. Then Change Update and Plan Review. |
| RF3-2: (a) a planning conditional left in a spec scenario; (b) the follow-on requirement still names "repeated" failures; (c) the cut-off-marker case is not stated in the spec | Accepted. Spec wording only, matching delivered behavior and owner decisions. | Change Update, in the same batch as RF3-1. |
| RF3-3: stale or contradictory proposal and evidence text (tool-error list, Evidence 4 kernel wording, the "Why" trigger, the §4.1 table) | Accepted. Wording only. | Change Execute, after Plan Review. |

- **Result:** not accepted. RF3-1 changes protected spec meaning in a
  third capability, so it stops for the owner.

## Round 4: in-context review (owner direction)

- **Scope:** the round 6 and 7 plan updates, plus RF3-3 wording.
- **Code:** unchanged since round 3, so the delivered behavior already
  reviewed stands.
- **Evidence:** task 5.3 records validation, the rehearsal and test results.
  The pre-existing catalog exception is still open.
- **Findings:** none.
- **Acceptance readiness:** ready for Human Acceptance 1.

## Human Acceptance

- **Human Acceptance 1:** passed. The owner replied "Approve ha and
  complete" (2026-10-18) for the delivery reviewed at `86436fbb`, which
  covers the recovery table and the rendered failure message.
- **Limitation:** the owner accepted without the table and message being
  shown again in the accepting session. The pre-existing catalog-drift
  exception in `tests/governance-fact-catalog.test.mjs` remains open and
  disclosed. It is not caused by this change.
