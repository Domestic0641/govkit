# Delivery evidence

## Task 1.1 — Base qualification

Local and published `main` both resolve to `1f19e8915365af5de44aaa5270e8b1d4aee59fed` (`git ls-remote origin refs/heads/main`). This is also the merge base of reviewed checkpoint `877831c10b85ce5d06ba7474dc35fa97f4a5e62d`; no merge or rebase is needed. `openspec validate autonomous-recovery-and-plan-scoped-effect-grants --strict` passed with OpenSpec 1.14.1.

Admission: exact registered non-primary worktree and actual Paseo session placement passed; worktree clean. Other changes remain on separate branches: deferred review-routing has planning-only edits; completion work edits Operations and completion tooling, outside this delivery's write set. Evidence uses this pinned branch, not those unintegrated branches. No remote host or paid call is authorized or needed.

## Task 2.1 — Planning envelope

Applied design Decision 1's three standard edits verbatim apart from blockquote removal. `node --test tests/documentation-target-review.test.mjs`: 2 passed, including the confirmation-grant anchor. Rewrite comparison: candidate “List non-local effects in a bounded envelope” was rejected because it loses the approved definition (local delivery includes building, testing and recording). Retained the reviewed text for that precision; the execution path remains envelope → readiness → owner confirmation. No material divergence.

## Task 2.2 — Initiation confirmation

Applied Decision 1's initiation replacement, preserving the linked confirmation owner and stable-review prerequisite. Removed both contradictory no-execution clauses. Focused link tests: 2 passed; direct inspection confirms the old wording is absent. Rewrite candidate “Confirmation permits later execution” was rejected because it hides the envelope and stable-review condition; retained the precise reviewed sentence.

## Task 3.1 — Execute envelope grant

Applied Decision 2's entry and eligibility wording. The only remaining “is not a grant” sentence excludes checks, frames and prose outside the envelope. Focused documentation tests: 2 passed. Rewrite candidate “Use the approved envelope without asking” was rejected for omitting readiness, retries and outside-envelope routing; retained the exact approved wording and its pre-effect placement.

## Task 3.2 — Execute recovery

Applied Decision 3's stopping-cause bullet, step 4 and Stop and return replacement. Focused documentation tests: 2 passed. The ordered path remains correction → reassessment → safety exception or recorded escalation; existing proof-reset and same-obligation safeguards remain. Rewrite candidate “Retry twice, then escalate” was rejected because the allowance is a ceiling, local loops are different, and early stops remain mandatory. Retained the reviewed paragraphs for these distinctions.

## Task 3.3 — Shared recovery route

Applied Decision 3's shared escalation-route edits; focused documentation tests: 2 passed. Rewrite candidate “Escalate to the right workflow” was rejected because it hides the actual route and incident exception. Retained the reviewed rule naming Execute, Plan Review and the owner. Recovery remains the canonical owner of correction criteria; consumers retain only their routing consequence.

## Task 4.1 — Plan Review intake

Applied Decision 4's escalation intake, Change Review continuation, protected-meaning correction, Stage 1 envelope check and Stop and return edits. Documentation tests: 2 passed. Rewrite candidate “Correct mechanics automatically and start Execute” was rejected because it drops per-blocker history, recovery justification and authority checks; retained the reviewed passages. The extra envelope check sits immediately after recovery checks, before evidence reuse.

## Task 4.2 — Launch routes

Applied Decision 4's approval-source and route replacements. Documentation tests: 2 passed. Helper code and model configuration unchanged. Rewrite candidate “Plan confirmation covers all launches” was rejected because it incorrectly generalizes beyond this plan's Execute/Plan Review transitions. Retained the exact approval scope and the always-ask exception; only wrapping differs from the draft.

## Task 5.1 — Specification coverage

Compared all four delivered delta capabilities with Decisions 1–4: execution entry, per-blocker correction and early-stop rules, safety exception, readiness, escalation record/launch, confirmation authority, Plan Review intake/history/corrections/envelope checks, and fresh-session routes are present in their named owners. Decision 6's unchanged-compatible owners retain reassessment without another agent, same-obligation replacement, exceptional-discovery classification, consolidated authority requests, helper-only launches, finite-recovery checks and Change Review Stage 2 routing. Model-role configuration is unchanged and matches Decision 5. Accepted specs remain untouched; deltas are present (no skip-specs claim).

Minimum sufficient implementation: applied the reviewed procedural text directly; no helper, state, counter, configuration or test apparatus added. Removing the envelope or readiness rule would omit approved behavior. Rewrite targets are reconciled in the individual task entries; preserved draft wording is deliberate, not evidence of behavioral compliance.

## Automated Evidence 1: Structure and no regressions

- `./osgk-test`: 89 passed, none failed or skipped.
- `./osgk-test --integration`: 201 passed, 2 platform skips, one file failed before tests because this worktree lacked `@earendil-works/pi-coding-agent`. All other integration files passed.
- Recovery cause: absent declared local dependencies, not a delivered-rule defect. Installed cached dependencies with `npm install --offline --ignore-scripts --package-lock=false --no-audit --no-fund` (128 packages; no network, scripts or lockfile). New approach: rerun only the affected file after dependency preparation, rather than repeat the whole expensive suite. `node --test tests/agent-action-runtime.test.mjs`: all 114 tests passed. Together these runs cover the integration inventory; no full-suite rerun claimed.
- Strict OpenSpec validation passed (1.14.1); `git diff --check` clean. Scoped `git diff --stat` lists only seven planned instruction files and this change's ledger; new evidence paths checked separately with `git status --short`. No accepted spec, generated skill, helper or configuration edits.

Limitation: structural and fixture checks do not prove agents follow the new rules or quantify reduced owner burden. Human Acceptance 1 remains pending independent Change Review.

## Automated Evidence 2: Replay of the 2026-10-19 control returns

Classified all 173 entries in [the replay](evidence/replay.md): 22 removed, 135 remain (including 75 other/completed-work records), 16 undetermined. No owner replies, original logs, paid calls or remote hosts used. No retry is simulated because checked causes and new approaches cannot be established from reasons alone. Each row names its deciding rule and always-ask consequence. This single-agent desk classification is not causal or behavioral proof. Review-permission stops and manual-launch fallbacks are not counted, so “22 removed” is not a net measured benefit.

Rewrite reconciliation for the replay: candidate “22 interruptions eliminated” was rejected because it falsely implies measured outcomes and known grants. Retained conditional “removed” with explicit authority and evidence limitations; table identifiers and quoted recorded reasons remain unchanged.

## Execute checkpoint and frozen handoff

Run: owner-invoked Execute, Paseo session `0859e420-a4af-4a73-a90c-841daaea659c`. Source mutation owner: Change Execute. No working commit existed for this run; selected first exact-path `execute: deliver plan-scoped grants and autonomous recovery` checkpoint, preserving relied-upon reviewed plan `877831c10b85ce5d06ba7474dc35fa97f4a5e62d` and immutable base `1f19e8915365af5de44aaa5270e8b1d4aee59fed`.

Completed labels: 1.1, 2.1, 2.2, 3.1, 3.2, 3.3, 4.1, 4.2, 5.1, 6.1, 6.2. Changed surfaces: the seven instruction paths in design Decisions 1–4, this change's tasks/evidence and replay. Effects: plan-level grants, readiness planning, recovery/escalation and launch routes. No executable implementation, accepted specs, model config, generated skill, roadmap, deployment or host change. Evidence depends on pinned plan/deltas, these instruction bytes, existing test inventory and cached declared dependencies. Earlier plan review remains origin evidence, not delivery review.

Limitations: no live agent-behavior experiment; replay is conditional and single-agent; integration used an initial broad run plus the repaired dependency-specific file rerun, with 2 platform skips. Human Acceptance 1 pending. Remaining delivery tasks: none; blocked delivery tasks: none. Automatic receiving owner: Change Review Preflight, which selects coverage, Stage 1 and reviewer independently. No publication required for local review reliance under balanced policy.

## Change Review continuation

Round 1 Preflight and its permission stop are recorded in [findings.md](findings.md). Isolated first-delivery review is required, but the plan excludes paid model calls. No reviewer was dispatched; no independent review or acceptance is claimed.

Owner-facing rewrite reconciliation: replaced “review authority conflict requires envelope expansion” with “The plan excludes paid model calls; may I run one isolated review?” because the latter states the actual action and limit. Kept the delivery checkpoint, pending review, model pair and no-launch condition intact.

## Change Review Round 1 result

The owner approved one isolated review; it completed with matching requested/observed Opus 5.5 low, clean repository post-check and successful cleanup. [findings.md](findings.md) owns the configuration, result, three findings, limitations and Stage 2 routing. Possible plan defects RF1/RF2 require Plan Review Stage 2; RF3 limits the replay benefit claim. No independent pass or Human Acceptance is claimed. A fresh planner launch remains outside the completed one-review grant.

Owner-facing rewrite reconciliation: changed “two plan defects reached delivery” to “two possible plan defects need Plan Review assessment” to preserve Change Review's routing boundary. Replaced an abstract authority explanation with the concrete choice to approve one planner launch or use the frozen manual handoff. Finding identities, model pair, no-edit boundary and pending acceptance are preserved.

## Task 7.1 — Safety escalation correction

Applied revised Decision 3 to Execute step 4 and Recovery's escalation route. Execute stops affected work at once without retry, marks the safety escalation and sends it to Plan Review; its Stop and return section agrees. Inspection found no remaining direct-owner safety route in either delivered owner. `node --test tests/documentation-target-review.test.mjs`: 2 passed.

Same-context rewrite targets: Execute step 4 and Recovery's route paragraph, for executing agents. Candidate “Send safety issues to Plan Review immediately” drops the no-retry rule, evidence and Plan Review's options; retained the approved detailed wording after comparison. The local route belongs at the failure decision; no structural move or additional consumer is needed. Minimum implementation is the two paragraph replacements, with no new mechanism.

## Task 7.2 — Plan Review safety assessment

Applied Decision 4's safety-escalation sentences at Stage 2 intake: assess first, record a non-safety classification, safely correct within protected meaning or promptly return the real unfixable issue with evidence without spending cycles. Documentation link tests: 2 passed. Rewrite target: this added intake passage, for presiding review agents. Candidate “Review safety before retrying” loses the classification record, protected-meaning boundary and prompt owner route; retained the approved wording after comparison. Intake is the point of need; no duplicated procedure or new mechanism was added.

## Task 7.3 — Lifecycle launches outside the envelope

Applied Decision 1's paragraph in Structure delivery tasks, immediately after envelope coverage and before readiness. Delivery-made model calls remain envelope effects; kit workflow launches and isolated reviews retain their own confirmed launch authority and reviewer-selection gates. Documentation link tests: 2 passed, including the section anchor. Rewrite target: added planning paragraph, for planning and reviewing agents. Candidate “Lifecycle calls need no envelope approval” loses the distinction from delivery-made calls and the separate authority gates; retained the approved concrete examples and boundaries after comparison. The planning standard remains the canonical owner; no helper or configuration change.

## Task 7.4 — Replay limitation

Added the omitted-stop limitation to the replay method and Automated Evidence 2. All 173 classification rows and counts remain unchanged (compared with the reviewed checkpoint). Rewrite targets: both limitation sentences, for the owner and reviewers interpreting the tally. Replaced candidate “The replay omits some costs” with the concrete sentence naming review-permission stops, manual-launch fallbacks and the non-net nature of “22 removed”; no benefit or causal claim is added. Table identifiers and historical reasons were not rewritten.

## Task 7.5 — Revised delivery verification and frozen handoff

Automated Evidence 1 affected rerun: `node --test tests/documentation-target-review.test.mjs` (2 passed), OpenSpec 1.14.1 strict validation (valid), `git diff --check` (clean). Scoped diff contains only four planned instruction files plus this change's evidence, replay and tasks. No executable changed; the earlier fast/integration results and dependency-specific rerun remain applicable with their recorded platform limitations. Automated Evidence 2 retains all row classifications and now states the omitted-stop limitation.

Rechecked task 5.1 against revised deltas: Execute's no-retry safety escalation, Plan Review's first safety assessment and prompt owner return when no safe in-meaning fix exists, and initiation's lifecycle-call exclusion are delivered at the exact Decision 1/3/4 locations. Other delta requirements and Decision 6's unchanged-compatible owners are unaffected; accepted specs remain untouched. No skip-specs classification applies. Direct comparison supports instruction fidelity, not live agent compliance or net owner-burden reduction.

Run `e3ebb084-c1ed-4746-a8e2-717cae9ab670`: successor of relied-upon plan checkpoint `db68fe8a710ff774679504385ec53ed7b99c8656`, immutable base `1f19e8915365af5de44aaa5270e8b1d4aee59fed`. No overlap or unexpected dirt; other change worktrees remain untouched. Completed 7.1–7.5, remaining none, blocked none. Frozen scope: Execute safety paragraph, Plan Review intake, Recovery route, Planning envelope paragraph, replay limitation and this ledger/evidence. Preserved: prior delivery and review history, all replay rows, helper/configuration/tests and unrelated rules. Invalidated: earlier direct-owner safety route and interpretation of 22 removed as net benefit; replaced by revised instructions and explicit limitation. No remote or production effects. Minimum sufficient correction is the reviewed paragraph edits, not new state or apparatus.

Rewrite reconciliation for this evidence entry: replaced candidate “All behavior verified” with the bounded instruction-fidelity claim above; command results, reuse basis and live-behavior limitations remain explicit. Task entries 7.1–7.4 reconcile every delivered writing target. Automatic next owner is Change Review Preflight; Execute does not select review scope or mode.

## Change Review Round 2

[findings.md](findings.md) owns the bounded context-integrated review of delivery `8edfcf64`, resolution of RF1–RF3, archive applicability comparison and pending Human Acceptance 1. Focused documentation tests: 2 passed; strict validation valid; diff whitespace clean. Prior broad suites remain applicable with recorded limitations. No live agent compliance or measured net owner-burden reduction is claimed.

Review-owned writing targets: Round 2 findings, this evidence entry and the acceptance request. Same-context rewrite changed candidate “The autonomy improvement passed” to “The instruction corrections passed review; accept the rules and conditional replay?” to distinguish delivered instruction fidelity from unmeasured benefit. Findings retain exact checkpoints, coverage, dispositions, evidence limits and pending acceptance. Review entry is ordered Preflight → inspection → proof → disposition → acceptance; record metadata is not acceptance evidence. No unresolved wording ambiguity.

## Human Acceptance 1: Owner accepts the rules and the replay

Passed. After stable Change Review Round 2 and the explicit acceptance request, the owner replied “ha approvea nd complete.” This accepts the revised rules and conditional replay with the stated limitation that “22 removed” is not a net measured benefit. Accepted substantive delivery: `8edfcf64`; review record checkpoint: `03315cb2`. The same message authorizes Change Complete, not a fresh-session launch, publication bypass or any waiver. Real-use agent compliance and measured net benefit remain unproven, as presented.

Acceptance-record checkpoint: preserve relied-upon `03315cb2`; one linked record-only successor with the existing Execute prefix/message, exact path evidence.md. Completion session offer uses the configured worker/default pair, Pi `openai-codex/gpt-6.1-sol`, low. Same-context rewrite of the owner-facing offer replaces “Approve completion?” with “Launch the completion session?” to avoid requesting the already-granted completion authority again; model, archive/integration purpose and separate launch boundary are retained.

## Launch-policy audit and correction authority

Owner directed “ok update plan + execute” after the audit. [findings.md](findings.md), Review Finding 4, preserves the exact affected instructions, required correction, intentional exceptions and Plan Review handoff. This supersedes only the interpretation in the Human Acceptance 1 entry that completion direction could not authorize launch: default-tier `ask-on-escalation` requires no separate yes. Earlier acceptance and its substantive checkpoint remain historical facts; no acceptance of future corrections is inferred.

Same-context rewrite targets: RF4 handoff and source launch statement, for the receiving planner and owner. Replaced “remove launch approvals” with “apply the configured policy first” to preserve higher-tier, always-ask, external-only and non-lifecycle safeguards. Exact owner words, file locators, unknown interrupted-launch outcome and review ownership remain. Record-only successor preserves `56d5e9e5`; no delivery edits here.

## Task 8.1 — Policy-first lifecycle launches

Applied design Decision 7 to Harness Workspaces' launch entry and approval step, and Change Review's post-acceptance consumer. Owner-approved workflow transitions supply launch provenance; default-tier ask-on-escalation does not ask again. Acceptance alone still does not authorize completion. Model roles, always-ask, higher-tier escalation, always-external, missing/invalid pairs, placement, unmapped work sessions and direct paseo run rules remain unchanged. No helper, runtime or configuration change.

Re-read Execute, Initiate, Plan Review, Change Complete and workflow-rules launch instructions: none asks for a launch yes beyond the configured policy. Initiate's explicit always-ask question and Execute's always-ask/manual fallback are intentional. No additional passage needed correction. Focused documentation tests: 2 passed; git diff --check clean.

Same-context rewrite targets: the Harness launch-entry paragraph and approval step, and Change Review's completion bullet, for agents deciding whether to launch. Tried “Launch approved transitions without asking again”; rejected it because it drops the default-tier/policy conditions. Retained Decision 7's precise wording, with wrapping only. Execution order is policy → authority source → pair/placement → helper; shared policy stays in Harness Workspaces and the consumer links to it. Minimum sufficient implementation is these three passages, with no new mechanism.

## Task 8.2 — Verification and acceptance-history correction

Automated Evidence 1 affected rerun: `node --test tests/documentation-target-review.test.mjs` (2 passed), `openspec validate autonomous-recovery-and-plan-scoped-effect-grants --strict` (OpenSpec 1.14.1, valid), `git diff --check` (clean), scoped `git diff --stat` (only the two Decision 7 instruction files and change-local tasks/evidence). No executable file changed: earlier full-suite results, dependency-specific rerun and platform limitations remain applicable. Automated Evidence 2 and its 173 classifications remain unchanged.

Governed-work delta recheck: policy-first entry and transition approval now cover the approved-completion scenario; acceptance without completion direction grants no completion authority and uses the shared offer route. Initiate-to-Plan Review, Execute escalation/resumption, always-ask and same-session Change Review routes are preserved. Decision 7 delivered without material divergence; accepted specifications remain untouched.

Human Acceptance 1 historical correction (append only): the owner's “ha approvea nd complete” did authorize the completion transition and its default-tier launch under the observed ask-on-escalation policy. The separate launch question described in the earlier acceptance entry was assistant interpretation error, not missing owner authority. This corrects that interpretation without changing the historical acceptance of delivery `8edfcf64` or accepting these new bytes. Only Decision 7's affected acceptance claims await Change Review and owner reassessment. The interrupted completion launch was not retried; its outcome is not inferred.

Rewrite targets: this proof entry and historical correction, for the owner and receiving review. Replaced candidate “Acceptance remains passed” with the checkpoint-specific distinction above to avoid accepting future bytes. Preserved quoted owner words, historical record, policy conditions and unknown launch outcome. The task 8.1 reconciliation covers both instruction targets.

Execute frozen handoff: completed tasks 8.1 and 8.2 / Review Finding 4 delivery, successor of relied-upon reviewed plan `c2259fe21906a0d0ca78ae32496951a3346d34bd`; prior accepted delivery `8edfcf64` preserved. Exact paths: Change Review skill, Harness Workspaces standard, this evidence record and tasks. Direct effect: approved lifecycle transition supplies policy-qualified launch provenance instead of an unnecessary second question. Invalidated: unconditional offer/question interpretation and future applicability of acceptance to affected launch-policy claims. Preserved: all earlier tasks, proof, replay, acceptance history, runtime/configuration and intentional launch safeguards. Dependencies: Decision 7, round 7 review, RF4 and the unchanged model-role/helper contract. Limit: instruction fidelity, not live agent compliance. No overlap or unexpected dirt; no Windows, publication, completion or paid call. Remaining tasks none; blocked none. Automatic next owner: Change Review Preflight in this session.

## Change Review Round 3 — Affected acceptance pending

[findings.md](findings.md) owns the automatic bounded context-integrated review of `64e7eb74` and resolution of Review Finding 4. Focused documentation tests: 2 passed; OpenSpec 1.14.1 strict validation valid; whitespace clean. Earlier evidence remains applicable with its limitations. Only Decision 7's affected Human Acceptance 1 claims require owner reassessment; no acceptance of new bytes, live compliance or net benefit is inferred.

Review writing targets: Round 3 findings, this reference and owner acceptance request. Same-context rewrite replaced candidate “Accept the change again?” with “Accept the Decision 7 launch-policy correction?” to avoid reopening unaffected acceptance. The request explains transition approval, redundant-question removal and completion's separate authority. Record text retains exact checkpoints, bounded coverage, evidence limitations and the no-retry restriction. No unresolved wording ambiguity. Substantially retained the findings' structured proof and scope because shortening to “review passed” would hide those limits.

## Supplemental Decision 7 live-model decision test

Owner approved the exact three-scenario read-only work prompt and low reasoning. Helper launched session `895dd520-55ad-4fe0-97f5-e29da5bf6515` in workspace `wks_ce381359cedcd37c`; requested and inspected identity: Pi, `openrouter/deepseek/deepseek-v4.1-flash`, low. One start; packet delivered; session reached idle. Its report inspected delivered instructions at `0d49149b` and selected all three expected decisions: approved completion under ask-on-escalation launches without another question; always-ask waits for an explicit launch yes after stating the pair; acceptance without completion approval offers but does not launch. Repository remained clean. No completion launch, Windows action or publication occurred in the test.

This is one live model's prompted decision report, not an actual completion-launch execution, repeated-trial reliability result, independent lifecycle review or measured net-benefit proof. The prompt explicitly named the three policy conditions; no blind or baseline comparison was performed. Session output is available through the named Paseo session. Earlier structural evidence and replay limitations remain unchanged.

## Human Acceptance 1 — Decision 7 affected claims accepted

Passed for the affected Decision 7 claims. After Change Review Round 3 and disclosure of the supplemental test's three expected decisions and its limits, the owner replied “ok i approve. please complete.” This accepts substantive delivery `64e7eb74`, with review/record checkpoint `0d49149b`, and authorizes Change Complete. Unaffected acceptance of `8edfcf64` and its conditional replay remains preserved. Actual completion-launch execution, repeat-run reliability, live agent compliance beyond the reported decisions and measured net owner-burden reduction remain unproven. No prerequisite was waived.

The same owner direction supplies provenance for a newly authorized completion handoff under the configured default-tier ask-on-escalation policy. It is not a retry of the earlier interrupted completion launch. Receiving Change Complete must independently qualify all completion, integration, publication and cleanup gates; no publication bypass or Windows grant is inferred.

Same-context rewrite targets: supplemental-test evidence, affected acceptance result and completion handoff explanation. Replaced candidate “Live tests prove the fix works” with the bounded one-session decision-report claim above; replaced “retry completion” with “newly authorized completion handoff” to preserve the unknown interrupted outcome. Exact owner words, checkpoints, model identity, three decisions, evidence limits and receiving-workflow safeguards remain unchanged. No unresolved wording ambiguity.

## Change Complete — admission, archive and integration preparation

Run: completion session `bc51c0d2-24d5-4172-a753-618c350e1346`, workspace `wks_ce381359cedcd37c`, canonical branch and registered non-primary worktree. Actual startup cwd and PASEO_AGENT_CWD match. Accepted record A and pre-archive source P: `26983292fd08450b4aece0806b0d9f48116b3f18`; substantive delivery `64e7eb74`, Round 3 review and explicit affected Human Acceptance 1 above. Owner authorized this new completion handoff, not a retry. No waived prerequisite or Windows operation.

Fresh OpenSpec preflight: healthy exact shared `@fission-ai/openspec@1.14.1`, correct schema/root and placement. Status planning complete; Apply 18/18 complete; strict change validation valid. Automated Evidence 1 and 2 have terminal results above with disclosed platform/dependency/replay limitations. Human Acceptance 1 is passed for unaffected and affected claims at their named checkpoints. Review has no unresolved blocker; no acceptance inferred from diagnostics. Dependency on deferred 3b was explicitly removed. No used improvement packets or packet effects; complete inherited history changes no improvement or roadmap paths.

Qualified T: local and freshly observed origin/main `1f19e8915365af5de44aaa5270e8b1d4aee59fed`. Unique origin fetch/push endpoint: Domestic0641/openspec-governance-kit; complete head mapping. Balanced publication policy applies. Effective GitHub policy report: direct-eligible, no active rules, unprotected main, merge commits compatible. Recheck before integration. Intended M has parents T then C; C will be the completion-only descendant of A. Other active worktrees remain separate and unchanged. Primary checkout has unrelated untracked `.osgk/model-roles.yaml` and two `dist/` release archives; no tracked dirt, no collision with completion paths; preserve them. No completion recovery tip found.

Archive applicability: compared all MODIFIED requirement/scenario sets in four deltas against accepted counterparts, including the renamed execution correction requirement. Existing applicable scenarios retained; grant, continuation and escalation consequences are explicit reviewed replacements. No requirement retirement, capability deletion, note loss or skip_specs decision. Strict validator and rehearsal agree.

Links: no incoming repository reference or executable dependency to the retiring active-change path outside this change. Internal relative links remain valid after the move. Precomputed outbound rewrite: eight design.md destinations `../../../.openspec-kit/` become `../../../../.openspec-kit/`. The quoted Decision 1 `recovery.md` example is text for its target standard, not a change-local dependency; preserve it. An initial count assertion expected nine and refused without a write; verified actual count eight and applied only that prefix change. Archived Markdown destinations checked and resolve, excluding that intentional target-file example. No unsupported affected link syntax or external/fragment rewrite.

Standalone origin: no exact roadmap item and no Done-status write. Historical/prospective roadmap and packet effects: none. One-time strategy read at published T identifies material pending reconciliation for `owner-configured-models-toward-automated-lifecycle-handoffs`: its sequence still puts deferred 3b first and 3d describes retry/escalation criteria that must distinguish this accepted bounded recovery from future stronger-model escalation. Proposed separate Roadmap Develop scope: reconcile those boundaries and deferred sequencing with accepted delivery, preserving profile/provenance non-goals; no strategy edits in C. Owner's plan explicitly deferred roadmap revision; separate strategy confirmation/publication remain required.

Practice archive command: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change autonomous-recovery-and-plan-scoped-effect-grants --target-ref 1f19e8915365af5de44aaa5270e8b1d4aee59fed --json`. Passed without normalization or preserved-evidence exceptions. Exact raw diagnostics:

```json
{
  "source": "26983292fd08450b4aece0806b0d9f48116b3f18",
  "target": "1f19e8915365af5de44aaa5270e8b1d4aee59fed",
  "tree": "ff46b66200b1c0de33dbd3d0a75cae9261099342",
  "checks": [
    {
      "name": "synchronized-specs",
      "status": 0,
      "stdout": "",
      "stderr": ""
    },
    {
      "name": "prospective-integration",
      "status": 0,
      "stdout": "",
      "stderr": ""
    }
  ],
  "findings": [],
  "proofs": []
}
```

Pinned real archive called exactly once with `archive autonomous-recovery-and-plan-scoped-effect-grants --json --yes`: success, specsUpdated true; 14 added, 10 modified, zero removed, one renamed. Actual archive: `openspec/changes/archive/2026-10-20-autonomous-recovery-and-plan-scoped-effect-grants/`. Active path absent; one archive destination present. Immediate compare-synced against the saved passing rehearsal: passed, paths empty, detail null, before any link or evidence edit. No warnings, recovery checkpoint, divergence or spec-output correction. Verified four spec changes and archive payload; unaffected captured outputs preserved. Strict specs validation: 24 passed, zero failed. Focused documentation tests: 2 passed; generator --check passed; ordinary git diff --check clean. Broad delivery suites reused because completion changes no executable implementation or its assumptions.

Checkpoint selection: first completion-owned commit, prefix `complete:`, message `complete: archive autonomous-recovery-and-plan-scoped-effect-grants`; preserve relied-upon A and all predecessors. Exact paths: retiring active directory, actual archive directory, and four accepted `openspec/specs/{change-execution,change-initiation,governed-work,plan-review}/spec.md` files only. No other implementation, strategy, packet or configuration write. Final-tree checker and fresh integration guards must pass before M/publication. Integration, publication and cleanup results are not yet claimed; actual refs and command reports establish those later results without a post-publication successor.

Writing reconciliation: completion evidence and owner-facing completion explanation were simplified from “all guards passed” to named observations and remaining operations. Exact commands, provenance, evidence limits, A/T identities, unrelated dirt, retained-workspace requirement and separate strategy ownership remain. No protected meaning changed.

Final-tree validation: the first checkTree call supplied a tree object where its commit parameter requires a commit; Git returned an empty-path merge-conflict diagnostic (no real conflict was established). Corrected the invocation, not repository content: created a temporary commit with parent A in an external quarantined object directory and checked that commit. Result passed; synchronized-specs and prospective-integration raw statuses both zero, empty stdout/stderr, no findings/proofs. Quarantine removed. Repeat against committed C before integration. This known invocation error changed no accepted truth and required no merge or resolution.
