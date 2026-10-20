# Plan Review Stage 1: `proportional-fresh-context-review-routing`

**What was reviewed:** `change/proportional-fresh-context-review-routing@2829abab43c038b122928fff9eb0229e6573cc8f`, specifically `openspec/changes/proportional-fresh-context-review-routing/` (`proposal.md`, `design.md`, `tasks.md`, `specs/**`). I compared it against the accepted specs in `openspec/specs/`, the roadmap item 3b text, the current helper code and the current standards, skills and docs.

**Rigor:** Deep. The change is cross-cutting: it removes a mechanism, changes how launches are approved and touches 7 specs.

**What the plan gets right:** the outcome serves roadmap item 3b, and the owner approved the two departures from the roadmap (the interim model mapping and the approval rule for placement launches). The roadmap explicitly left "the full inventory of specifications, standards, skills, helper code and tests that restate or implement the current routing" to this change's design. The main defect is that this inventory is incomplete.

Every finding below comes from this Stage 1 review. None carries human input. Stage 1 grants no permission, so each finding preserves existing authority only.

---

## Review Finding 1: Accepted requirements for the removed reviewer would survive archive

- **Severity:** High. Confidence: high.
- **Claim:** The design says its *Specification impact* table covers every affected accepted requirement. It does not. After archive, the accepted specs would still require mechanisms that this change deletes: `review.mjs`, the repository post-check, result collection and the `--kind` review start.
- **Evidence:** These accepted requirements are neither MODIFIED nor REMOVED:
  - `openspec/specs/governed-review/spec.md`:
    - *Isolation failures admit no partial result and selection grants no authority* (2076): output collection, the 10-minute ceiling and the route to an external reviewer.
    - *Ordinary Pi behavior is qualified separately and newer versions keep safeguards* (2109): requires "`pi-reviewer` containment safeguards".
    - *A repository post-check guards the local reviewer* (2224). D2 says the post-check is removed.
    - *A returned review result names its intake* (2254). D2 removes the intake line.
    - *A collected local review result is validated, not rejected for its format* (2272).
    - *The presiding agent decides whether a flagged result is usable* (2291).
    - *Review launches share the lifecycle launch safeguards* (2316): "review start … ten-minute ceiling".
    - *The external Stage 1 route adds no parallel lifecycle…* (1780): "reuse the existing frozen and contained read-only reviewer architecture".
  - `openspec/specs/governed-work/spec.md`:
    - *The Paseo implementation exposes only start*: "a review start waits, collects and ends".
    - *One harness-neutral session-handoff helper performs launches*: wait, collect and end operations.
    - *A read-only profile operation shows the selection*: its scenario says `profile --entry osgk-plan-review` returns the **planner** role, which contradicts D7.
    - *Always-external never launches locally*: "an isolated review SHALL use the External Advisory handoff".
    - *A launch packet only routes the session*: "approval header, then one line naming the skill". D6 adds a placement line and a route line.
- **Affected surfaces:** the governed-review and governed-work deltas, and the design's *Specification impact* table.
- **Suggested fix:** Through Change Update, inventory every accepted requirement that mentions the contained reviewer, `--kind`, collection, the post-check, intake, the packet shape or the profile preview. Give each one a MODIFIED or REMOVED disposition. Then rerun the Operations archive-applicability rehearsal.
- **Permission:** none granted. Existing Plan Review and Change Update authority is preserved.

## Review Finding 2: Untouched accepted requirements contradict the placement chart, the owner-request rule and D1

- **Severity:** High. Confidence: high.
- **Claim:** Many accepted requirements that this change does not touch still say:
  - new or simple plans are reviewed context-integrated;
  - human entry stays presided;
  - an explicit isolation request starts an isolated Stage 1;
  - Initiation does not classify review.

  After archive, these would conflict directly with the new requirements. The design marks two of them as "unchanged-compatible" even though their scenarios conflict.
- **Evidence:**
  - **governed-review:**
    - *Eligible human-triggered review always runs…* (36): owner request → "context-integrated review"; explicit isolation → "one isolated read-only Stage 1".
    - *Review begins automatically or through human input…* (722).
    - *The presiding agent retains review authority…* (735).
    - *Automatic review entry requires an exact frozen mutation handoff* (789): "Simple first planning result → context-integrated"; a first result entered by a human → presiding context.
    - *Later automatic planning review stays presided unless effectively new above Verification* (923): contradicts both "bounded Deep → fresh" and "effectively new Verification → fresh".
    - *Bounded correction packets…* (1003) and *Mutation workflows return facts…* (815) are listed as unchanged-compatible, but their scenarios say bounded rechecks are always context-integrated.
  - **plan-review:**
    - *Governing workflows share the method…* (70): "keep Verification-tier Stage 1 context-integrated".
    - *Plan Review owns every complete-plan mutation gate* (85): "Simple first complete plan → bounded Stage 1 and dispatches no reviewer".
    - *Direct review returns findings…* (48): "contained frozen packet".
    - *Plan Review preserves the governed lineage…* (575): contained-packet scenario.
  - **change-review:**
    - *Human Change Review entry is always bounded* (337). Its plan-review twin is REMOVED; this one is not.
    - *Change Review owns every completed-delivery mutation gate* (207).
    - *Eligible owner-requested delivery review always runs* (231).
    - *Owner-requested delivery review produces review records…* (970).
    - *Change Review keeps review and acceptance on the governed branch* (539).
    - *Change Review completes correction and acceptance records…* (570): "Local isolated reviewer" scenario.
    - *Change Review records coverage…* (927): "profile when isolated".
  - **change-initiation:**
    - *Initiation creates the first complete plan and delegates later edits* (251, 280).
    - *Initiation preserves the governed frame…* (282, 299).
    - *Initiation does not classify or perform review* (1178) and *Plan Review inherits the planning frame and Initiation does not review* (1280). These directly conflict with D1, where Initiate runs Plan Review Preflight and records coverage, rigor and placement.
  - **change-execution:** the MODIFIED title *Execute hands its checkpoint … without performing review* now sits on a body that has Execute "review in place".
- **Suggested fix:**
  - Add MODIFIED or REMOVED entries for each requirement above.
  - Decide explicitly whether Preflight running in the producing session counts as "Plan/Change Review Preflight performed in that session". If so, reword the Initiation and Execute non-review requirements to match.
  - Update the *Specification impact* table and rerun the archive rehearsal.
- **Permission:** none granted.

## Review Finding 3: The helper's chart check blocks route launches and explicit owner requests for a fresh review

- **Severity:** Medium-high. Confidence: high.
- **Claim:**
  - D6 and task 1.2 require `--coverage` and `--rigor` for every `start --entry osgk-plan-review`, and refuse anything except `fresh`.
  - But D3 also launches `osgk-plan-review` for `--route same-context-planning-problem`. There the plan itself has not changed, so no chart classification applies.
  - Live check L8's pass condition gives only entry and route, with no coverage.
  - Separately, the MODIFIED governed-review scenario *Human invocation explicitly requests isolated review* (and its change-review counterpart) requires a fresh launch whatever the coverage. The helper would refuse that launch for bounded coverage at Verification or Focused rigor.

  Agents would either be refused or would have to invent a coverage value to get past the check.
- **Affected surfaces:** D3, D4 and D6; tasks 1.2 and 1.3; L8; the governed-work *The helper enforces the placement chart…* requirement.
- **Suggested fix:**
  - Specify how `--route` launches relate to the placement requirement (for example, a route launch is exempt, and the receiving session places the later review itself).
  - Specify how an explicit owner request for a fresh review is passed to the helper (for example, a coverage value for owner requests, or reusing `total`).
  - Add helper tests for both.
- **Permission:** none granted.

## Review Finding 4: Placement-launch approval is recorded as owner words and could be read as authority to fix

- **Severity:** Medium. Confidence: medium-high.
- **Claim:**
  - D5 fills the packet's owner-words field with `launch-approval: ask-on-escalation …`. `composeLifecyclePacket` renders that as `Launch approval: launch-approval-setting ("…")`.
  - The accepted requirement *The recorded approval is owner direction for one handoff only* says the recorded approval is "authentic owner direction", and receiving sessions establish working state from it. That requirement is not modified. Neither is *Covered lifecycle handoffs launch a Paseo session only with owner approval*.
  - Implementation-fix route launches (a new Execute context) are also accepted under the setting, with no check that execution authority covers the fix.
  - For human-entry reviews, the accepted *Owner-requested delivery review … stops before correction routing* still requires owner approval before routing Change Execute.
  - The MODIFIED change-review scenario *Implementation is incomplete* drops the existing qualifier "unless already-qualified execution authority permits".
- **Suggested fix:**
  - Record the setting as a distinct non-owner approval source.
  - Modify the two governed-work requirements.
  - State that a placement launch approves only the launch, never the correction.
  - Restore the authority qualifier. A human-entry review must still stop before any fix-route launch that lacks mutation authority.
- **Permission:** none granted. Authority stops are preserved.

## Review Finding 5: A same-context review finding would be labelled as owner feedback

- **Severity:** Medium. Confidence: high.
- **Claim:** D3 passes a planning problem found by a same-context Change Review to the fresh planning session as `--feedback-file`. `composeLifecyclePacket` (`.openspec-kit/lib/session-handoff/paseo.mjs:34`) puts it under `## Owner feedback`. A Review Finding from the agent would then reach Stage 2 labelled as owner input, which breaks the source-preservation rule.
- **Suggested fix:** Carry the finding by reference to the checkpointed review record, or label the packet section by its actual source. Add a test.
- **Permission:** none granted.

## Review Finding 6: The "only Initiate references a source session" rule conflicts with work-session launches

- **Severity:** Medium. Confidence: high.
- **Claim:**
  - The ADDED governed-work requirement *Sessions never return to an earlier session* says only the Initiate continuation may reference a source session log.
  - But the accepted *Work transitions launch with owner-approved task text* requires a source-session reference in work packets, and `composeWorkPacket` includes one.
  - Task 1.4's test "over every entry's packet" leaves it unclear whether work packets are covered.
  - Roadmap rule 1 allows such references "by exception"; it does not restrict them to Initiate.
- **Suggested fix:** Limit the requirement to lifecycle handoff packets, or modify the work-transition requirement explicitly.
- **Permission:** none granted.

## Review Finding 7: The documentation inventory misses files and anchors, and some task paths are wrong

- **Severity:** Medium. Confidence: high.
- **Claim:** The Documentation Plan does not list every surface that links to anchors or content this change removes:
  - `.openspec-kit/docs/pi-integration-agent.md:57` (links `#local-reviewer-profile`)
  - `.openspec-kit/docs/openspec-integration.md:148`
  - `.openspec-kit/docs/documentation-management.md:88`
  - `.agents/skills/osgk-manage-documentation/SKILL.md:61`
  - the `docs/README.md:61` row "Configure isolated Stage 1 reviewers"

  Navigation is also incomplete: the standards index in `.openspec-kit/standards/workflow-rules.md:240-253` is not updated to list the new owner standard, `context-and-handoffs.md`.

  Task 5.1 names `docs/install-or-upgrade.md` and `docs/governance-confirmation.md`. Those files do not exist; the real ones are under `.openspec-kit/docs/`.

  Automated Evidence 1 checks links only in touched files, so it would not catch these broken links.
- **Suggested fix:**
  - Add these surfaces to the Documentation Plan and tasks.
  - Correct the paths in task 5.1.
  - Extend the link check to every file that links into changed anchors.
  - Register the new standard where standards are indexed.
- **Permission:** none granted.

## Review Finding 8: Some live checks may not run as specified in print mode

- **Severity:** Low-medium. Confidence: medium.
- **Claim:**
  - L11 (`always-ask`) needs a question and then a "scripted yes" in the same session. A single print-mode run ends at the question.
  - The follow-ups for rows 6 and 8 need a second session, but the stub `paseo` starts nothing. How each follow-up is started and judged is not defined.
  - Without that detail the runs may not be repeatable, or may quietly fall back to resuming the earlier session, which rule 1 forbids.
- **Suggested fix:** Specify the multi-turn mechanism for L11 and how follow-up runs are started from the stub log. Keep the recovery terms unchanged.
- **Permission:** none granted.

## Review Finding 9: Delta names and titles are inaccurate

- **Severity:** Low. Confidence: high.
- **Claim:**
  - A governed-work REMOVED migration note points to *Fixes are written where the review ran and implementation fixes return to execution*. No requirement has that name; the real ones are *Plan fixes are written where the review ran* and *Implementation fixes return to execution*.
  - Several MODIFIED titles keep wording the new body contradicts:
    - *Human entry always uses presided Stage 1…*
    - *External Stage 1 is prior work and explicit isolation runs once…*
    - *Every isolated reviewer follows…*
    - *…without performing review*
  - Repeated scenario names now differ in content: *Two isolated roles need model and reasoning selection* appears in both *Shared rules have one operational owner* and the MODIFIED *Other shared standards…*, and *Owner declines the launch* is duplicated. plan-review's accepted rule on repeated scenario names applies.
- **Suggested fix:** Correct the reference. Retitle through MODIFIED/REMOVED with renamed ADDED requirements where the meaning has changed, and reconcile the repeated scenario names.
- **Permission:** none granted.

## Review Finding 10: The helper's guarantee of the Stage 1 contract in external packets is dropped without being recorded

- **Severity:** Low. Confidence: medium.
- **Claim:**
  - The accepted *Every isolated reviewer follows the Stage 1 contract* has the helper insert the contract "so the presiding agent cannot omit or replace it".
  - The MODIFIED version and D2 move packet composition to the agent, for Roadmap and External packets only.
  - This weakens a safeguard. The design does not list it as an owner-confirmed consequence, unlike the loss of the Stage 1 sandbox.
- **Suggested fix:** Record it as a consequence and get owner confirmation, or keep an equivalent check.
- **Permission:** none granted.

---

## Limitations

- **Nothing was run.** With read-only tools and no shell, I could not run `openspec validate --strict`, the archive-applicability rehearsal (`openspec-archive-rehearsal.mjs`), the action-catalog `--check`, link checks, `node --test` or `./osgk-test`. Findings 1, 2 and 9 come from reading and searching the specs, not from tool output.
- **Checkpoint not verified.** I worked from the files in this worktree and did not confirm with Git that they match commit `2829abab`.
- **Accepted specs were not read in full.** They are very large (governed-work is about 7,000 lines), so I scanned them by requirement headings and searches for routing terms. There may be more conflicting requirements than those listed.
- **Skills and standards were not read in full.** For `.agents/skills/*` and `.openspec-kit/standards/*` I relied on searches, so the per-skill and per-standard reduction plan was not checked line by line.
- **Owner confirmation not checked.** I did not inspect the source Pi session (`01a147ba-…`), so the owner confirmations quoted in the proposal are taken as stated.
- **Roadmap read in part.** I read the item 3b section (about lines 170–320); later items were not checked for interactions beyond those references.
- **Live checks not run.** Whether the planned print-mode checks can actually be carried out is assessed from the design text only.
