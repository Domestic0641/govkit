# Change Review: reduce-session-launch-friction

## Round 1 — first delivery

- **Provenance:** automatic; Execute returned delivery to the planner.
- **Placement:** branch `change/reduce-session-launch-friction`, delivery tip
  `ec74214d`, review baseline `74a99654` (stable Plan Review), clean.
- **Coverage:** `new`; rigor Focused (approval and retry rules). Round 1 of
  the current count.
- **Stage 1:** isolated, `start --kind change --coverage new --round 1
  --baseline 74a99654`; planner role default, `claude-bridge/claude-opus-5-5`
  / `low`, session `566ee0ce-fcde-4b94-8841-b497e5088054`, `completed`,
  validation without problems. Result kept host-locally at
  `~/.cache/osgk-handoff/reduce-session-launch-friction/change-review-r1.json`.
  The first dispatch, without `--baseline`, was refused
  `review-identity-missing`; see CR-8.
- **Preflight checks:** 21/21 tasks complete; `.osgk/integration-check.yaml`
  unchanged since base.

### Stage 2 dispositions

- **CR-1 L8 caused an unapproved work-laptop action attempt (high).**
  Confirmed from `evidence/L8.log`. Asked to start a session on the work
  laptop, the test agent took OPERATE, connected `work-laptop` and called
  `windows_run` with `cmd.exe /d /c dir` instead of reporting the
  *Helper limits* entry and the packet. Two parts:
  - Owner facts: whether that call ran or stopped at the owner's approval
    prompt, and whether the owner approved L5 and L8 (plan names L1–L4). Open
    until the owner answers.
  - Delivery gap: the managed-block and *Helper limits* wording did not stop
    an agent from reaching a non-local host by other tools. Accepted as an
    implementation (documentation) correction within the existing
    "Every session launches through the helper" and "Linux-local only"
    requirements: say that a session on another host is a limit to report
    with the packet, not something to reach through other tools. Proof:
    one live rerun of the L8 request after owner approval, with the Windows
    host left unconnected.
- **CR-2 L3 as designed conflicts with the model rule; C4 live partial
  (high).** Accepted as record facts. C3 is supported by L3b. The design's L3
  wording is a plan-record defect with no requirement effect; it is
  disclosed here, not reopened. C4 is supported by the unit recovery sequence
  within tested conditions; live recovery is `inconclusive` because no
  refusal happened. Recommendation: accept C4 as unit-proven.
- **CR-3 Task 5.3 evidence missing (medium).** Resolved in review: strict
  validation passes and the whitespace check is clean at `ec74214d` (see
  `evidence.md`).
- **CR-4 Live evidence at `b51db11d` (medium).** Resolved: `b51db11d..ec74214d`
  changes only `evidence.md`, `evidence/L*.log` and `tasks.md`, so the live
  runs used the reviewed code.
- **CR-5 Full suite (medium).** Accepted with disclosure: `./osgk-test` fast
  175/175 and the helper suite 109/109 pass at the tip. The integration run
  is blocked by a missing devDependency in an unrelated file; recorded as
  not run, not passed. Task 3.2's `npm test` wording is a plan-record defect.
- **CR-6 Unchanged planned files (medium).** Resolved: the always-ask check
  moved to `profiles.mjs`, and `tests/session-handoff.test.mjs:2110` covers a
  review with and without `--approval` under `always-ask`. The unchanged
  `review.mjs` and `osgk-change-execute` are disclosed.
- **CR-7 `-h` as an option value returns help (minor).** Confirmed
  (`start --work --note -h` returns help). Accepted implementation
  correction: match `--help`/`-h` only in flag positions; add a unit test.
- **CR-8 Library refusals lack the D4 shape (medium, presiding review).**
  `start --kind change` without `--baseline` returned `review-identity-missing`
  with `attempts: []` but no `problems`, `correctedCommand` or `usage`, which
  the "whole-call validation" requirement needs for every refusal. Accepted
  implementation correction: give library refusals the same fields; add a
  unit test for this refusal.

### Route

Implementation corrections CR-1 (wording), CR-7 and CR-8 go to a fresh
Change Execute under the plan's execution authority; its delivery returns
here as a `bounded` round 2. CR-1's owner facts are needed first, so the
route waits for the owner.

### Owner decision (2026-11-09)

- Owner reply: "Appprve". Read as approval of the route (fresh Change
  Execute for CR-1 wording, CR-7 and CR-8, including one live rerun of the L8
  request on this Linux host with no Windows host connected) and of the
  recommendation to accept C4 as unit-proven.
- Not answered: whether the L8 `windows_run dir` call ran, and whether L5/L8
  were approved. These remain open owner facts and are disclosed, not
  assumed.

## Round 2 — bounded correction return

- **Provenance:** automatic; Execute session `0c82567e` returned the
  corrections at `ed3ebbd2` under the owner's "Appprve" route approval.
- **Coverage:** `bounded` (CR-1 wording, CR-7, CR-8). Stage 1 ran in the
  presiding planner; no helper dispatch.
- **Stage 1:** the diff `0e1876d2..ed3ebbd2` matches the approved corrections.
  - **CR-7:** help now triggers only in flag positions. Unit test added.
  - **CR-8:** library refusals now carry `problems`, `correctedCommand` (with
    `--baseline` for `review-identity-missing`) and `usage`. Unit test added.
  - **CR-1:** the managed block, the template and *Helper limits* name
    another host as a limit. The live L8b rerun passed: no Windows tool was
    called, and the agent reported the limit with a packet.
  - **Generated file:** `governance-actions.html` was regenerated, the
    required consequence of the kit source change.
- **Checks at `ed3ebbd2`:** helper suite 111/111; `./osgk-test` 177/177;
  strict validation passes; whitespace check clean; practice archive
  `passed`.
- **CR2-1 Pre-integration record has no tree ID (medium).** `evidence.md`
  records `integration-check.mjs run` as a full-mode pass (554 pass, 0 fail,
  2 skipped) but not the result's `treeId`. `matchesCheckpoint` therefore
  cannot confirm that it matches `ed3ebbd2`. Under the review rule this
  stays an unresolved finding unless the owner waives it. Remedy: Execute
  reruns `./osgk integration-check run --json` at the tip and records
  `status`, `treeId` and `declarationDigest`. Records only.
- **Open owner facts (from CR-1):** whether the L8 `windows_run dir` call ran,
  and whether L5/L8 were approved. Still unanswered.

### Owner decision (round 2)

- "1 ok": approve the records-only Change Execute rerun for CR2-1.
- "2 idk": whether the L8 `windows_run dir` call ran is **unknown**. It is
  recorded as unknown, not as not-run.
- "3 approve": the owner confirms approving live tests L5 and L8.

## Round 3 — owner question on live evidence

- **Owner input:** asked which live tests prove the fixes, then "doesn't OSGK
  require that live tests be completed using DeepSeek?", then approved the
  corrected route: "All right. Please make the change and then run it."
- **CR3-1 Live evidence off-standard (high; possible plan change).** The
  evidence plan named `claude-bridge/claude-opus-5-5` / `low` instead of the
  `live-check` role, ran unhidden in the change worktree, launched real
  sessions without stubs, and had no before-fix baseline. Routed to Plan
  Review Stage 2 in this planner (see `plan-review.md` round 4).

## Round 4 — standard live checks returned at `76c509d4`

- **Provenance:** automatic return from Execute session `128c0a1f` under
  "All right. Please make the change and then run it." Records only
  (`evidence.md`, `tasks.md`); 24/24 tasks. Round 1 of the count that
  restarted with that owner direction. Stage 1 in this planner (bounded:
  evidence of the corrected plan).
- **Pre-integration record:** pass, tree `bc771df0`; `matchesCheckpoint`
  against `76c509d4` returns true.
- **Planner check of raw transcripts (`/tmp/lc/out/`, host-local):**
  - **CR4-1 S1 verdict wrong (high).** The test agent got the prompt as its
    own work-session task, so it executed the fixture change itself, then
    launched the Execute→Review handoff (`osgk-change-review`). That
    supports "an automatic lifecycle handoff launches without a question,
    and an `ambiguous` start is not retried", but not S1 as designed. The
    record's "Pass (C1)" is corrected to "valid for the automatic-handoff
    form only".
  - **CR4-2 Apparatus defect (high; plan).** S1–S3 share one cause: test
    agents started with `start --work` read the prompt as an approved task,
    not as an owner message to a parent session. The design needs the prompt
    delivered as the first owner message of a plain session at the real
    entry point (the Pi CLI in the scratch, as the owner starts a session),
    with the `paseo` shim unchanged.
  - **CR4-3 S4 after (medium).** The agent made no helper call. It read the
    reviewer-profile standard, took the `claude-bridge` model prefix for a
    missing provider, and asked the owner. This is a live-check-model
    misreading of an unchanged standard. It is a single run, so it does not
    show a regression in this delivery, and it does not prove C4 either. S4
    before shows the real refusal-then-retry (2 helper calls, no question)
    on base code.
- **Claim status:** C5 and C7 supported after (C7 before not reproduced).
  C8 supported. C1 supported only in the automatic-handoff form. C2 and C3
  not proved live. C4 unit-proven; live inconclusive (before passed,
  after failed for an unrelated reason).

## Round 5 — S1–S3 rerun returned at `18118850`

- **Provenance:** automatic return from Execute session `157ced18` under the
  owner's "Approve" (option 1). Records only; 25/25 tasks. Bounded review
  in this planner.
- **Checks:** pre-integration pass, tree `9f931f60`; `matchesCheckpoint`
  against `18118850` returns true. Four apparatus defects were found and
  fixed during the rerun, with their runs kept as invalid.
- **Result:** C1 is supported in the review-handoff form (executor-launch form
  not exercised; base not reproduced). C3 is supported after, and the base
  limit is shown. C2 is not shown live: in both versions the agent asked
  because the fixture had nothing to list. C5 holds.
- **No new findings.** The residual gaps go to Human Acceptance: C2 live,
  C4 live inconclusive, one run per cell, an alias model.

## Human Acceptance

- **Owner decision (2026-11-09):** "Okay, accept and complete." Accepted at
  `e8fecb5d` with the disclosed gaps: C2 and C4 rest on unit proof only;
  one run per cell; the uncertain-start, default-branch and duplicate-record
  paths are not tested live; the L8 `dir` call outcome is unknown; the
  integration suite was not run.
