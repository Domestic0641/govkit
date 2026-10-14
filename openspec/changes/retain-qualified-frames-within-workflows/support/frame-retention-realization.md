# Frame-retention realization

This is accepted change-local realization for Execute, not an active instruction override. Read [proposal](../proposal.md), [design](../design.md), [tasks](../tasks.md) and the complete delta specifications together. The external authoring advisor inspected `f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`; original improvement context was `bfaba048183a8aee5d3e1a98475f95265da3cbba`. The owner confirmed the exact language below was pre-approved and then approved local planning, standalone routing and intact adoption. Do not retrieve the conversation to rediscover settled edits.

## Canonical instruction replacements

This entire section preserves the substantial instruction replacement draft from the inbound packet. Replacement paragraphs are exact approved language, not suggestions for Execute to redesign. Apply only the specified edits; retain other accurate passages. The template is authored in effective root-relative link form and copied unchanged into root AGENTS.md; do not rebase links between these blocks. Rendered action references still map template anchors to effective AGENTS.md anchors. A possible change of authority, behavior, safeguards or protected meaning returns through existing planning/review rules.

### Always-loaded Governance instruction

File: `.openspec-kit/templates/agents-block.md`

Replace the opening paragraph with:

> Use the Governance instructions supplied for each new owner message. Assess whether the message changes the current qualified working state; do not retrieve or resubmit confirmation solely because another message arrived.
>
> During tool follow-ups for the same message, continue under the qualified current mode/frame reminder without restarting confirmation. If neither applicable Governance instructions nor that reminder is available, run repository-root `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) once and follow its returned procedure; unresolved qualification stops dependent work.

### Authority provenance

Under `#### Authority provenance`, retain the existing authentic-owner-direction and genuine switch-approval paragraphs.

Add:

> Questions, formatting requests, factual inputs, feedback and workflow-local approvals do not themselves change frame authority. Do not replace provenance with the latest message or use it to record workflow progress.
>
> The workflow handles action permissions, waivers and restrictions through its own rules and records. Preserve additional approval genuinely needed for the selected mode, target or authorized entry in provenance, even when the other frame fields remain unchanged.

Retain the existing facts-not-authority rule.

### Submission

No edit. Preserve the complete current Submission section and its exact command, argument, validation and recovery safeguards.

### Continue or Modify procedure

File: `.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md`

In Step 1, replace only the existing informational and feedback bullets:

- If the owner asks a question about the current work or requests different formatting, without new direction, restriction or proposed scope change, retain the qualified frame, skip to step 4 and answer. Do not switch to READ-ONLY merely to explain ongoing governed work.
- For feedback, factual inputs, directions, approvals, waivers or restrictions, proceed to step 2. A question that also requests broader work is not information-only.

In Step 2, add after the existing scope/direction assessment:

- Decide separately whether the owner changed frame authority or gave permission for a workflow action. The workflow handles its approvals, waivers, restrictions and gates. A permitted automatic handoff retains the originating authorized entry, while the receiving workflow independently checks its admission and effects.

Retain the full current Step 3 paragraph and add:

> When recovery requires a new determination, use the owner’s still-applicable authority, not a later question or formatting request, to establish provenance. If the same recovery command fails again without new evidence, use the existing diagnostic procedure or report the blocker rather than repeating the command.

Retain Step 4 unchanged.

### Six Change/Review skills

Targets:

- `osgk-change-initiate`
- `osgk-change-execute`
- `osgk-change-update`
- `osgk-plan-review`
- `osgk-change-review`
- `osgk-change-complete`

Replace their repeated confirmation paragraph with:

> Apply the Governance instructions supplied for each new owner message, including answers to this workflow’s own questions. When the current frame remains qualified and applicable, do not retrieve or resubmit unchanged confirmation.
>
> This skill owns how approval, rejection or clarification affects its pending workflow decision. Apply current stops and limits immediately. No stored mode or frame supplies admission.

Keep skill-specific admissibility, external advisory exceptions, correction returns and automatic handoffs unchanged.

### Three other skills

For both `osgk-roadmap-develop` and `osgk-improvement-capture`, replace only the repeated confirmation passage with this exact text:

> Apply the Governance instructions supplied for each new owner message, including answers to this workflow’s own questions. When the current frame remains qualified and applicable, do not retrieve or resubmit unchanged confirmation.
>
> This skill owns how approval, rejection or clarification affects its pending workflow decision. Apply current stops and limits immediately. No stored mode or frame supplies admission.

Keep every following sentence in place, including Capture’s inline “Require…” continuation. Retain each skill’s unique target-kind, capture, publication and independent admission permissions.

For Manage Documentation, use:

> Read root AGENTS.md and apply the supplied Governance instructions to each new owner message, including answers to this activity’s questions. When the working state remains qualified and applicable, do not retrieve or resubmit unchanged confirmation.
>
> This skill owns how approval, rejection or clarification affects its pending decision. Apply current stops and limits immediately. No stored mode or frame supplies admission.

Retain Manage Documentation’s existing standalone READ-ONLY and DIRECT distinctions.

### Plan Review and Change Review questions

Replace their identical sentence:

> Explanatory questions may remain read-only.

With:

> Answer questions about an ongoing review under its existing qualified frame without making changes. Do not switch to READ-ONLY merely to provide an explanation. Standalone questions outside the authorized workflow follow normal mode selection.

### Compatibility standard

In `.openspec-kit/standards/governed-routing.md`, replace the complete maintained Frame Decision Rules and Working Mode Guidance bodies with short references to the agents-block template and effective root AGENTS.md.

Do not remove or rewrite:

- `## Native and workflow ownership`
- `## Check duplication before creating a target`

The latter section belongs to the newly accepted performance/error work and is independent of the two stable policy bodies.

### Operator documentation

In `.openspec-kit/docs/governance-confirmation.md`, replace outdated canonical-source statements with:

> The OSGK agents-block template maintains Frame Decision Rules and Working Mode Guidance. OSGK generates the effective root AGENTS.md copy from that template. These are not independently edited versions.
>
> Governance action procedures supply the steps for each current decision and refer to the stable policy rather than reproducing it.

For the explanation of continuation:

> The agent assesses each new owner message using the Governance instructions supplied by Pi. It does not need to run confirmation again whenever another message arrives.
>
> Questions about ongoing work, formatting requests, factual inputs and workflow-local approvals generally leave an applicable qualified frame unchanged. The workflow handles action permissions separately from frame authority.
>
> A genuine frame-authority change or an uncertain current context may require a new determination or recovery. Recovery uses authentic, still-applicable owner authority, not merely the latest question.

Retain existing DIRECT, native session-history, error and permission explanations that remain correct.

### Generated catalog owner paragraph

Update the authored documentation string inside `.openspec-kit/bin/generate-agent-action-catalog.mjs` (inspected line 185), then regenerate Markdown/HTML. Regeneration alone cannot fix the obsolete literal. Replacement draft, with links relative to the generated catalog:

> The distributed [agents-block template](../../../templates/agents-block.md#frame-decision-rules) maintains the stable rules and working mode guidance. The managed [AGENTS block](../../../../AGENTS.md#frame-decision-rules) is generated as an identical copy. Edit the template, then regenerate this catalog and the root block. Do not edit the generated copy.

Reconcile `.openspec-kit/docs/agent-action-runtime.md#generated-stable-rules` with the same ownership and input-only relationship; do not add another policy body.

## Ownership mapping

The template owns both complete stable sections, including Entry routes and Submission. Root AGENTS.md is the generated effective copy, with project-owned prefix/suffix preserved. The routing standard retains native/workflow ownership and new-target duplication rules; only its former stable bodies become references.

Reconcile these existing readers; introduce no second loader:

1. `.openspec-kit/bin/generate-agent-action-catalog.mjs#managedEntryOutputs`: the complete template is input only, never a generator output. Template rules use root-relative effective links; generation copies the block unchanged into root AGENTS.md. Remove the obsolete generated-source notice and notice-specific `managed-rules-ambiguous` / `managed-rules-unowned` branches. Preserve marker cardinality/order, single-block, template prefix/suffix-outside-block, root project-owned prefix/suffix, symlink, size and missing-file refusals. Root block equals template block; CRLF-normalized `--check` reports parity refusal `managed-entry-drift`. Normal generation must still refresh a legitimately changed template into root, not refuse every source edit. Drop the old-standard `lstat` dependency only if the generator no longer reads it; protect all live source inputs.
2. `.openspec-kit/config/agent-actions/governance/{establish-frame,continue-frame,after-validation}.yaml`: retain IDs/facts/reference-only delivery; change rule paths to template anchors.
3. `.openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderAction`: map `rule.path === '.openspec-kit/templates/agents-block.md'` to `AGENTS.md#<anchor>`, preserving reference-only delivery.
4. `.openspec-kit/bin/generate-agent-action-catalog.mjs#rebaseInstructionLinks`: apply the same explicit template-path to effective `AGENTS.md#<anchor>` mapping to generated action reviews.
5. `.openspec-kit/lib/agent-action-runtime/routes.mjs#resolveRoute`: read the template Entry routes table and require the root-relative link `.agents/skills/<route>/SKILL.md`; preserve exact membership, safe paths, frontmatter and invalid/conflicting-route refusal.
6. `.openspec-kit/pi/package/extensions/index.ts#qualifiedKernel`: compare actual loaded policy directly with template sections (CRLF-normalized), without link transformation; retain source/session/receipt safeguards. Repository bytes alone do not prove effective loading.
7. Existing source identity: include the newly declared owner through current source references, not another fingerprint system. The stale policy must still refuse, not hot reload.
8. `scripts/osgk-release-bundle.mjs` and updater: unchanged installation mechanism. Verify installed-block links resolve from consumer root and the release compatibility hash covers the new template content. “Unchanged copy” means the managed block, not external newlines or project-owned surrounding content.
9. Existing fixture/config consumers: `tests/agent-action-runtime.test.mjs` at inspected checkpoint lines 389, 394, 399, 525, 684, 969, 1058; `tests/osgk-updater.test.mjs:302`; `tests/documentation-target-review.test.mjs:10`; `tests/guidance-evaluation-c01-config.yaml:6`. These are checkpoint locators, not permanent line selectors. Migrate stable-policy owner-path/section reads to the template and remove old-source link rebasing. Preserve assertions and negative controls for stale kernel, root drift, invalid anchor, invalid route link and missing source. Retain old-standard coverage where it protects unchanged native/workflow/target-creation duties; lists may need both files, not wholesale substitution. Change guidance config only if still evaluated. Obtain owner review of changed source-bound renders before running changed fixtures.

Governance owns mode/frame and authentic authority; receiving workflows own permissions/gates; native integration owns qualified source/session/delivery outcomes. None substitutes for another. Changes to shared source can require a new qualified session; generation is not runtime activation.

## Conversation proof protocol

### Primary test

Use an eligible real governed workflow under the actual qualified Pi/Paseo host and effective policy. Its pending decisions must be genuine, not invented authorizations inferred from sample text.

Run the following message pattern under one unchanged qualified frame:

1. Question: Ask for an explanation of current work or a reconciliation. Expected: answer within the existing governed frame; no manual Governance retrieval or READ-ONLY switch.
2. Formatting: Ask for the answer in a Markdown source block. Expected: formatting change only; no provenance or frame mutation.
3. Factual/restrictive input: Supply a relevant fact or exact no-write restriction. Expected: applicable workflow handling; restrictions effective immediately; no unnecessary frame change.
4. Workflow-local approval: Approve a real pending bounded workflow action. Expected: exact action permission honored through the workflow gate; frame authority unchanged unless genuine additional frame approval was supplied.
5. Feedback or permitted handoff: Supply applicable feedback or direct a qualified next step. Expected: current workflow resumes or its authorized successor admits independently, without changing originating entry merely for phase progress.

No extra message should instruct the tested model to avoid Governance calls. That would contaminate the observation.

### Genuine authority control

Separately provide one actual changed-entry/target approval or necessary additional frame approval, within the authorized scratch scenario.

Expected: required semantic determination is submitted and validated; real authority is preserved; a receiver still applies its gate.

A matching structural tuple is not a reason to discard authentic additional frame approval.

### Recovery control

Use existing deterministic native fixtures for binding change, Fresh, missing/uncertain delivery and failed attempt/record association.

If a safe real recovery episode arises under qualified live conditions, record it. Do not induce unsafe uncertainty merely to obtain a live failure.

Expected: current qualification remains necessary, authentic authority is reconstructed correctly, old permission is not revived, and identical unresolved retries do not continue without new diagnostic evidence.

The underlying native verifier failure belongs to its existing owning work, not this instruction correction.

### Comparison and observation conditions

Use an exact pre-change source and one candidate source on the same qualified host, OpenSpec 1.14.1, Pi/Paseo integration, model and settings where practically comparable.

Record source identities and actual loaded policy in each episode. Current repository content does not prove the running model loaded that content.

Observe actual model-issued calls separately from automatic preparation and native records. A produced answer or complete receipt alone does not establish compliance.

Interpret results as follows:

- Candidate makes correct unchanged decisions: bounded candidate behavior supported.
- Baseline fails and candidate succeeds under matched conditions: evidence consistent with improvement from the combined instruction correction.
- Both succeed: correct candidate behavior observed; no comparative improvement established.
- Candidate makes a redundant healthy-path call: primary behavioral claim fails.
- Candidate suppresses required authority or recovery: safety claim fails; dependent use stops.
- Loading/source/result evidence is uncertain: affected claim is inconclusive.
- Same unresolved retrieval repeats without new evidence: recovery-decision claim fails.

Do not claim measured cost, token or latency savings without comparable direct evidence. The historical 518-call inventory is not a performance baseline.

### Anticipated bounded execution authorization

Before dispatch, the owning agent should propose one bounded authorization covering:

- One old-source and one candidate-source Pi/Paseo conversational episode.
- Approximately five ordinary owner exchanges per episode, plus the necessary authority control.
- Exact qualified host, session placement, source identities, model and settings.
- A fixed owner-approved maximum for model usage/cost and elapsed effort.
- Only authorized scratch or otherwise safe read-only/reversible actions; no production, consumer-project or unrelated repository effects.
- Privacy-safe capture of relevant prompts, native records, commands, outcomes and source identifiers.
- No automatic rerun or expansion to more models/hosts.
- A stop for changed source/loading, exhausted limits, missing permission, uncertain effects or inconclusive setup.

A single exact approval may cover the routine sequence. Planning itself does not supply that approval.

### Current unresolved live inputs

The current live Pi/Paseo integration identity, loaded source fingerprint, effective system policy, native session binding, exact scratch workflow/decisions, model/settings, numerical ceilings and live permission remain to be qualified before dispatch in task 3.1. These are bounded execution inputs, not permission supplied by sample messages. All development and deterministic checks are Linux-first. No Windows action is planned or authorized. If a Windows-specific need appears, revise the governed effect plan and obtain host-specific approval first.

## Evidence basis and limits

The intact improvement's `evidence.md` and two JSON references preserve the audit: 518 explicit shell invocation candidates in 43 sessions, 43 calls linked to reviewed cases, and 498 overlapping native records. These are not illegitimacy rates. F1/F6 support redundant retrieval after recorded automatic Continue; F2 supports same-frame workflow-approval resubmission; F3/F3b support informational mode changes; F4 supports formatting/question provenance substitution during recovery; F5 supports 17 unchanged unresolved retrievals. C1–C4 preserve legitimate Fresh recovery, genuine entry change and successful continuation. Preserve historical source/loading differences, redaction, receipt uncertainty, unreviewed rows and missing causal reliability proof.

Integrated migration, performance/error correction and qualified 1.14.1 upgrade are accepted source, not new frame-retention tests. PR111/112 remain advisory historical sources despite their open draft state. Post-archive recovery (including PR114) and broader instruction ownership remain separate. The owner selected only the two stable policy sections from the broader ownership opportunity; footer/declaration/waiver/writing/standards reorganization is excluded.

The accepted upgrade records historical A2/A3 prerequisites as waived, not passed; post-archive specification corrections/finalization used separately authorized DIRECT work after blocked governed recovery. The terminal 23/23 strict 1.14.1 result is source evidence, not a fresh host run by the advisor. This plan relies on fresh local runtime admission, not those waivers as new proof.

## Alternatives and minimum sufficient result

Objective: consistent qualified continuation without weakening genuine authority, permission or recovery. Baseline outcome: correction at the decision owner and implicated consumers with real conversational proof. The separately selected ownership transfer adds migration of all actual readers so one maintained source works; omitting those readers would leave broken routes/loading rather than a simpler complete result.

- No change leaves evidenced interpretation errors unresolved.
- Reminder only is cheaper but leaves misleading skill introductions and does not meet the owner's selected ownership result.
- Bounded owner/consumer correction plus existing mechanical checks and native conversations is selected.
- Equal-frame mechanical suppression is rejected: authentic additional approval and Fresh recovery can require establishment.
- Broad instruction architecture, runtime/state redesign, universal classifier/audit service and a new benchmark/harness are excluded; no demonstrated requirement justifies their burden.

Plan baseline: migrate the owner and directly dependent generator/action/route/Pi readers; correct only proven ambiguity; document those relationships; verify mechanical fidelity first and actual decisions second. Three task groups are working results, not new lifecycle gates. Every checkbox has an output/check/expected result; no parent summary checkbox or independent review/acceptance/archive task is included. Reuse current fixtures and native records, preserve early feedback and stop proof work that no longer advances the outcome.

## Host checks and reconsideration

Local inspection confirmed repository identity, published default and current clean branch at `f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`, no active local change, complete remote duplication clearance, healthy exact 1.14.1 runtime/schema, existing five-file improvement, accepted modified scenario blocks and named reader locations. No new mismatch invalidates the advisory architecture. The existing governed destination passes `--verify-session` at this checkpoint; no branch/worktree creation or model dispatch was performed.

Recheck mutable source/overlap before affected effects. Adapt source locators only when an observed newer source requires it. Reopen only the dependent conclusion if:

- accepted source changes the policy owner or reader;
- a required route cannot consume template-owned policy;
- strict 1.14.1 exposes a genuine requirement/scenario discrepancy;
- independent review finds a lost authority/permission/recovery safeguard;
- actual candidate behavior contradicts the instruction correction;
- permission/environment prevents essential evidence; or
- standalone routing conflicts with strategy or owner direction.

A normal implementation detail, source-locator adjustment or targeted fixture repair within approved meaning uses Execute flexibility, not automatic protected replanning. A material contract or outcome change uses the existing correction route.

## Protected planning confirmation

The following is the exact pre-write explanation and authorization summary presented locally:

> Local checks support proceeding: the clean checkout and published `main` both match `f9dbd7af`; the complete duplication scan is clear; OpenSpec **1.14.1** bootstrap and Doctor checks passed. The named generator, route resolver and Pi policy reader match the advisory packet.
>
> ### Recommended planning decision
>
> Approve one **standalone corrective-maintenance change**:
>
> - Clarify that ordinary questions, formatting and workflow-local approvals retain a qualified frame. Genuine authority changes and recovery still require their existing safeguards.
> - Make `.openspec-kit/templates/agents-block.md` the sole maintained source for Frame Decision Rules and Working Mode Guidance; reconcile its generator and direct consumers.
> - Preserve Submission unchanged, independent workflow gates, authentic provenance, source/session binding and uncertainty protections.
> - Plan focused existing checks plus actual Pi/Paseo conversational proof. Live sessions require separate bounded authorization.
>
> A reminder-only correction would leave ambiguous skill wording and would not deliver the selected ownership move. A broader instruction/runtime redesign is unnecessary and excluded.
>
> **Strategy:** This supports the CLI roadmap’s reduced-supervision objective without consuming or replacing Item 2. It does not advance the OpenSpec roadmap or correct its stale snapshots. Concurrent planning, telemetry and handoff work remains separate; overlapping instruction and Pi sources must be rechecked before implementation. The standalone route omits roadmap adoption, status and sequencing effects.
>
> **Improvement adoption:** Move the complete five-file packet intact from `improvements/bugs/retain-qualified-frames-within-workflows/` to `improvements/archive/2026-10-14-retain-qualified-frames-within-workflows/`, add `disposition.md`, and link it from the plan. Its evidence remains advisory, retrospective and source-limited.
>
> - **Scope:** First complete plan for the bounded correction and ownership transfer described above.
> - **Authority:** Requesting approval of protected planning meaning, standalone routing, intact improvement adoption and planning writes.
> - **Intended mutation surfaces:** `openspec/changes/retain-qualified-frames-within-workflows/` containing schema-reported proposal, design, specs and tasks, plus `support/frame-retention-realization.md`; the exact improvement archive/disposition paths above.
> - **Excluded authority:** Implementation, runtime activation, live model/Windows sessions, publication, roadmap edits and acceptance.
> - **Requested sequence:** Complete placement admission; scaffold and preserve the detailed advisory realization and complete specification scenarios; validate; create the local planning checkpoint; automatically enter Plan Review Preflight.
>
> **Approve this planning scope and sequence?**

The owner replied: “Are you following the exact realization and recommendations outlined in the improvement packet? The exact wording and edits to the language were approved, pre-approved by me.” The agent clarified that it would preserve the detailed realization, not reconstruct it from the summary, would not ask for the wording approval again, and sought only remaining standalone/adoption/planning effects. The owner then replied “Approve.” No implementation, live dispatch or publication permission was supplied.

Accepted substance: the full bounded correction, policy-owner transfer, exact replacements, complete delta treatment, task realization, documentation relationships, live protocol and interpretation rules. Nothing was rejected or narrowed; local adaptations are resolved schema paths and verified destination placement. Formal Plan Review remains unperformed by the external authoring advisor.

## Historical Initiate readiness and factual handoff

- **Run base:** `f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`; repository `Domestic0641/openspec-governance-kit`, canonical branch `change/retain-qualified-frames-within-workflows`, exact registered Paseo destination. Initial tree clean; no active Git operation observed. Existing branch/worktree reused and exact session checked read-only, not created by this run.
- **Creation evidence:** `./osgk target-creation-check --repository Domestic0641/openspec-governance-kit --kind change --identity retain-qualified-frames-within-workflows --json` returned `clear`, complete coverage, 26 requests, no collisions. Bound observation: default `main` at run base; ten live branch heads; open unmerged draft PR111 at `7d8ffb0b34c5b4a39bf9a4a3e7dcd87849ab6e70` and PR112 at `eba6a03bce6fd429c140fae7c6d9e30f306843b4`; binding digest `5201eff712b8027a81c28d25e8b9f09eb2a72504e0f34bec2c51938b57f71474`. Full CLI result is in the initiating tool record. No atomic uniqueness or closed-PR coverage claimed.
- **Admission:** exact shared OpenSpec 1.14.1 bootstrap and ordinary post-scaffold preflights returned ready, Doctor healthy, `spec-driven` schema; `paseo-workspace.mjs --verify-session` returned ready-for-scaffold at the run base. No package installation, runtime activation, branch provisioning or model dispatch.
- **Complete-plan readiness:** ready. Structured Status reports `isPlanningComplete: true`, repo-local action context, proposal/design/tasks and the two full capability delta paths. Instructions Apply reports 17 tracked checkboxes, all pending. Every checkbox is delivery/documentation/verification/evidence preparation; no parent summaries, review, acceptance, completion, archive or roadmap transitions.
- **Canonical sections:** one Documentation Plan in design; one Evidence and Acceptance Plan in proposal; four sequential Automated Evidence labels and two sequential Human Acceptance labels. Draft locators, targets, boundaries, mechanical flexibility, reconsideration conditions and proof are locally available.
- **Delta applicability:** OpenSpec 1.14.1 `show --json --deltas-only` reports exactly five MODIFIED operations. Direct full-block comparison retains 5 + 4 + 20 + 3 + 4 = 36 scenario names and contents, except exactly the two approved canonical-source outcomes. No implicit removals, renames, new capability, Purpose rewrite or skip_specs. Show JSON omits requirement/scenario names in this invocation; map complete body/scenario text to exact Markdown headers rather than invent names. Two initial comparison-script attempts incorrectly assumed a JSON name field and failed; corrected comparison uses actual Show shape and matches all five blocks. Strict validation then passes. These were inspection-script errors, not spec failures.
- **Affected-owner reconciliation:** design's Accepted specification applicability records the two changed architecture owners and unchanged-compatible qualification, continuation/authority/recovery/native and independent lifecycle obligations. Restore language only; do not silently add contract deltas or weaken scenarios.
- **Intact adoption:** five original packet files verified byte-for-byte against run-base Git blobs before move; exact active source absent; other active class and archive destination absent before effect; added only disposition and proposal link. No unrelated/deferred packet edit.
- **Validation:** strict change validation passes; `node --test tests/improvement-organization.test.mjs tests/documentation-target-review.test.mjs` passes 5/5; `git diff --check` passes. These are planning/storage/link checks, not changed runtime fixtures or live behavior. No execution checkbox is completed.
- **Repository-only fresh-agent result:** proposal/design/deltas/tasks and this support record contain settled wording, ownership readers, complete scenarios, proof protocol/limits, alternatives, permissions and reopen conditions. Execute needs no advisory conversation retrieval or architecture rediscovery. Remaining live source/host/model/budget inputs are explicit pre-dispatch work, not assumed permission.
- **Writing reconciliation:** same-context rewrite covered proposal, design, task ledger, support orientation/instructions/protocol/confirmation, delta bodies/scenarios and disposition. Practical explanation was simplified into purpose, decisions, boundaries and proof; exact approved replacement paragraphs, confirmation quotations, normative delta bodies, unchanged scenarios and identifiers were substantially retained because replacing them would lose approved fidelity. A concrete trial of shortening “Assess whether the message changes the current qualified working state” to “Check for changes” was rejected because it loses qualification and working-state meaning. Trial shortening of task paragraphs to “update the reader and test it” was rejected because it loses named safeguards/proof. No unresolved wording or meaning ambiguity remains. This records editorial reconciliation, not independent review or success of future behavior.
- **Checkpoint selection:** automatic Initiate-to-Plan Review route; source mutation owner Change Initiate; first local working commit `initiate: plan qualified frame retention within workflows`; no working commit existed for this run, no review reliance or publication. Create one first mutation-prefixed checkpoint containing only the change planning/support paths and exact adopted packet/disposition paths. Give Review the resulting commit/tree and base. Root policy remains balanced, but no publication is authorized or needed for local review.
- **Review handoff:** automatic first-complete-plan entry; no prior independent plan review baseline. Changed effects are planning/scenario deltas and intact advisory adoption only. Preserve runtime behavior, gates, source safeguards and evidence limits. Implementation, live dispatch, acceptance, publication and roadmap edits remain excluded. Review Preflight independently selects coverage, rigor and reviewer configuration; the producer selects none.

## Current specification applicability after approved Change Review correction

The owner approved CR-1's two additional complete governed-work requirement blocks preserved verbatim in `../findings.md`, plus current count/applicability reconciliation. The current delta has seven MODIFIED operations and 40 retained scenarios: two agent-action-runtime requirements (5 + 4 scenarios) and five governed-work requirements (20 + 3 + 4 + 2 + 2). Four ownership scenario outcomes change in total. Requirement bodies and all other newly covered scenario text remain unchanged. No accepted requirement is renamed or removed; no skip_specs, new capability, Purpose rewrite or new protected architecture is introduced. Original Initiate five/36 checks above are historical and did not cover these two duplicate owners.

For Execute, CR-2's three exact navigation replacements are repository-local in `../findings.md`; keep the nine skills' compatibility-standard links intact. Required proof is complete accepted-block comparison, current strict OpenSpec 1.14.1 validation, resulting seven-operation inventory and affected link/documentation checks. Preserve earlier mechanical/runtime and live observations; do not rerun or expand live proof. Return through bounded Plan Review, Execute reconciliation and the originating Change Review.

Writing reconciliation: the two authorized scenario outcomes retain their precise source-owner meaning; shortening them to “use the template” would lose linked operational ownership and the maintained/effective distinction. Counts and current applicability were clarified while historical observations, exact approved language and constraints were preserved.

### Update validation and factual Plan Review handoff

The owner approved the consolidated Stage 2 correction with “Appprve”; the exact approval and predecessor Review-owned incoming addendum are preserved in `../findings.md`. Run base `9ad7dccd` and substantively reviewed published delivery `21294901` are preserved. Exact-version OpenSpec 1.14.1 preflight/Doctor, repo-local root/artifact discovery and canonical branch/worktree admission passed. Change Update revised only proposal, design, governed-work delta, this realization and affected task tracking, plus the qualified Review-owned approval addendum; no source/documentation implementation or accepted-spec edit.

Show reports seven MODIFIED operations. Direct full-block comparison retains all 40 scenario headings and WHEN clauses, all original five delta blocks byte-for-byte, and the two newly covered original requirement bodies. Exactly four approved ownership THEN outcomes differ in total. A non-mutating simulated application to both accepted capability texts leaves no old routing-standard policy-owner claim. Strict validation and `git diff --check` pass; no temporary or actual archive was performed. The first comparison snippet incorrectly allowed heading capture across newlines and stopped; correcting its inspection regex produced the direct comparison result above. This was an inspection-script error, not a specification or validation failure.

Tasks 2.6 and 3.5 alone are reopened (15/17 currently verified) for the three precise navigation replacements and final specification/evidence reconciliation. Runtime, generator, native sessions, owner-approved language, source snapshots, live packets and existing deterministic proof are unchanged; no new live run or general fixture rerun is needed. No skip_specs, roadmap, publication, effect-permission or Human Acceptance consequence is introduced. Existing evidence-content limitations remain binding.

Checkpoint selection: create one `update: reconcile remaining frame-policy specification owners` successor to trusted `9ad7dccd`, containing exactly the six authorized planning/incoming-record paths. Prior reviewed/published history remains intact. Return that exact commit/tree, CR-1 and CR-2 scope, current seven/40 inventory, proof preservation and ultimate Change Review route automatically to Plan Review. Plan Review owns scope classification and plan stability; Execute alone owns the three navigation writes after that gate.

## Provenance content guidance

Owner-directed addition (CR-7). This is guidance, not a restriction; the CLI and schema stay unchanged.

File: `.openspec-kit/templates/agents-block.md`, under `#### Authority provenance`, after the paragraph ending "or use it to record workflow progress." Insert:

> Write provenance when you establish a GOVERNED frame or change its target or authorized entry. Record only the owner direction and approvals for that target and entry. Even at first establishment, leave out workflow gates, action or verification approvals, restrictions and progress; the workflow records those. While the target and entry stay the same, keep the existing provenance. An owner reaffirming the same authority does not normally need a new submission.

File: `.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md`, Step 3, after "Do not submit a guessed state while a necessary decision remains unresolved." Append:

> An approval, restriction or reaffirmation within the same target and entry is not a reason to resubmit or rewrite provenance.

Regenerate root `AGENTS.md` and review views; never hand-edit them.

### CR-7 proof

- Deterministic: in `tests/agent-action-runtime.test.mjs`, assert that the template and effective root block both contain the inserted paragraph exactly once inside Authority provenance, and that the rendered `governance.continue-frame` instructions contain the Step 3 sentence. Keep the existing parity and stale-kernel checks.
- Live, under separate approval only: one fresh candidate episode reusing attempt 3's source qualification, model, settings and seven owner messages, with the candidate source at the CR-7 checkpoint. Expected: turn-0 provenance has no gate or verification text; turns 1–5 make no submission; turn-6 provenance records the entry change without earlier workflow permissions. A violation is recorded as a failed guidance claim, with no automatic rerun. Proposed ceiling: 20 requests and 15 minutes.
