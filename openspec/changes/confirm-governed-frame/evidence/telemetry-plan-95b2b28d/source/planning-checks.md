# First-plan readiness and handoff

The first-plan sections below preserve the original checkpoint's result. The current Phoenix/Pi revision and its readiness result are recorded at the end; historical task and delta counts do not describe the revised plan.

## Initiate result

Run `collect-agent-session-telemetry-initiate-20261002` produced the complete first plan from immutable base `c65df4a241a78afecd335fd1c64ca107ac39a939`. The exact lineage, destination verification, owner-confirmed explanation and evidence dependencies are in [planning basis](planning-basis.md); [proposal](proposal.md#confirmed-outcome-and-authority) owns the preserved authority and sequence.

The authorized mutation set is exactly this change directory: `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`, `specs/agent-session-telemetry/spec.md`, `specs/self-hosted-telemetry-operations/spec.md`, `planning-basis.md`, and this record. No implementation, service, collection, global configuration, roadmap, improvement packet or other worktree was changed. An automatic Review-owned record may be added by the receiving workflow under its own gate.

## Complete-plan readiness result

**Result: ready for Plan Review Preflight, not approved for execution or declared stable.**

OpenSpec 1.8.0 Status reports `spec-driven`, `isPlanningComplete: true`, all four artifacts done, and repo-local action context at this canonical worktree. Schema-reported paths resolve to proposal, design, tasks and the two nested spec files above. Apply Instructions reports `state: ready`, 24 tracked tasks, zero complete. Its task ledger was inspected in full, including task descriptions; there are no nested or hidden lifecycle checkboxes.

One `## Evidence and Acceptance Plan` is in proposal; one `## Documentation Plan` is in design. The proposal contains sequential full labels Automated Evidence 1–6 and Human Acceptance 1–3. Their observation, expected result, limits and timing are present. The design maps delivery documents to their audience, canonical owner, action, consumers and proof.

Task reconciliation: 1.1–1.3 qualify dependencies and prepare concrete deployment; 2.1–2.5 deliver policy, filtering, capture, preservation and correlation; 3.1–3.4 deliver operational views, review selection, summaries and export; 4.1–4.6 deliver retention, backup preparation and separately authorized runtime proof; 5.1–5.4 deliver documentation/navigation/test guidance; 6.1–6.2 validate and prepare evidence. Each is one coherent delivery responsibility with its proof. Review selection and summary production, and retention proof and restore proof, were split so independent unfinished work cannot hide behind a completed checkbox. Formal review, finding disposition, owner acceptance, completion, archive and roadmap transitions are absent from the delivery ledger.

The repository-only executor check used the actual artifacts and task references. The executor can recover the confirmed outcome, boundaries, chosen reuse approach, source and policy model, data flow, failure semantics, views, deployment gates, documentation duties and acceptance preparation without the authoring conversation. Version/host qualification is explicit delivery work with exact stop/return conditions, not permission to invent an alternative architecture. Deployment inputs must be qualified before service effects; failed prerequisites leave the outcome unfinished.

## Delta applicability

`openspec show collect-agent-session-telemetry --json --deltas-only` reports 13 ADDED requirements and 24 scenarios across two new capability paths. No MODIFIED, REMOVED or RENAMED operations exist. Neither capability exists among accepted specs at the base, so no accepted requirement or scenario is replaced or omitted. The inventory is:

| New capability / requirement | Scenarios |
| --- | ---: |
| agent-session-telemetry / Project policy controls optional collection | 3 |
| agent-session-telemetry / Credential protection precedes telemetry persistence and transport | 2 |
| agent-session-telemetry / Capture preserves observable activity and its limits | 3 |
| agent-session-telemetry / Replay and correlation preserve source identity | 3 |
| agent-session-telemetry / Operational views account for effort through accepted outcomes | 2 |
| agent-session-telemetry / Review views and summaries resolve to checkable evidence | 1 |
| agent-session-telemetry / Sharing uses a separately sanitized frozen export | 2 |
| agent-session-telemetry / Collection failure is visible and bounded | 1 |
| self-hosted-telemetry-operations / Deployment requires current host and version qualification | 1 |
| self-hosted-telemetry-operations / Service activation remains separately authorized and private | 2 |
| self-hosted-telemetry-operations / FOSS retention covers every retained copy | 2 |
| self-hosted-telemetry-operations / Backups are restorable within declared objectives | 1 |
| self-hosted-telemetry-operations / Operator can stop and recover without hidden destructive effects | 1 |

The reverse comparison is in [design](design.md#accepted-contract-reconciliation): existing authority, review, evidence, runtime, installation, distribution and documentation owners remain compatible. This is new observable behavior, so the metadata omits `skip_specs`. Strict validation agrees with that classification. Review must independently repeat the comparison; this producer result does not waive it.

## Validation and limitations

- Fresh bootstrap and ordinary preflight: OpenSpec 1.8.0, healthy Doctor, schema and placement passed. The destination helper verified actual worktree/session binding before the scaffold.
- `openspec status --change collect-agent-session-telemetry --json`: planning complete, schema paths and action context inspected.
- `openspec instructions apply --change collect-agent-session-telemetry --json`: 24 tasks, zero complete, ready. This was read-only inspection; Apply was not invoked to implement anything.
- `openspec show collect-agent-session-telemetry --json --deltas-only`: inventory above inspected against the actual deltas and accepted owners.
- `openspec validate collect-agent-session-telemetry --strict`: passed.
- Focused relative-link and heading-target checks: passed for the planning documents. No new executable test was added for prose.
- `git diff --check`: passed; staged scope is checked separately at checkpoint.

No Langfuse installation, runtime integration test, VPS reinspection, collection, historical upload, experiment, or publication occurred. Upstream research and historical source observations support planning only. No Automated Evidence or Human Acceptance label is marked delivered by these planning checks.

## Writing reconciliation

The same-context rewrite covered proposal (owner outcome/authority/proof), design (executor architecture, operation and documentation path), both delta specs (testable behavior), tasks (executor actions and boundaries), planning basis (reviewer sources/approval), and this handoff (receiving workflow state).

The rewrite simplified the proposal's reconstruction explanation, the design's goals and version-qualification sequence, private-source link wording, and the report-of-total-effort explanation. It reorganized independent delivery responsibilities as described above. For the remaining proposal evidence/acceptance sections, a shorter collective test paragraph lost distinct timing and limits, so the separate sections remain. The design's policy/credential/source/operations sections retain explicit ordering because filtering must precede persistence, qualification must precede activation, and restore must precede live use.

The spec rewrite attempt compared shorter combined requirements with the current requirements and scenarios; the combined form obscured observable failure and permission boundaries, so the explicit SHALL clauses, scenarios and identifiers remain. Task descriptions retain exact design locators and proof references rather than shorter generic “implement and test” wording. The planning-basis rewrite retains the owner's quoted explanation, immutable checkpoint/path identifiers and historical terminal results unchanged; summarizing them would weaken fidelity. This readiness record groups checks by result rather than narrating tool calls. No unresolved meaning or new authority was introduced by the editorial pass.

## Checkpoint selection and factual mutation packet

Entry route: owner-provided fresh destination continuation. Mutation owner: Change Initiate. There is no existing working commit for this run. Selected action: create the first local `initiate: plan collect-agent-session-telemetry` commit from only the qualified files. Initial identity is provisional, unpublished and not substantively reviewed; exact final commit/tree are supplied by Git at handoff rather than embedded self-references here. Parent is the immutable base above. No predecessor plan/review baseline exists.

Effects: a new complete plan only. Claims affected: proposed capture/privacy/correlation, source integrity, view usefulness, whole-outcome reporting, FOSS operation and recovery. Prior integration proof is absent; historical source observations and unchanged governance contracts are preserved within their limits. Principal uncertainty: VPS fit, supported filtered upstream composition, final-turn behavior through Paseo, and exact FOSS deletion/restore coverage. No readiness assertion certifies those future observations.

Automatically hand the exact committed target, tree, changed-file list, this readiness result and planning basis to `osgk-plan-review` Preflight. The receiving workflow owns coverage, rigor, reviewer configuration, packet freeze and review. Initiate selects none of them. Implementation and external effects remain outside current authority.

## Phoenix and both-agent update readiness

Run `collect-agent-session-telemetry-update-20261002` starts from immutable checkpoint `186e4213f8bafe12dd6fd839e4425eef2ec3df20`. Current owner Direction and its Stage 2 disposition are in [Plan Review](plan-review.md#owner-direction-2--conditional-phoenix-selection-and-both-agents). The current proposal, design, tasks and specs implement Phoenix first, MLflow fallback, both actual agents, six conditional product gates, and bounded solo operation. The roadmap and improvement packets remain unchanged.

**Result: complete and ready for automatic Plan Review Preflight; execution remains unauthorized.** OpenSpec 1.8.0 reports all four schema artifacts done and planning complete. Apply Instructions reports ready with 27 tasks, zero complete. The full ledger was inspected: qualification 1.1–1.4; policy/capture/preservation/attribution 2.1–2.6; views and export 3.1–3.4; operations, product gates and separately authorized live proof 4.1–4.7; documentation 5.1–5.4; checks and evidence preparation 6.1–6.2. Formal review and owner acceptance remain outside delivery tasks.

The evidence/acceptance labels remain AE1–6 and HA1–3. They now cover both agents, real attribution acquisition, all candidate gates and solo operating effort. Design owns the gate table, finite fallback sequence, source acquisition, resource envelope, deployment shape, Documentation Plan and consequential return conditions. An executor can recover the approved result and its limits from the repository without this conversation. Future exact pins, private deployment inputs and measurements remain explicit qualification work, not unbounded design choices.

The delta inventory is 15 ADDED requirements and 32 scenarios: nine requirements/21 scenarios in `agent-session-telemetry`, six requirements/11 scenarios in `self-hosted-telemetry-operations`. New requirements cover both actual agents and conditional product approval; replay gains temporal-attribution and Pi-branch scenarios, and operation gains a manual-upkeep failure scenario. No accepted requirement/scenario is removed or replaced. The design's reverse comparison remains applicable because the update adds no lifecycle hooks, authority semantics, mandatory collection or Paseo behavior. Metadata still correctly omits `skip_specs`.

Strict OpenSpec validation and `git diff --check` passed. These are planning checks only: no candidate was installed, no service or collection setting changed, and no runtime acceptance gate was exercised. Public integration documentation supplies candidates and counterevidence, not proof of compatibility or small-host fitness.

### Update writing reconciliation

The rewrite targets were proposal outcome/authority/proof for the owner; design decisions and sequence for the executor; both specs' observable behavior; the task ledger; planning-basis research for reviewers; and current review/readiness additions for lifecycle handoff. The proposal now leads with conditional selection and both agents. Design places the six gates and finite trial before the implementation decisions; tasks follow qualification, delivery, proof and documentation. Research separates historical Langfuse rationale from current candidate evidence. These are structural simplifications, not a shortened list of obligations.

A shorter design candidate saying only “use standard OTel and switch endpoints if needed” was rejected: it loses actual-agent compatibility, pre-storage privacy, source preservation and backend query/retention differences. The explicit gates, acquisition table and technical identifiers remain for that reason. Combining task 4.6 with formal acceptance was rejected because conditional product qualification cannot perform Change Review or owner acceptance. The specs retain separate SHALL clauses and failure scenarios; replacing them with a generic successful-ingestion test loses both-agent, privacy and upkeep conditions. Original quoted Direction, immutable evidence and previous review findings remain unchanged. No unresolved editorial interpretation or additional authority was introduced.

### Successor checkpoint packet

The exact mutation set is proposal, design, tasks, both nested specs, planning basis, this readiness record and Plan Review: eight existing files under this change only. `.openspec.yaml` is unchanged. Create a successor `update:` checkpoint; do not amend the relied-upon first plan or review checkpoints. Supply Git's exact commit/tree and this factual scope packet automatically to Plan Review Preflight.

Invalidated assumptions: Langfuse deployment topology, its collector seam, Codex-only delivery and deferred Pi. Preserved claims: optional policy, filtering before telemetry persistence, checkable source evidence, bounded retry, whole-outcome effort, independent review and separate runtime authority. Newly uncertain claims: Phoenix/MLflow public integration seams for both actual agents, ARM64 footprint, native retention coverage, attribution acquisition and solo upkeep. The fixed gates test those claims; no planning check establishes them.

## External-review correction readiness — 2026-10-02

Run: `collect-agent-session-telemetry-advisory-update-20261002`. Immutable base and external-review checkpoint: `31ac29856ecbe38e5a858be62a363157f476d496`. Exact owner-approved explanation, maintenance clarification, all TELEM-S1-01–06 dispositions and same-context incoming Review scope are in [Plan Review](plan-review.md#external-stage-1-dispositions-and-approved-correction). This is a plan correction, not implementation.

**Complete-plan readiness result: ready for automatic Plan Review Preflight; stability belongs to Review.** Status on OpenSpec 1.8.0 reports all four schema artifacts done, `isPlanningComplete: true`, repo-local context and the existing proposal/design/tasks/two nested specification paths. Apply Instructions reports `state: ready`, 27 tasks, zero complete. Every tracked delivery task was inspected; no lifecycle-review, acceptance, archive or roadmap task was added. Task 5.3 explicitly precedes 4.6, which explicitly precedes 4.7, so upkeep cannot be postponed until after qualification/live activation.

Proposal owns the sole Evidence and Acceptance Plan with sequential full Automated Evidence 1–6 and Human Acceptance 1–3 labels. Design owns the sole Documentation Plan. The canonical architecture now names responsibility owners and the early slice, conditional upstream replay reuse, qualitative upkeep targets, on-demand governance interpretation, authenticated source retrieval and raw factual Git provenance. AE2–4 reuse existing source/manifest machinery for the six bounded provenance cases; AE5 reuses the existing smoke/restore for retained-volume and current-policy cases; AE6/HA3 retain qualitative upkeep judgment. No permanent proof platform, extra model-call programme or new pilot/repair allowance was introduced.

### Advisory realization and repository-only executor check

A fresh executor can use tasks 1.1/1.4 and design 1/1a to locate immutable collector counterevidence, packaged-entry/configuration checks, actual direct/Paseo activation, public filtering/replay seams, ordinary acquired report, authenticated source journey and factual upkeep disclosure before substantial integration. Tasks 2.3/2.4 cannot treat the stock uploaders as qualified or authorize a replacement collector. Tasks 2.5/2.6 identify raw-event fields, unknown initial meaning, on-demand authoritative enrichment and separate many-to-many creation/contribution relations. Tasks 3.1/3.2 cover both reconstruction directions and the existing authenticated channel; 4.3–4.5 specify bounded volume, lifetime anchors and current-policy restore; 4.6/4.7 identify their G6 dependency.

The accepted substantial operator-guide section is local at `plan-review.md#accepted-operating-boundaries-section-draft`, referenced by design Documentation Plan and task 5.1. That task names the target guide, protected content, verified-command additions, budget adaptation, permissible faithful edits, decision-return condition and delivery comparison/proof. Task 5.2 covers raw provenance/interpretation in the reference; task 5.3 owns source operations and upkeep facts. There is no chat-only or Issue-only settled delivery instruction and no second correction checklist.

Future installed pins, supported collector composition, exact source/SHA availability, authenticated channel, representative volume, current VPS load, independent backup destination and recovery/deletion windows remain explicitly required qualification inputs. They are not passed by planning. Material new collector ownership, private APIs, services, global settings or a failure outside the original finite repair boundary return for decision; no unresolved consequential design choice is silently delegated as ordinary implementation.

### Delta applicability and validation

`openspec show collect-agent-session-telemetry --json --deltas-only` reports **15 ADDED requirements, 43 scenarios**: nine requirements/29 scenarios for `agent-session-telemetry`, six requirements/14 scenarios for `self-hosted-telemetry-operations`. There are no MODIFIED/REMOVED/RENAMED operations. Direct inspection confirms both accepted capability paths remain absent; no accepted requirement/scenario is displaced. Existing provisional/superseded, resume/acceptance and Pi-branch scenarios remain, with the supersession case clarified to preserve factual creation and original knowledge state. Replay/correlation gains six scenarios (uncertain send plus five new Git cases), review gains a complete-source preview case, failure gains bounded nonresponse, and operations gains current-policy restore plus two upkeep/dependency cases.

The reverse accepted-owner comparison in design remains applicable: factual observations and on-demand authoritative joins introduce no lifecycle permission, reviewer-selection, checkpoint, acceptance, mandatory collection, installation or Paseo behavior change. Metadata still omits `skip_specs`, correctly reflecting new capabilities. `.openspec.yaml`, accepted specs, roadmap sequence and improvement-packet status remain unchanged.

Checks performed:

- Fresh ordinary OpenSpec 1.8.0 preflight: healthy Doctor, trusted schema/context and canonical non-primary placement.
- `paseo-workspace.mjs --change collect-agent-session-telemetry --checkpoint 31ac29856ecbe38e5a858be62a363157f476d496 --verify-session`: actual startup/session placement passed before Review and Update writes.
- Structured Status, full Apply Instructions and Show delta inventory inspected as above.
- `openspec validate collect-agent-session-telemetry --strict`: passed after the correction.
- Focused repository-local path/heading check: 38 relative links in the eight-file set resolved before this appendix; final links and structure are rechecked before checkpoint.
- `git diff --check`: passed; exact staged scope is verified at checkpoint.

No source code, executable test, accepted spec, global setting, deployment, live collection, historical import, publication or runtime gate changed. No new tests were added for prose. Structural checks and retained source findings support planning only; AE1–6 and HA1–3 remain undelivered.

### Writing reconciliation

The producing-context rewrite covered all eight approved files: proposal's owner outcome/authority/evidence; design's candidate, early responsibility, provenance, access, retention and document sections; both delta contracts; tasks' concrete delivery instructions; planning basis' source limits/owner clarification; Review's receipt/dispositions/confirmed scope/draft; and this executor-readiness/handoff record.

The rewrite attempt simplified proposal's baseline into one application/archive/report routine and an explicit distinction between working targets and qualitative judgment. Design splits observed Git facts from interpreted meaning in its acquisition table and ordered capture/report explanation. Candidate source facts remain precise, attributed and versioned rather than rewritten into broad compatibility judgments. In the operations spec, a repeated restore-serving condition and repeated upkeep-disclosure clause were removed without losing the current-policy, timing or acceptance requirements. Task wording was compared with shorter generic references: exact provenance fields, ownership stops and the guide draft/allowed adaptation remain because removing them would force rediscovery. Review preserves quoted owner wording, external identity limitations and the accepted section draft; its explicit Stage 2 adaptation prevents the draft's “budget” wording from inventing a hard limit. The planning-basis table preserves immutable source IDs and source/runtime limitations. This record separates readiness, realization, applicability and writing evidence. No unresolved meaning or expanded authority was introduced.

### Checkpoint and factual return packet

Entry: approved Plan Review Stage 2 correction. Mutation owner: Change Update. Selected first working checkpoint: `update: bound telemetry integration and preserve Git provenance`, successor of immutable/reviewed/published `31ac29856ecbe38e5a858be62a363157f476d496`. Preserve that base and all earlier relied-upon checkpoints. Exact current commit/tree are supplied from Git after commit, avoiding self-referential identity in this record.

Combined scope: `proposal.md`, `design.md`, `tasks.md`, both existing `specs/*/spec.md` files, `planning-basis.md`, `planning-checks.md`, and exactly the qualified Review-owned `plan-review.md` content. All paths are under this change. Base ancestry, registered worktree/session placement, owned dirt and lack of active Git operation are verified; no unrelated overlap exists. No amendment of the external-reviewed base or push is authorized.

Changed claims: collector suitability/replay assumptions, qualitative upkeep and new ownership decision boundary, actual Codex activation, early acquired reporting/source access, raw Git creation versus later governance interpretation, retention/restore lifetime and final qualification dependencies. Preserved claims: Phoenix preference/conditional eligible MLflow fallback, both actual agents/ordinary Paseo, full permitted evidence, privacy/opt-in/export separation, one retained store, original finite attempts and resource limits, unchanged lifecycle/roadmap authority and historical evidence limits. No runtime proof existed to invalidate; revised AE/HA obligations remain prospective. Automatically return the exact committed target/tree and this affected/preserved packet to Plan Review Preflight; Update selects no review coverage, rigor, reviewer or stability result.
