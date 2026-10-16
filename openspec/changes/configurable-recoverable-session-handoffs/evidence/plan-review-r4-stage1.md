# Isolated Plan Review: Stage 1 result (round 4)

**Target:** change `configurable-recoverable-session-handoffs` at `change/configurable-recoverable-session-handoffs@511659129a42573a9a521bf256ab1dadf1d5c267`.

**What I read:**
- The change files: `proposal.md`, `design.md`, `tasks.md`, `plan-review.md` and the three delta specs.
- The round 3 Stage 1 evidence.
- Current `paseo.mjs`, `review.mjs`, `index.mjs` and `bin/session-handoff.mjs`.
- `harness-workspaces.md` §§ *Owner-approved session launch* through the closing helper paragraph.
- `isolated-agent-profiles.md` in full.
- The accepted `governed-review` requirements at `openspec/specs/governed-review/spec.md:2001-2260`.
- `roadmaps.md` §§ *Reconcile completion once* and *Decide whether a review response changes the roadmap*.
- `.openspec-kit/distribution.txt`.
- The Initiate skill's launch passages.

**Round 3 corrections:**
- **Verified as applied:**
  - F1: one title rule.
  - F2: ADDED "Work launches and unmapped workflows need an owner-named pair".
  - F4: adoption only of a non-archived match whose pair also matches.
  - F5: the `.osgk/` note and reconciliation row.
  - F6: the scenario states the role pair.
  - F7: the table is fixed.
- **Removed:** F3, together with the automatic triggers.

The findings below are new. No human Feedback Items were supplied, and no finding supplies or keeps any permission.

---

## Review Finding 1: `always-external` contradicts the reviewer precedence for plan and Direction choices

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **Precedence puts the setting third.** `governed-review` MODIFIED "Only the owner selects reviewer configuration by precedence" orders the sources as controlling plan → current Direction → reviewer role under `launch-approval` → question. Its kept scenario "A controlling plan selects one pair" uses a plan's `local` choice "without reconfirmation".
  - **The helper blocks those choices.** `governed-work` ADDED "Always-external never launches locally" says the helper starts no local session "even when the owner names a pair". D3 adds that owner-named pairs "skip only the model and approval questions; `always-external` still routes externally".
  - **Result:** a plan or Direction `local` choice reaches the helper as `--model/--thinking`, so under `always-external` it is refused, even though the precedence says the plan wins. The accepted "Conflicting Direction routes correction" requirement then has no counterpart for a conflict between the setting and the plan.
  - **No owner and no test.** Neither the *Model roles* section scope (D5) nor Task 3.2 says which rule wins or how the conflict is reported.
- **Affected surface:**
  - `governed-review` MODIFIED "Only the owner selects…" and "Isolated Stage 1 asks local or external…".
  - `governed-work` ADDED "Always-external never launches locally" and "An owner-named model overrides the profile".
  - D3 reviewer route.
  - `isolated-agent-profiles.md` steps 1–2.
- **Evidence:** the delta texts as cited; the plan-choice path in `isolated-agent-profiles.md:25-31`.
- **Confidence:** High that the texts conflict. The owner's preferred winner is unknown.
- **Suggested remedy:** Decide whether `always-external` overrides a controlling plan or Direction `local` choice, or only the setting-driven step 3. State the answer in one place (*Model roles*), reflect it in both deltas, and add a test.
- **Permission supplied or preserved:** none.

## Review Finding 2: Alias resolution contradicts the correction limit, lacks an owner basis, and is underspecified

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **It contradicts the correction rule.** `governed-work` "Launch corrections never change approved meaning" says allowed corrections "SHALL be limited to shortening the title" and that no correction "SHALL change the model". Yet:
    - "An alias is resolved only to its single inventory match" records the alias rewrite of the model string "as a correction";
    - D4 says "Corrections never change … model (beyond alias)".
  - **Nothing ties it to the owner.** *Plan baselines* lists the items retained at explicit owner request, and alias resolution is not among them. The Kit default already uses exact IDs (D2: "Exact model IDs avoid alias dependence"), so it serves only owner-typed names.
  - **The matching rule is ambiguous.** D4 step 2 says to "match each inventory `id`, its last segment and display `model`" after normalising. It does not say whether that means equality or containment. Under equality, `opus 5.5` normalises to `opus 5 5` and does not match the last segment `claude opus 5 5`. Task 2.1's required test (`opus 5.5` → `claude-bridge/claude-opus-5-5`) therefore depends on the display `model` field, which the design's host facts do not record.
- **Affected surface:**
  - `governed-work` ADDED alias requirement and "Launch corrections never change approved meaning".
  - D4 steps 1–2.
  - Task 2.1.
  - AE3.
- **Evidence:** the quoted delta and design text; the host-facts list in `design.md` › *Context*.
- **Confidence:** High on the contradiction; medium on the matching outcome.
- **Suggested remedy:** Pick one:
  - Simpler and complete: drop alias resolution and require exact inventory IDs, with the `profile` operation listing the valid IDs.
  - Keep it, but classify it as pre-launch normalisation of owner-named input (not a launch correction), define the match rule exactly, state its owner basis in *Plan baselines*, and make the Task 2.1 example match the defined rule.
- **Permission supplied or preserved:** none.

## Review Finding 3: `profile` and `--no-send` are new shipped CLI surfaces with no requirement, no defined result and stale documentation

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **The `profile` operation conflicts with current code and docs.**
    - No delta requirement covers this new read-only operation (D3).
    - The CLI picks implementation `paseo` or `paseo-review` from `--entry` or `--kind` (`bin/session-handoff.mjs:39`). `index.mjs:24-26` then refuses every non-`start` operation for those implementations (`paseo-start-only`), and `profile` is not in `OPERATIONS`.
    - `harness-workspaces.md:296-301` says "On Paseo only `start` exists … Separate Paseo calls are refused".
    - D5 changes only "no automatic retries" in that paragraph. The Documentation Plan never adds `profile` to the operation list or reconciles the start-only statement.
  - **The `--no-send` switch is never designed.** It appears only in AE9, Task 4.4 and the permissions section. It is shipped managed payload, a flag every consumer receives, yet D3's CLI list, D4 and the deltas never define it. Undefined:
    - its result status and reason. Task 4.4 expects `launched`, but the current success path reports `packet-delivered`, which would be untrue.
    - whether it detaches.
    - whether it is allowed outside tests.
  - **Task 4.4's steps are out of order.** It says "record post-stop `git status`, `git log -1` and `paseo ls` … then `paseo stop` and `paseo archive`", which contradicts *Anticipated permissions and effects* (stop, then the post-stop checks).
- **Affected surface:**
  - D3 and D4.
  - `governed-work` deltas.
  - `index.mjs` and `bin/session-handoff.mjs` (Impact).
  - `harness-workspaces.md` closing paragraph.
  - Documentation Plan.
  - Task 4.1 and Task 4.4.
  - AE9.
- **Evidence:** the cited code and doc lines; Task 4.4 text.
- **Confidence:** High.
- **Suggested remedy:**
  - Specify `profile`, or make it a non-Paseo implementation, and update the closing paragraph and the operation set.
  - Define `--no-send`'s result (for example `launched` / `packet-withheld`, no detach) and where it is documented. Or prove AE9 without a shipped flag, for example through a test-only injected option.
  - Reorder Task 4.4: stop and archive first, then the checks.
- **Permission supplied or preserved:** none.

## Review Finding 4: The Documentation Plan misses stale reviewer-selection text and new flags

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:** D5's third and fourth bullets target only the sole-authority sentence, the "defaults" sentence and step 3 of `isolated-agent-profiles.md`, plus optional `--model/--thinking` in `review-and-response.md`. Accepted text that becomes false, or a procedure that becomes incomplete, is not planned:
  - `isolated-agent-profiles.md:17-19`: "The owner chooses … the model and reasoning pair … or choose it when the review is about to run" (the reviewer role now supplies it).
  - `isolated-agent-profiles.md` › *Optional complete-plan choice*: "Missing means ask later if isolation is selected, not choose a default."
  - `isolated-agent-profiles.md` › *Validate and record runtime truth*: the selection source is limited to "current explicit Direction or controlling approved plan and checkpoint", with no model-role or role/tier source.
  - `review-and-response.md:292-293`: the command example gets no `--confirm`, `--tier`, `--escalation-approval` or `--choice-index`. Under the Kit default `always-ask`, a role-selected review cannot be followed from that example.
  - `governed-review` MODIFIED "Review and launch start from one derived command": "the caller supplies only … an owner-named pair or model-role confirmation". That omits tier, escalation approval and choice index, so the spec forbids flags the design adds.
- **Affected surface:** Documentation Plan; D5; Task 5.2; `governed-review` delta.
- **Evidence:** the cited lines.
- **Confidence:** High.
- **Suggested remedy:** Add these passages and flags to D5, the Documentation Plan and Task 5.2's checks. Widen the "caller supplies only" list.
- **Permission supplied or preserved:** none.

## Review Finding 5: `never-ask` ships now with a meaning set to change later

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **The value has no distinct behaviour yet.** `never-ask` is accepted now and "behaves as `ask-on-escalation`" until roadmap item 2 defines automatic criteria.
  - **Meaning changes on a later upgrade.** A project that sets `never-ask` today would get automatic escalation silently when item 2 ships. The *Migration Plan* and the upgrade note do not disclose that, or require a fresh opt-in.
  - **It adds code, tests and docs without behaviour.** It is in the gate table, the tests (Task 3.2) and the docs, but it has no current behaviour of its own.
  - **The owner's latest direction may cover it.** In round 3 the owner asked to scale the change down to item 1. The owner asked for the four-value setting in round 1, before that scale-down.
- **Affected surface:**
  - `governed-work` "A launch-approval setting…" and "Escalation above the default tier…".
  - D3 gate table.
  - Migration Plan.
  - `install-or-upgrade.md` note.
  - Task 3.2.
- **Evidence:** the delta text; owner quotes in `plan-review.md` rounds 1 and 3.
- **Confidence:** Medium on materiality.
- **Suggested remedy:** Ask the owner to choose:
  - (a) defer `never-ask` to item 2, so it is unknown now and falls back to `always-ask`;
  - (b) keep it, and record that item 2 must not change its meaning without an explicit re-opt-in.
- **Permission supplied or preserved:** none.

## Review Finding 6: Removing only the triggers may be an over-literal reading of "scale this change down"

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **Almost everything stays.** The round 3 Change Update read "approve scaling this change down to as item one" as removing only the automatic escalation triggers. Still in scope:
    - the two-file merge;
    - the four-value setting;
    - the reviewer role and three tiers with alternatives and `--choice-index`;
    - alias resolution;
    - the `profile` operation;
    - reconciliation with adoption;
    - a three-attempt retry loop whose only class allows at most two attempts;
    - a shared module;
    - a shipped no-send switch.
  - **The baselines were not revisited.** *Plan baselines* was not re-run after the scale-down, and items without an owner request remain (Finding 2, Finding 3).
  - **The owner never confirmed the reading.** The record does not show the owner confirming that "scale down" meant only the triggers.
- **Affected surface:** `proposal.md` › *Plan baselines*, *Planning provenance*; `plan-review.md` round 3 Stage 2.
- **Evidence:** the round 3 owner quote and the applied-change summary in `plan-review.md`.
- **Confidence:** Low-medium. The owner's intent is not observable from the record.
- **Suggested remedy:** In Stage 2, show the owner the retained set against the smallest complete version, item by item, and confirm what "scaled down" covers. Re-run *Plan baselines*.
- **Permission supplied or preserved:** none.

## Review Finding 7: The planned roadmap relationship leaves the origin at Complete undefined

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **Two identities.** The change is standalone with no roadmap writes, yet it is "intended to become item 1" of a roadmap to be developed separately.
  - **Complete needs a decided origin.** *Reconcile completion once* treats "a missing/ambiguous origin item" as a material consequence.
  - **The plan does not say:**
    - whether the change's recorded origin stays standalone after the roadmap lists it;
    - whether adoption would need a change-layer correction;
    - how Complete reconciles a roadmap item that points at a change initiated as standalone.
- **Affected surface:** `proposal.md` › *Roadmap relationship*; later Change Complete.
- **Evidence:** `roadmaps.md` › *Reconcile completion once* and *Decide whether a review response changes the roadmap*.
- **Confidence:** Low-medium.
- **Suggested remedy:** State that the change's origin stays standalone, and that any roadmap mapping is the roadmap's record and is reconciled at Complete as a roadmap-layer effect. Or state the intended route.
- **Permission supplied or preserved:** none.

## Review Finding 8: Smaller design gaps in the gate and the merge

- **Source:** Stage 1.
- **Target/checkpoint:** 51165912.
- **Claim:**
  - **`--confirm` under escalation is unclear.** The D3 row for `always-ask` does not say whether an escalated tier needs `--confirm` as well as `--escalation-approval`.
  - **Two flags may carry the same approval.** `--confirm <owner words>` sits beside the existing `--owner-words` for lifecycle launches, and the plan does not say whether one owner yes fills both or how they differ.
  - **One overlay entry can disable every role.** A workflow listed in two roles makes the whole merged file malformed, and a Kit upgrade that adds a workflow already mapped by an overlay role would also do it. The fallback is safe (every launch asks), but neither *Model roles* nor the upgrade note says so.
  - **Partial new roles are undefined.** The design does not say whether an overlay role absent from the Kit must define all three tiers.
- **Affected surface:** D1, D2 and D3; *Model roles* content; Task 3.2.
- **Evidence:** design text.
- **Confidence:** Medium.
- **Suggested remedy:** Settle each point in D3 and *Model roles*, and add the matching test cases.
- **Permission supplied or preserved:** none.

---

## Limitations

- **Read-only review.** I ran no git, Paseo, OpenSpec or test commands, did not re-run strict validation or the practice archive, and assumed the worktree matches 51165912.
- **No round 4 Preflight.** `plan-review.md` has no round 4 Preflight entry, so coverage and rigor (Deep challenge) are taken from earlier rounds.
- **Paseo facts not checked.** The display `model` field, title limit, title field and archived-listing flag were not verified. Findings 2 and 3 depend partly on what Task 1.2 finds.
- **Partial read.** I did not read `tests/session-handoff.test.mjs`, the full `review-and-response.md`, `install-or-upgrade.md`, the `osgk-plan-review` and `osgk-change-review` skills, or the accepted `plan-review` and `agent-action-runtime` specs beyond earlier rounds' citations.
- **Owner words taken as quoted.** Owner intent comes from the quotes in `proposal.md` and `plan-review.md`; I did not inspect source sessions a72d4d5 or cc0d9b9.