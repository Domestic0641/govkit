# Implementation evidence

## Current verification status — 2026-07-26

This table is the current summary. The dated sections that follow preserve
chronological evidence; their statements about work still being pending are
historical and do not override this section.

| Requirement | Current implementation and evidence |
| --- | --- |
| `change-planning-actions`: governed change initiation | `change-initiate` checks exactly one target before entry, resolves its roadmap relationship and write set, and redirects completed planning, implementation, or read-only requests. |
| `change-planning-actions`: roadmap-derived scope and integration | `change-initiate` consumes the roadmap, linked support, predecessor evidence, current conflicts, and future boundaries; material strategy mismatch routes to `roadmap-develop`. |
| `change-planning-actions`: adaptive upstream planning workflow | The skill separates uncertainty from artifact cadence and retains Explore, Propose, New plus Continue, and Fast-forward decisions without copying version-sensitive mechanics. |
| `change-planning-actions`: durable roadmap trace and mechanical status | Proposals preserve the complete trace; normal Ready items activate at formal entry; the exercised bootstrap exception kept early delivery planning Proposed. |
| `change-planning-actions`: apply-readiness quality gate | The skill checks coherent value, dependency closure, scenarios, design, tasks, documentation, risk-based proof, real use, acceptance, and one-Apply feasibility. |
| `change-planning-actions`: execution-approved initiation boundary | Coherent pending plans checkpoint for feedback; `change-execute` approves the unchanged plan; plan-only approval remains explicit; completed initiation is terminal. |
| `change-planning-actions`: secondary outcome-preserving planning revision | `change-update` has been exercised through genuine owner-driven corrections. It enforces materiality, outcome, roadmap fit, coherent execution, exact approval, and no implementation edits inside Update. |
| `change-planning-actions`: durable approved revision record | [findings.md](findings.md) records each material finding, exact set, disposition, and approval before approved-plan edits; new material consequences require another decision. |
| `change-planning-actions`: real planning-action acceptance | Real Update and early successor-initiation scenarios occurred. After the approved plain-language remediation, fresh owner observation accepted the revised guidance's readability and closed the final human gate. |
| `governed-work`: proportionate change-local records | The operations standard keeps schema artifacts authoritative and permits linked research, findings, and evidence without hidden state or mandatory placeholders. |
| `governed-work`: explicit multi-phase approval | Governance keeps the shared approval and scope rule; `change-update` owns plan-only and plan-and-execute procedure. This approved update crossed planning into implementation without a redundant approval. |
| `governed-work`: documentation ownership routing | `documentation.md` classifies owner and audience; `documentation-map.md` owns concrete paths; `roadmaps.md` owns normative roadmap rules; the kit README orients people. |
| `governed-work`: canonical concise governance surfaces | Governance owns state, permission, approval and scope rules, communication, stops, safety, and footer semantics; operations owns records, checkpoints, and handoffs; skills own procedure. Governance is reduced from 210 lines and 1,425 words to 162 lines and 1,010 words. |
| `governed-work`: phase-first operating-mode routing | Governance retains direct continuation, requested skill check, and prompt-driven fallback; repository state remains evidence only. |
| `governed-work`: governed actions run to a canonical stop | Governance retains Complete, Approval required, and Blocked; phase skills link to the shared stop contract and define local boundaries. |
| `governed-work`: ordinary scoped Git checkpoints | The operations standard solely owns the explicit-path procedure and automatic local commit boundary; skills retain only phase-specific additions. |
| `distribution-boundary`: include-only distributable payload | `.openspec-kit/distribution.txt` contains exactly `.agents/skills/` and `.openspec-kit/`. |
| `distribution-boundary`: repository-scoped skill location | `.agents/skills/` contains only the implemented `roadmap-develop`, `change-initiate`, and `change-update` workflows. |

## Structural checks — 2026-07-25

- `openspec.cmd validate add-change-planning-actions --strict` — passed:
  `Change 'add-change-planning-actions' is valid`.
- The managed block extracted from root `AGENTS.md` exactly matched
  `.openspec-kit/templates/agents-block.md`.
- The distribution file exactly matched the two approved paths, and each
  directory in `.agents/skills/` contained a `SKILL.md`.
- Focused inspection confirmed required frontmatter, upstream routing,
  authority-derived action and follow-up continuity, roadmap inputs, standalone
  grounding, approval, visible support records, handoff, checkpoint, and stop
  language. No controller, manifest, helper executable, lifecycle state,
  placeholder skill, or synthetic acceptance repository was added.
- `git diff --check` passed. Git emitted only line-ending warnings for existing
  and action-owned Markdown paths.

## Operational acceptance and bootstrap obligations

Owner observation remains required before archive. In a fresh source-repository
session, the owner must observe discovery of the skills; readable action
boundaries; correct roadmap-versus-standalone selection; continuity through a
question or read-only feedback request; roadmap fidelity; approval control;
durable reconstruction; checkpoint reporting; and each exercised wrapper's
stop behavior. This record intentionally does not claim those observations.

After this change archives under its narrow bootstrap exception, keep the
planning roadmap item Active and invoke `change-initiate` for the real
`add-change-delivery-actions` item. Only a successful owner-approved,
apply-ready delivery change may atomically mark planning Done and delivery
Active. On failure, keep delivery inactive, record the defect, and correct the
planning actions before delivery.

`change-update` is delivered but operational acceptance is pending until the
first genuine material, outcome-preserving plan revision arises during delivery
actions or later real source-repository work. It must preserve the finding,
obtain consolidated approval, protect implementation and unrelated Git state,
and stop at its boundary. This obligation must complete before V1 completion
and consumer installation; no synthetic correction is permitted.

## Real change-update invocation — 2026-07-25

The owner used review comments to request a genuine outcome-preserving revision
of this active change. The invocation:

- reconstructed the roadmap trace, existing schema artifacts, delivered
  implementation, research, evidence, and Git checkpoint;
- recorded the material findings and one consolidated exact revision set in
  [findings.md](findings.md) before changing approved artifacts;
- left approved artifacts unchanged while incorporating pre-approval owner
  clarification into that proposed set;
- obtained the owner's explicit “approval granted” response; and
- reconciled only the existing planning artifacts and visible support records,
  leaving implementation for Apply as required by the update boundary.

This proves discovery, durable reconstruction, consolidated approval control,
planning-only scope, and the stop-before-implementation behavior of
`change-update`. Operational acceptance remains incomplete until Apply carries
the approved delta into the skills and shared governance, focused validation
passes, and the owner observes the resulting phase declaration and
every-response footer.

## Follow-up change-update invocation — 2026-07-25

The owner supplied additional review feedback after the first update stopped,
and explicitly approved the exact follow-up revision set preserved in
[findings.md](findings.md). The planning-only reconciliation:

- selects workflow phase before deriving operating mode;
- defines current session phase without treating repository status as
  activation;
- makes approved, completed initiation terminal for its selected change and
  specifies redirects for later revision and implementation; and
- clarifies that task 6.3 records a post-archive obligation rather than
  claiming its future operational observation.

Strict validation and focused consistency checks can prove only that these
contracts are represented coherently in the planning artifacts. Apply must
still implement them in the skills and shared guidance. Fresh-session owner
observation remains required, and the actual successor-initiation test remains
post-archive: it occurs only when the owner invokes `change-initiate` for
`add-change-delivery-actions`.

Planning-update checks on 2026-07-25:

- `openspec.cmd validate add-change-planning-actions --strict` passed with
  `Change 'add-change-planning-actions' is valid`.
- `openspec.cmd instructions apply --change add-change-planning-actions --json`
  resolved 26 tasks: 10 complete and 16 remaining, confirming that the
  implementation delta remains pending for Apply.
- `git diff --check` passed; Git emitted line-ending warnings only.

## Reconciled requirement and scenario map — 2026-07-25 Apply

| Requirement | Scenario coverage | Implementation and evidence |
| --- | --- | --- |
| `distribution-boundary`: include-only payload | Human audit; undelivered capability absent | `.openspec-kit/distribution.txt` contains exactly `.agents/skills/` and `.openspec-kit/`. Enumeration found only the three implemented skill directories, each containing only `SKILL.md`. |
| `distribution-boundary`: repository-scoped skill location | Codex discovers custom skills | `.agents/skills/roadmap-develop/SKILL.md`, `.agents/skills/change-initiate/SKILL.md`, and `.agents/skills/change-update/SKILL.md` are the only distributable custom workflow entries. Discovery itself remains an owner-observed fact. |
| `governed-work`: proportionate change-local records | Detailed research; concise inline context | `.openspec-kit/GOVERNANCE.md` and both planning skills preserve schema authority and optional linked support records. This change uses `research.md`, `findings.md`, and `evidence.md` for substantial content rather than creating placeholders or a parallel ledger. |
| `governed-work`: phase-first operating-mode routing | Work routing; roadmap and standalone changes; follow-up continuity; repository non-activation; direct questions; transition declaration; every-response state; lightweight prompt work | `.openspec-kit/GOVERNANCE.md` owns the ordered phase-first algorithm and five-field transition/footer schema. `.openspec-kit/templates/agents-block.md` and the identical root `AGENTS.md` block make the footer always-on. The README, roadmap guide, brief, and both planning skills apply current-session continuity and treat repository state as evidence only. |
| `governed-work`: canonical stops | Continue in-scope work; complete; approval required; blocked; material revision | Governance defines the three stops, broadened revision trigger, full handoff, and one-next-action boundary. Both planning skills reference it and retain their phase-specific stop boundaries. |
| `governed-work`: ordinary scoped Git checkpoints | Safe state-changing handoff; pending plan; unrelated dirt; inseparable edits; unsafe checkpoint | The operations standard owns the complete procedure and the planning skills reference it. A safe handoff automatically stages and commits exact action-owned paths; unrelated dirt remains unstaged; failed validation, unsafe partial state, and inseparable overlap stop before commit. |
| `change-planning-actions`: governed initiation | Roadmap item; standalone change; missing corresponding item | `change-initiate` reads the required governance and standards, declares the five transition fields, scopes one target, grounds standalone work in repository evidence, and routes strategic uncertainty to `roadmap-develop`. |
| `change-planning-actions`: roadmap-derived scope and integration | Supported roadmap item; invalidated item | `change-initiate` reads the roadmap, brief, predecessor evidence, current repository/conflict state, and later boundaries in order, then checks objective advancement and routes a material roadmap mismatch to `roadmap-develop`. |
| `change-planning-actions`: adaptive upstream workflow | Clear Propose; Explore then Propose; decision-valued Continue; clear Fast-forward remainder | `change-initiate` separates uncertainty from artifact cadence, uses resolved CLI instructions, continues through the complete artifact graph, and applies one quality gate to every route. |
| `change-planning-actions`: durable roadmap trace and mechanical status | Ready item enters initiation; bootstrap inactive planning; standalone change | `change-initiate` requires the complete proposal-owned trace or `Roadmap: None — change-driven`, mechanically moves a normally eligible selected Ready item to Active at formal entry, and preserves a recorded exception that permits inactive early planning. |
| `change-planning-actions`: apply-readiness quality gate | Gate passes; initial feedback; incomplete plan | `change-initiate` reviews dependencies and the complete plan, reconciles initial feedback within unfinished initiation, runs strict validation, and checks requirements, design, tasks, documentation, validation, real use, acceptance, non-goals, and one-Apply feasibility. |
| `change-planning-actions`: execution-approved initiation boundary | Pending feedback or execution; execution invocation; plan-only approval; unfinished continuation; revision re-entry; read-only question | `change-initiate` checkpoints coherent pending plans and accepts feedback; `change-execute` invocation records approval of the current unchanged plan and continues without another routine approval; plan-only approval remains explicit; completed initiation is terminal. |
| `change-planning-actions`: secondary outcome-preserving planning revision | Execution/review finding; owner feedback; embedded approval; fresh session; standalone stop; changed local intent; roadmap mismatch; independent work; no correction | `change-update` uses the broadened material trigger, retains outcome/roadmap/coherence tests, supports embedded and standalone use, refuses implementation edits, routes strategy or independent outcomes appropriately, and does not manufacture an update. |
| `change-planning-actions`: durable approved revision record | Detailed finding; newly discovered revision | `change-update` requires the governing phase to preserve the finding, why revision is required, and one consolidated exact set while leaving the approved plan unchanged until approval. It limits reconciliation to that set and requires new approval for new material revisions. |
| `change-planning-actions`: real planning-action acceptance | Structural checks; successor success/failure; genuine correction; no correction | The real owner-driven update is preserved in `findings.md` and the implementation now carries its approved delta. Strict validation, 15 focused behavioral assertions, exact managed-block/distribution/skill-payload checks, 18-file local-link validation, and `git diff --check` passed. These structural observations do not prove owner-perceived readability or the post-archive successor behavior. |

The focused assertions covered phase-first routing, current-session continuity,
repository-state non-activation, the initiation terminal guard and redirects,
the five-field transition and every-response footer, the broadened update
trigger, artifact-specific update mechanics, pre-approval preservation, exact
managed-block identity, the two-entry distribution, and the three-skill
payload. No helper executable, controller, lifecycle state, generated inventory,
or synthetic acceptance repository was added.

Operational acceptance for the genuine `change-update` invocation is now
structurally ready for owner observation: the approved planning revision has
been reconciled into implementation, strict validation and focused checks pass,
and this Apply will return with the new five-field footer. Do not claim the
owner-observed readability and continuity facts until the owner confirms them.
The post-archive `change-initiate` successor scenario remains intentionally
pending.

## Final implementation checkpoint

Reviewed action-owned implementation paths:

- `.agents/skills/change-initiate/SKILL.md` and
  `.agents/skills/change-update/SKILL.md`;
- `.openspec-kit/distribution.txt`, `GOVERNANCE.md`, `README.md`, the
  change-boundary standard, roadmap guide, and managed block template;
- the corresponding marked block in root `AGENTS.md` and the canonical roadmap
  brief; and
- this active change's schema artifacts, `tasks.md`,
  [research.md](research.md), [findings.md](findings.md), and this record.

Final checks after the evidence and task-ledger reconciliation:

- `openspec.cmd validate add-change-planning-actions --strict` passed with
  `Change 'add-change-planning-actions' is valid`;
- all repository-local Markdown link targets resolved across the 18 scoped
  implementation and context files; and
- `git diff --check` passed with line-ending warnings only.

The index remains unchanged and no commit was made because no exact staging or
commit authority was granted. The unrelated starting dirt remains preserved:
the deletion of `BOOTSTRAP.md`, root `README.md`,
`roadmaps/references/README.md`, and the non-action portions of `AGENTS.md` and
the roadmap brief. Tasks 6.1 and 6.2 remain open for fresh-session owner
observation and confirmation; structural evidence is not substituted for those
facts. Do not begin implementation review, archive, successor initiation, or
delivery without separate explicit owner authority.

## Canonical instruction ownership revision — 2026-07-25

The owner reviewed the first Apply reconciliation and approved a further
outcome-preserving revision with “apply change.” The durable finding and exact
revision set are recorded in [findings.md](findings.md). The revised plan now
requires read-only target qualification before formal wrapper entry, retains
embedded Update as a subordinate workflow under its governing phase, assigns
each shared instruction one canonical owner, and adds an explicit
owner-and-consumer sweep for shared instruction changes.

The planning reconciliation does not itself prove that the streamlined skills
are readable or operationally correct. Implementation, strict validation,
focused ownership checks, link checks, changed-path review, and the final
owner-observation obligations remain pending.

### Reconciled implementation and structural evidence

The approved implementation now assigns:

- the exact five-field state schema only to `.openspec-kit/GOVERNANCE.md`;
- always-loaded qualification and footer triggers to the identical managed
  block template and root `AGENTS.md` block;
- reusable update-versus-new classification to the change-boundary standard;
- instruction-surface ownership and consumer-sweep rules to the documentation
  standard;
- target qualification and ordered procedure to `roadmap-develop`,
  `change-initiate`, and `change-update`; and
- orientation or durable rationale, without copied procedures, to the kit
  README, roadmap guide, and project roadmap brief.

Focused validation on 2026-07-25:

- `openspec.cmd validate add-change-planning-actions --strict` passed with
  `Change 'add-change-planning-actions' is valid`;
- 14 canonical-ownership and qualification-order assertions passed;
- a repository search found the exact bold-labelled state schema only in
  `GOVERNANCE.md`;
- the managed template and root block matched exactly;
- the distribution file retained exactly `.agents/skills/` and
  `.openspec-kit/`;
- every repository-local Markdown target resolved across 20 scoped
  implementation and context files; and
- `git diff --check` passed with line-ending warnings only.

The complete action-owned tracked diff and both untracked planning-skill files
were reviewed. The index remains empty and no commit was made. The unrelated
deletion of `BOOTSTRAP.md`, edits to root `README.md` and
`roadmaps/references/README.md`, and pre-existing non-action portions of root
`AGENTS.md` and the roadmap brief remain preserved.

These checks prove structural ownership, reference integrity, and plan
coherence. They do not replace the fresh-session owner observations still
required by tasks 6.1 and 6.2.

## Combined-approval change-update — 2026-07-25

The owner invoked `change-update` in a separate session to clarify correction
and execution authority, documentation ownership routing, governed-state
anchoring, prompt-driven limits, wrapper discovery, and the final-response
trigger. Before approval, the action:

- qualified this complete roadmap-linked change and reconstructed its planning,
  implementation, support records, roadmap trace, accepted specs, and Git
  checkpoint;
- inspected task `019f9b13-6648-7dd3-9a4e-72a8b4e7f288` and confirmed that its
  successful combined behavior followed an exact planning-plus-implementation
  proposal and the owner's `apply change` approval;
- recorded one exact revision set in [findings.md](findings.md) while leaving
  approved planning artifacts and implementation unchanged; and
- revised that pending set after owner feedback to require an explicit
  plan-only or plan-and-execute disposition.

The owner then responded `approved` to the exact set and recommended
plan-and-execute disposition. The planning-only reconciliation covers the
proposal, design, affected delta specifications, tasks, research, findings, and
this evidence record. Strict planning validation must pass before the action
uses the same approval to enter the listed Apply scope. No second routine
approval is required, but any new material consequence outside the approved set
must stop.

This invocation can prove approval composition and the absence of a redundant
planning-to-execution handoff only after the approved implementation and
focused validation finish. It cannot by itself close the broader fresh-session
owner-observation obligations in tasks 6.1 and 6.2.

### Reconciled implementation and focused validation

The approved plan-and-execute sequence completed without an intermediate owner
handoff:

- `.agents/skills/change-update/SKILL.md` now requires a plan-only or
  plan-and-execute disposition, distinguishes retained from amended Apply
  scope, preserves Update as planning-only, continues through combined
  authority without a redundant stop, and returns remediation for independent
  re-review.
- `.openspec-kit/GOVERNANCE.md` now establishes governed state before response
  or action, treats prompt-driven as a governed fallback, constrains direct
  writes and explicit bypasses, links all three current wrappers, and defines
  composable planning and execution authority with canonical stop conditions.
- `.openspec-kit/standards/documentation.md` now routes by subject, audience,
  and owner across distributable kit documentation, project documentation,
  specifications, OpenSpec changes, roadmaps, and dual-audience updates.
- `.openspec-kit/templates/agents-block.md` and the marked root `AGENTS.md`
  block remain identical at exactly 25 lines and now make the governed
  repository anchor, state-establishment order, prompt-driven safety boundary,
  pre-write declaration, and every-final-response footer trigger explicit.
- `.openspec-kit/README.md` remains orientation-only while linking the
  documentation router and three current wrapper entry points.

Focused checks on 2026-07-25:

- `openspec.cmd validate add-change-planning-actions --strict` passed.
- 21 focused assertions passed for governed-state establishment, ordered
  continuation, prompt-driven fallback and bypass, wrapper links, plan-only and
  plan-and-execute authority, no redundant stop, independent re-review,
  Update procedure, documentation routing, managed-block identity, and the
  25-line managed-block cohesion trigger.
- A repository search found the exact bold-labelled `Phase` state field only
  in `.openspec-kit/GOVERNANCE.md`.
- Repository-local Markdown links resolved across the 14 scoped planning,
  implementation, documentation, instruction, and support-record files.
- `git diff --check` passed with line-ending warnings only.
- The index remained empty; no staging or commit authority was granted.

This run operationally demonstrates that an exact plan-and-execute approval can
move from planning reconciliation into implementation without a redundant
approval. It structurally demonstrates the review-remediation, documentation
routing, prompt-driven safety, wrapper discovery, and final-footer contracts.
The owner must still observe and confirm the delivered behavior before tasks
6.1 and 6.2 can be closed; those tasks remain pending rather than being inferred
from structural checks or this record.

## Documentation-map and governance-cohesion update — 2026-07-25

The owner reviewed the first documentation router and governed-entry
implementation, identified a further material correction, and approved the
exact plan-and-execute set recorded in [findings.md](findings.md) with
`approved`.

The approved planning reconciliation:

- replaces the ambiguous “normal documentation surfaces” default with root
  `README.md` plus `/docs`;
- assigns exact active and archive lifecycle locations to OpenSpec changes and
  roadmaps with linked support documents;
- separates shared documentation-writing rules from the project file map;
- keeps the state and authority decision path in `GOVERNANCE.md` while routing
  record, checkpoint, and detailed handoff procedure to one operational
  standard;
- makes prompt-driven escalation explicit for durable core functionality and
  multi-change strategy; and
- requires direct discovery links without duplicating the canonical state
  schema.

The Dagster ETL audit is recorded in [research.md](research.md). This entry
records approval and planning intent only. Implementation results, focused
validation, and remaining owner-observation limitations are added after the
approved Apply scope completes.

### Reconciled implementation and focused evidence

The approved plan-and-execute sequence completed without a redundant approval:

- `.openspec-kit/standards/documentation.md` now owns concise shared
  documentation decisions, routing, canonical ownership, writing,
  progressive-disclosure, and maintenance rules.
- `.openspec-kit/standards/documentation-map.md` defines default kit and
  project placement, the root `README.md` and `/docs` project map, exact
  OpenSpec and roadmap active/archive lifecycle locations, concrete examples,
  and the optional human-visible `docs/documentation-map.md` project overlay.
- `.openspec-kit/standards/operations-and-handoffs.md` now owns proportionate
  change-local records, the explicit-path Git checkpoint, and detailed handoff
  procedure.
- `.openspec-kit/GOVERNANCE.md` retains governed-state establishment,
  authority, modes, continuation, stops, safety, the canonical state block, and
  final-footer semantics. It is 200 lines after the responsibility split,
  compared with 223 before it.
- all three distributable planning skills load the operational standard and
  use its checkpoint and handoff contracts; skills that create or revise
  durable knowledge also load the documentation map.
- the identical managed block and root copy remain exactly 25 lines, link
  directly to the governed-state and canonical-state sections plus all three
  wrappers, and distinguish lightweight direct maintenance from durable core
  or strategic work.

Focused validation on 2026-07-25:

- strict OpenSpec validation passed;
- 15 focused ownership, routing, cohesion, state-schema, managed-entry, and
  skill-consumer assertions passed;
- all repository-local Markdown targets resolved across 27 scoped files;
- the managed template and marked root block matched exactly;
- `git diff --check` passed with line-ending warnings only; and
- the index remained unchanged and no commit was made.

These checks prove structural routing, canonical ownership, link integrity,
and planning/implementation coherence. They do not prove owner-perceived
readability, fresh-session routing, or usability. Tasks 6.1 and 6.2 remain open
until the owner observes and confirms the required behavior.

### Documentation-map correction and roadmap evidence

Owner review produced a genuine outcome-preserving correction after the first
map implementation:

- the default map is now
  `.openspec-kit/standards/documentation-map.md`, covering kit, project,
  OpenSpec, and roadmap surfaces rather than being named only for project
  documentation;
- `docs/documentation-map.md` is defined as an optional human-visible
  project-owned overlay for actual audiences, locations, synchronization or
  publishing, validation, and significant gaps, not a generated exhaustive
  inventory;
- governance, kit orientation, the universal documentation standard, all three
  planning skills, and the planning-action requirement use the renamed
  canonical surface; and
- the roadmap retains delivery before the renamed
  `add-documentation-management` item, names `manage-documentation`, records
  the Dagster-derived procedure and later physical consolidation, and makes
  toolkit installation depend on documentation management.

This correction does not implement `manage-documentation`, create the project
overlay, or move the kit's current `docs/` and `standards/` directories. Those
remain explicit work and proof for the later roadmap item.

Focused validation after the correction:

- `openspec validate add-change-planning-actions --strict` passed;
- all scoped repository-local Markdown links resolved;
- the old implemented map path is absent and the renamed path exists;
- exactly the three current planning skills load `documentation-map.md`;
- the standards directory contains the eight standards described by the
  current brief;
- the live consumer sweep found no stale `project-documentation.md`,
  `project-docs`, or `add-project-docs-integration` reference outside the
  historical finding, rename record, and Dagster source-skill name; and
- `git diff --check` passed with line-ending warnings only.

The index and history remain unchanged. Tasks 6.1 and 6.2 remain open because
structural validation does not replace the required fresh-session owner
observation.

## Fresh-session owner acceptance — 2026-07-26

The owner reviewed the recent source-repository session logs and confirmed:

> The recent fresh sessions made the governed state, approval boundary, current
> phase, and reason for returning control readable and predictable. The shorter
> governance front door and direct links were sufficient to route questions,
> roadmap work, and change updates correctly.

The acceptance review used real work in this repository rather than a fixture
or purpose-built acceptance repository:

- task `019f9b13-6648-7dd3-9a4e-72a8b4e7f288` exercised an embedded
  `change-update` under Apply. The owner approved the exact consolidated
  planning-and-implementation revision with `apply change`; the action
  reconciled and strictly validated planning first, resumed the listed
  implementation without a redundant approval, preserved unrelated dirty
  work, reported the empty index and unstaged checkpoint, and stopped at the
  remaining acceptance boundary.
- task `019f9b62-0698-7151-b8d6-2b212974e981` exercised a fresh standalone
  `change-update`. It treated the prior Apply and repository status as evidence
  rather than current-session activation, qualified the roadmap-linked target,
  durably recorded the exact proposed set while leaving the approved plan
  unchanged, offered predictable plan-only and plan-and-execute dispositions,
  stopped for approval, and after the owner's `approved` response completed
  planning reconciliation, implementation, validation, checkpoint reporting,
  and the final state footer without another routine approval.
- the same fresh update session exercised the explicit root `README.md` and
  `/docs` project map, OpenSpec and roadmap active/archive lifecycle routing,
  durable-core and multi-change prompt escalation, direct canonical-state and
  wrapper discovery, and the split between governance state/authority rules
  and operational record/checkpoint/handoff procedure.
- task `019f9c7a-fd21-7751-96a9-a659311cd6d1` began with questions and
  read-only feedback that remained prompt-driven despite the active roadmap and
  change. It retained conversational continuity across follow-ups, routed a
  strategic sequence decision through `roadmap-develop`, entered
  `change-update` only after the owner authorized roadmap and active-change
  edits, kept those scopes distinct, preserved delivery before documentation
  management, reconciled the documentation-map correction, validated it, and
  returned with the canonical state footer and checkpoint.
- task `019f99a2-5416-79f0-8b86-b98e78496b8d` records the earlier incorrect
  change-driven classification, the owner's roadmap-context correction, and
  the planning revision that made the final phase-first routing rule explicit.
  It is regression provenance rather than acceptance proof of the corrected
  implementation.

Together these observations provide operational evidence for skill discovery,
phase-first mode selection, repository-state non-activation, continuity across
questions and read-only feedback, readable opening declarations and final
footers, roadmap fidelity, approval control, durable reconstruction,
checkpoint reporting, canonical stops, documentation and lifecycle routing,
prompt-driven escalation, direct canonical-state discovery, and the shorter
governance front door. They also complete `change-update` acceptance for a
genuine owner-driven, outcome-preserving correction: the sessions preserved the
finding, enforced consolidated approval, reconciled planning and implementation
within the declared disposition, validated the result, protected unrelated Git
state, and stopped at the authorized boundary.

Structural checks remain evidence only for the terminal `change-initiate`
guard and redirect implementation. The narrow bootstrap exception deliberately
defers the real successor invocation until after archive. Task 6.3 preserves
that obligation: the planning roadmap item remains Active and delivery remains
inactive until `change-initiate` successfully creates the real
`add-change-delivery-actions` plan, or failure evidence is recorded and the
planning actions are corrected. This deferred initiation exercise is not
claimed as completed by the fresh-session acceptance above.

Focused reconciliation on 2026-07-26 confirmed that strict OpenSpec validation
passes 1/1 with no issues and the apply ledger reports 50/50 tasks complete.
Direct review of the two evidence-owned files found no trailing whitespace.
The index remains empty; no staging, commit, archive, roadmap transition,
successor initiation, or delivery was performed.

## Owner-approved successor-initiation exception — 2026-07-26

The first invocation of `change-initiate add-change-delivery-actions` correctly
qualified the roadmap dependency and stopped because this planning change was
still active. The owner then explicitly approved a narrow exception:

> exception approved. this is evidence that will be used to complete the prior
> change.

The exception permits the real `add-change-delivery-actions` successor plan to
be created and presented for approval before this change archives, so the
invocation can provide the deferred operational evidence required by task 6.3.
It does not approve the resulting delivery plan, authorize delivery
implementation, waive this change's remaining completion and archive
obligations, or begin review, completion, roadmap transition, staging, or
commit.

The successor initiation entered roadmap-driven change initiation with exact
write authority for its new change root, this evidence record, and—only after
separate plan approval—the roadmap's mechanical planning-Done/delivery-Active
transition. The delivery proposal records the exception and makes accepted,
archived planning actions an Apply precondition. This preserves the dependency
and stop boundary while allowing the owner to judge the planning skill against
the actual successor rather than a synthetic scenario.

## Real-use correction from successor initiation — 2026-07-26

Owner review accepted the bootstrap exception as valid exceptional evidence but
identified three genuine workflow defects in the observed normal contract:

- asking for a separate `approved` response after the plan was perfected added
  ceremony because `change-execute <change>` is the intended approval signal;
- the roadmap still reported the planning item Ready although initiation and
  implementation were already underway; and
- the explicit-path checkpoint stopped with an empty index and no commit,
  while the owner expects each safe state-changing wrapper handoff to create a
  bounded local commit automatically.

The owner approved the exact plan-and-execute correction in
[findings.md](findings.md). The reconciled contract now makes normal initiation
move its selected eligible Ready item to Active, checkpoints coherent pending
plans, treats execution invocation as approval of the unchanged plan, and
automatically commits only reviewed action-owned paths at safe handoffs. The
early delivery plan remains Proposed under the accepted bootstrap exception
until the predecessor completion gate; the correction does not infer delivery
authority.

Focused correction validation passed:

- strict OpenSpec validation passed for `add-change-planning-actions`;
- five focused activation, execution-approval, automatic-commit, no-push, and
  roadmap-status assertions passed;
- the active normative consumer scan found no stale explicit-commit-authority,
  approval-time activation, or separate plan-approval wording;
- all links resolved across 28 scoped Markdown files and the installable
  `AGENTS.md` template links resolved from the consumer root;
- direct whitespace inspection passed across 33 action-owned files; and
- `git diff --check` passed with line-ending warnings only.

The checkpoint handoff reports the resulting local commit SHA. The successor
plan is validated and committed separately so the two action boundaries remain
inspectable.

## Verification and readability remediation — 2026-07-26

The owner-approved plan-and-execute correction was implemented after the
independent verification finding:

- governance now keeps the state algorithm, exact five-field declaration,
  universal authority invariants, canonical stops, safety, and footer
  semantics;
- the operations standard solely owns support-record, checkpoint, and detailed
  handoff procedure;
- planning skills retain target qualification and phase procedure while
  loading shared standards at their points of need;
- the roadmap guide owns the roadmap model and project-artifact boundaries;
- the documentation standard classifies ownership while the documentation map
  owns concrete placement;
- the current roadmap reflects the exercised early successor plan and the
  actual next verification action; and
- the roadmap brief changed only its obsolete distribution root, operational
  ownership claims, and post-archive-only successor statement. No product
  rationale, decision, rejected path, evidence, sequence rationale, or revision
  trigger was deleted or restructured.

Focused evidence:

- strict OpenSpec validation passed with 1/1 valid changes and no issues;
- the current requirement table maps all 18 affected requirements;
- all 93 repository-local links across 30 scoped Markdown files resolved;
- the 25-line managed root block exactly matched its template;
- active canonical-owner and stale-current-state searches found no live
  contradiction; remaining `same intent` text is historical provenance;
- normalized cross-file inspection found no exact repeated sentence of at
  least 70 characters across the distributable Markdown surfaces;
- governance decreased from 210 lines and 1,425 words to 168 lines and 1,062
  words, while the kit README decreased from 62 lines and 399 words to 54 lines
  and 306 words; and
- `git diff --check` passed apart from non-failing line-ending notices.

These checks prove structure, ownership, link integrity, and reduced
duplication. Fresh owner observation of the revised governance front door
remains required before task 12.5 and readability acceptance can close.

## Plain-language workflow and roadmap ownership — 2026-07-26

The owner approved the exact plan-and-execute terminology and ownership
correction and added commit-status reporting to the closing block.

Implemented result:

- installed runtime guidance uses **governed skill** and **Requested skill
  check** instead of unexplained wrapper terminology;
- governance uses **Approval and scope rules** and defines one universal
  **Clear communication** rule;
- the documentation standard references that rule instead of repeating it;
- normative roadmap rules live in
  `.openspec-kit/standards/roadmaps.md`, while the kit README gives people a
  concise overview;
- the roadmap standard links the change-boundary rules and requires the
  smallest sequence that reaches the objective while every item remains one
  coherent governed execution;
- the mixed-audience `.openspec-kit/docs/roadmaps.md` guide is removed; and
- the canonical closing block includes `Checkpoint / commit`, while the
  managed block refers to every required field without copying their count.

Focused evidence:

- strict OpenSpec validation passed;
- all 96 repository-local links across 30 scoped Markdown files resolved;
- the managed root block exactly matched its 25-line template;
- the distribution file remained the exact two-entry payload;
- active installed guidance contained no `wrapper`, `Wrapper qualification`,
  `Authority invariants`, five-field count, roadmap-guide, or
  `docs/roadmaps.md` reference;
- no exact repeated sentence of at least 70 characters remained across
  distributable Markdown surfaces;
- governance measured 162 lines and 1,010 words, compared with 210 lines and
  1,425 words before the readability work; and
- the roadmap standard measured 82 lines and 466 words after the bounded-item
  rule was completed.

Structural checks do not prove perceived readability. Fresh owner observation
remains the final acceptance gate.

## Fresh readability acceptance — 2026-07-26

After independent verification identified fresh owner readability observation
as the only remaining archive blocker, the owner responded `apporved.` directly
to that gate. The response was treated as explicit acceptance of the revised
governance and workflow guidance. This closes the owner-observed readability
condition without treating structural checks as its substitute.
