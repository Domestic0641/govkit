# Isolated Plan Review: Stage 1 result (round 3)

**Target:** change `configurable-recoverable-session-handoffs` at `change/configurable-recoverable-session-handoffs@d51863f66f1d1a6cbad7716f296ee9f82c4879aa`.

**What I read:**
- `proposal.md`, `design.md`, `tasks.md` and `plan-review.md`, plus the round 2 Stage 1 evidence.
- The three delta specs.
- The accepted `governed-work` launch requirements (`openspec/specs/governed-work/spec.md:6825-7030`).
- The accepted `plan-review` requirement "Isolated plan review maps rigor to requested reasoning" (`openspec/specs/plan-review/spec.md:930-939`).
- The `agent-action-runtime` scenario "Reviewer choice after automatic handoff" and its `.osgk/governed-frame.yaml` rule (`openspec/specs/agent-action-runtime/spec.md:252,454`).
- `.openspec-kit/distribution.txt`.
- `.openspec-kit/lib/session-handoff/review.mjs` (start through finish) and the start and title lines of `paseo.mjs`.
- The archived improvement packet, searched for title-rejection evidence.

**Rigor:** Deep challenge, as recorded in Preflight.

**Round 2 corrections:** these were applied:
- F1: under `always-ask` the agent asks for a yes, and the Initiate change is disclosed as protected meaning.
- F2: a named pair does not override `always-external`.
- F3: triggers now map to tiers, and `never-ask` is recorded as the owner's standing delegation.
- F4: the precedence keeps the question.
- F5: AE9 uses a no-send switch.
- F6: the skill links were added.
- F7: other correction classes need a Change Update.

The findings below are new, or are defects introduced by the round 2 Change Update. No human Feedback Items were supplied. No finding grants or keeps any permission; each is advisory input for Stage 2.

---

## Review Finding 1: The title-retry rule contradicts itself, and the retry machinery may ship with nothing to do

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:**
  - **D4 step 6 is garbled.** It reads: "observed title rejection → `title-shortened` (change truncated to 40); - (title retry guards against a future limit change; any other class ships only after a Change Update names it) recorded correction; a class with no observed rejection is not shipped;". The Round 2 F7 edit left a broken sentence.
  - **The surviving rule contradicts the requirement.** "A class with no observed rejection is not shipped" makes the title class depend on Task 1.2 actually seeing a title rejection. But:
    - the `governed-work` requirement "Launch corrections never change approved meaning" allows title shortening unconditionally, as protection against a future limit change;
    - Task 2.2 must prove "title rejection → one shortened retry → success" (AE5).
  - **Task 1.2 may not observe a title rejection.** This happens if Paseo has no title limit, or if it rejects the workspace before it checks the title. The plan then cannot satisfy the spec scenario "Rejected title is shortened and retried", AE5, and its own step 6 all at once.
  - **The classifier needs error text that may not exist.** It classifies "from the recorded CLI error text". Without an observed title-rejection message there is nothing to match.
  - **The motivating rejection is unevidenced.** The proposal calls it "a recent rejection", but neither the archived improvement packet nor the change records its error text or the actual limit.
  - **The retry machinery may be dead code.** If the title class ships, titles are already capped before launch at min(200, observed limit). A retry then happens only if the limit later falls below the cap. The 3-attempt limit can never be reached: there is one class, and a repeated classification stops. So the classification table, the three-attempt budget and the retry loop serve at most one defensive case, and possibly none.
- **Affected surface:** `design.md` D4 step 6–7; `governed-work` ADDED "Confirmed launch rejections are corrected within a fixed limit" and "Launch corrections never change approved meaning"; `tasks.md` 1.2 and 2.2; `proposal.md` What Changes item 5 and AE5.
- **Evidence:** D4 step 6 text as quoted; Task 1.2 expected result ("each expression-only correction class is marked observed or not shipped"); Task 2.2 verification; no title error text in `improvements/archive/2026-10-16-configurable-agent-model-profiles/`.
- **Confidence:** High that the text is broken and contradicts itself. Medium on what Task 1.2 will find.
- **Suggested remedy:**
  - Rewrite step 6 as one clear rule.
  - Decide whether the title class ships when no title rejection is observed. If it ships, say how it is recognised without observed text. If it does not, say what happens to AE5 and the spec scenario.
  - Then consider the simpler complete result: cap the title and stop on any confirmed rejection. Compare that against keeping a retry loop whose only class may never fire.
- **Permission supplied or preserved:** none.

## Review Finding 2: Removing "OSGK never chooses the model" drops the spec basis for the paths that still ask

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:**
  - **Work launches lose their spec basis.** The removed requirement was the only accepted text that required a pair for work launches ("refuse a lifecycle or work launch without both…"). Its replacement, "An unusable profile keeps the owner question", speaks only of "a workflow no role covers". Work launches (`--work`) have no workflow or entry, so the delta specs never say they still need an owner-named pair.
  - **The pair requirement survives only in the design.** It appears in D2 ("they keep asking"), D5 (*Work transitions inside a stage* keeps `--model/--thinking` required) and a Task 4.1 test. The accepted "Work transitions launch with owner-approved task text" says nothing about the model.
  - **Two asking-path scenarios are dropped.** "Agent recommends a pair" (recommend one pair, list options, dispatch only the owner's choice) and "Earlier choice is not reused silently" go with the removed requirement. Nothing replaces them for unmapped workflows (Change Update, Change Complete), work launches, or the no-usable-profile fallback.
  - **The Migration note overstates.** It says the question works "as before", but only the refusal survives.
- **Affected surface:** `governed-work` REMOVED "OSGK never chooses…" (Migration) and ADDED "An unusable profile keeps the owner question"; *Accepted-owner reconciliation* ("Work transitions launch with owner-approved task text" marked unchanged-compatible).
- **Evidence:** `openspec/specs/governed-work/spec.md:6868-6881` and `:7000-7010`, compared with the delta.
- **Confidence:** Medium-high.
- **Suggested remedy:** State in a delta requirement that work launches and every unmapped or unusable case need an owner-named pair. Carry the recommend-one-pair and no-silent-reuse scenarios onto that requirement.
- **Permission supplied or preserved:** none.

## Review Finding 3: Trigger scope is undefined, and under `never-ask` the existing returns would escalate every later launch for this change

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:** "Escalation follows written triggers" counts "this change's review records show one return … or two" and the latest review's rigor. It does not say:
  - which roles or workflows a trigger applies to. Does a Plan Review return escalate the worker for Change Execute, or the reviewer?
  - whether a trigger permits escalation or requires it. "Triggers SHALL be" combined with "under `never-ask` … SHALL proceed" reads as automatic.
  - whether counts reset after a later passing review or across stages.

  This change already has two Plan Review returns (rounds 1 and 2). Read literally under `never-ask`, every later handoff for this change would go to the extraordinary tier:
  - Change Execute would run on the planner's extraordinary alternatives, Fable or Astra, instead of Sol low.
  - Change Review would also run on the extraordinary tier.

  The owner's words ("Any escalation beyond the default model for a given profile is needed") do not settle this. The *Model roles* section (D5) owns the rule but has no content on it yet.
- **Affected surface:** `governed-work` ADDED "Escalation follows written triggers" and "Escalation above the default tier needs owner approval"; `governed-review` ADDED "Reviewer escalation needs owner approval"; D3 *Escalation triggers*; `tasks.md` 3.2 trigger tests.
- **Evidence:** delta text; this change's own `plan-review.md` round history.
- **Confidence:** Medium.
- **Suggested remedy:** State:
  - which launches a trigger applies to (for example, only the role whose stage returned the change, or only the next launch of that review);
  - that a trigger permits escalation rather than requiring it, or the reverse;
  - when counts stop applying.

  Add a test for the `never-ask` case.
- **Permission supplied or preserved:** none.

## Review Finding 4: Reconciliation may "adopt" an archived or foreign session, and late orphans have no owner

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:**
  - **Archived matches.** D4 step 5 lists sessions "including archived" and adopts one marker match. It does not say what happens when that match is archived or stopped. Sending a packet to it, or adopting it as `launched`, would be wrong. For review, adoption must also satisfy the accepted rule that the helper "SHALL never send the packet to, resume or import a session it did not start for this review".
  - **Marker strength.** The marker lives only in a free-text title. It is unique only by probability, and no other identity check, such as provider, model or creation time, is planned.
  - **Late orphans.** D4's risk says a session created after reconciliation "carries the marker and never receives a packet; the result reports the marker for archiving". It does not say who stops and archives it, or when. The orphan holds a running HOLD session, an unassigned operating burden.
- **Affected surface:** `design.md` D4 steps 5 and 8 and *Risks*; `governed-work` ADDED "Uncertain launch outcomes are reconciled before any retry"; `governed-review` ADDED "Review launches share the lifecycle launch safeguards" and MODIFIED "The local reviewer runs one bounded session"; `tasks.md` 2.2 and 4.2.
- **Evidence:** D4 text; `review.mjs:155-160` (current start path, no reconciliation).
- **Confidence:** Medium.
- **Suggested remedy:**
  - Adopt only a non-archived match whose cwd, provider, model and thinking also match.
  - Treat an archived match as `launch-outcome-unknown`.
  - Make the source session responsible for offering to stop and archive any reported orphan, and test the archived-match case.
- **Permission supplied or preserved:** none.

## Review Finding 5: `.osgk/` already has accepted "historical, not input" meaning

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:** The plan calls `.osgk/model-roles.yaml` "the first project-owned settings location". But `.osgk/` is already the home of the retired `governed-frame.yaml`:
  - The accepted `agent-action-runtime` spec says confirmation "SHALL NOT write, require, verify, refresh or discover .osgk/governed-frame.yaml … as session input/authority" (`spec.md:454`).
  - The updater tests keep `.osgk/governed-frame.yaml` as an "owner historical snapshot" (`tests/osgk-updater.test.mjs:311-317`).

  The change makes `.osgk/` a live config input without reconciling this. Nothing states that only `model-roles.yaml` in that directory is read, or that the overlay is authority-free (it sets models and approval, not frame authority). The reconciliation table omits the `agent-action-runtime` requirement.

  The paths are otherwise safe: `.osgk/` is outside `distribution.txt` and not gitignored, so the overlay would be committed.
- **Affected surface:** D1; *Accepted-owner reconciliation*; *Model roles* section (D5); `install-or-upgrade.md` note.
- **Evidence:** cited spec and test lines; `.openspec-kit/distribution.txt`.
- **Confidence:** Medium on materiality. There is no direct conflict, but the risk of misreading is real.
- **Suggested remedy:** Add a line to *Model roles* and the reconciliation table: only `.osgk/model-roles.yaml` is read, it is committed project configuration, and it carries no frame or session authority. Alternatively, choose a path without that history.
- **Permission supplied or preserved:** none.

## Review Finding 6: The `plan-review` and `governed-review` deltas keep names and scenarios that now say the opposite

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:**
  - **`plan-review`.** The MODIFIED requirement keeps the name "Isolated plan review maps rigor to requested reasoning", but its new text says rigor "SHALL NOT select a pair". Its scenario keeps the name "Deep challenge selects a stronger reasoning setting", while its THEN says the agent only recommends.
  - **`governed-review`.** The MODIFIED "Isolated Stage 1 asks local or external…" keeps the scenario "The question recommends a local pair", which bases the pair on "the review's cognitive demand". The ADDED "The reviewer role makes local the stated default" instead states the reviewer role's default-tier pair.

  So under `always-ask` with a usable reviewer role, the two scenarios name different sources for the stated pair.
- **Affected surface:** the two deltas; Task 5.2 expected result.
- **Evidence:** delta text compared with `openspec/specs/plan-review/spec.md:930-939`.
- **Confidence:** Medium. The scenario conflict is real; the stale names are lower severity.
- **Suggested remedy:**
  - Make the recommendation scenario apply only when no usable reviewer role exists, or have it state the role pair.
  - Rename the requirement and the scenario so the names match the new meaning, using OpenSpec RENAMED if needed.
- **Permission supplied or preserved:** none.

## Review Finding 7 (documentation, actual planning artifact): The Documentation Plan table is broken

- **Source:** Stage 1.
- **Target/checkpoint:** d51863f6.
- **Claim:** A blank line in `design.md` › *Documentation Plan* separates the lifecycle-skills row from the table. That row therefore renders as stray pipe text rather than a table row, which hides one documentation action from a reader scanning the table. Together with the garbled D4 step 6 (Finding 1), the owner-readable planning artifacts are degraded for Human Acceptance 1 and for Execute.
- **Affected surface:** `design.md` › *Documentation Plan*.
- **Evidence:** `design.md` final lines.
- **Confidence:** High on the rendering. Low-medium on materiality.
- **Suggested remedy:** Remove the blank line.
- **Permission supplied or preserved:** none.

---

## Limitations

- **Read-only review.** I ran no git, Paseo, OpenSpec or test commands. I assumed the worktree matches checkpoint d51863f6 and did not re-run strict validation or the practice archive.
- **No round 3 Preflight.** `plan-review.md` has no Round 3 Preflight entry yet, so the round 3 coverage and rigor are taken from round 2 ("same rigor").
- **Paseo facts not checked.** The CLI behaviour (title limit, archived-listing flag, title field, error texts) was not verified. Findings 1 and 4 depend on what Task 1.2 finds.
- **Partial code read.** I did not read `index.mjs`, `session-handoff.mjs`, the existing tests, `harness-workspaces.md`, `isolated-agent-profiles.md`, `review-and-response.md` or the lifecycle skills. Documentation findings cover the planned actions and the planning artifacts only.
- **Owner words taken as quoted.** Owner intent comes from the quotes in `proposal.md` and `plan-review.md`. I did not inspect source sessions a72d4d5 or cc0d9b9.
- **Known gap not repeated.** Preflight already records the broken sibling Windows proposal link.