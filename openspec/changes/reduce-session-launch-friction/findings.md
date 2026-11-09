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
