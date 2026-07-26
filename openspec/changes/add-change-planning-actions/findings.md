# Planning-action findings

## 2026-07-25 — declaration continuity and update semantics

### Trigger and authority

The owner reviewed the first implementation of `change-initiate`,
`change-update`, and the shared governance contract and requested a
`change-update` assessment. The comments identify one consolidated,
outcome-preserving correction concerning:

- where the action declaration appears and how often it is repeated;
- the decision tree for selecting operating mode; and
- the range of learning or feedback that can require a planning update.

This record preserves the finding and exact proposed revision set before any
approved planning artifact or implementation is changed.

### Current primary evidence

The current Codex manual was fetched on 2026-07-25. Its
[AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
states that Codex reads applicable `AGENTS.md` files before doing work and
builds an instruction chain from global guidance through the repository to the
current directory. It recommends repository `AGENTS.md` for durable team
behavior and global `~/.codex/AGENTS.md` for personal defaults across
repositories.

The manual's skill guidance distinguishes skills as discoverable reusable
workflows whose metadata is available for selection. A skill is therefore the
right owner for its entry procedure, but it cannot reliably own a rule that
must apply when no skill is invoked.

Implication: the installed repository's managed root `AGENTS.md` block must
contain the concise always-on rule. `.openspec-kit/GOVERNANCE.md` should own
the complete semantics and exact footer contract, while every governed skill
references that shared contract. A personal global `~/.codex/AGENTS.md` is the
corresponding surface only if the owner wants the same behavior outside
repositories that install this kit.

### Findings and recommendation

1. **Keep two declarations with different purposes.** At the beginning of a
   new nontrivial state-changing action, the selected skill repeats what it
   understands it is authorized to do before editing. At the end of every
   final response—including questions, read-only analysis, progress reports,
   approval stops, and completed work—the agent repeats the state it is handing
   back. The current artifacts specify the first behavior and only a partial
   handoff; they do not require the second consistently.
2. **Make the final declaration a literal footer.** Every final response ends
   with `Mode`, `Action`, `Target`, `Authority`, and `Allowed changes`, followed
   by `Control returned because`. `Action` is the workflow phase, so a separate
   `Phase` field would duplicate state. The footer reports the state after the
   response; its authority or allowed changes may therefore be narrower than
   the opening declaration.
3. **Use an ordered mode decision tree.** First inherit an active governed
   action until it reaches a canonical stop or the owner materially changes
   it. If no action is active, choose roadmap-driven when developing a roadmap
   or acting on an approved roadmap item or traced change; otherwise choose
   change-driven for one standalone OpenSpec change with no roadmap
   relationship; otherwise choose prompt-driven. Select the wrapper/action
   separately. Complexity, read/write status, Explore, questions, and feedback
   never determine mode.
4. **Broaden the update trigger.** “Materially inaccurate” is only one example.
   A planning update is warranted when new evidence, owner feedback, observed
   behavior, or a changed owner preference or local intent requires a material
   revision to approved planning artifacts. The safety gates remain the same:
   preserve the ultimate outcome and roadmap fit, retain one coherent change,
   record one exact revision set, and obtain approval before editing.
5. **Make upstream mechanics explicit.** The installed OpenSpec 1.6.0 update
   workflow uses `openspec status --change <name> --json` to discover existing
   artifact paths and requests `openspec instructions <artifact-id>` only when
   a substantial artifact rewrite needs its rules or template. There is no
   `openspec instructions update` artifact. The wrapper should state this
   directly.

### Owner clarification: one state schema, two placements

The owner clarified that the opening block is specifically a **phase
transition declaration**, not a generic action declaration. This clarification
supersedes the field names proposed in findings 1 and 2 above.

Use the same state schema in both placements:

- `**Phase:**` the phase being entered at transition time, or the current phase
  being handed back in a footer;
- `**Approval evidence:**` the exact owner instruction, approved artifact, or
  recorded approval that authorizes the phase;
- `**Mode:**` the operating mode selected by the inheritance-first decision
  tree;
- `**Change / roadmap:**` the selected standalone change, roadmap objective and
  item, or `None` for prompt-driven work; and
- `**Approved scope:**` the exact kinds of work or paths authorized.

At each phase transition, the responsible skill presents this block before
phase work so the owner can correct a misunderstanding. Every final response,
whether or not a transition occurred, ends with the same five fields followed
by `**Control returned because:**`. The footer describes the state and
authority that remain after the response.

### Exact proposed revision set

No file below is authorized for revision until the owner approves this set.

1. **Approved planning artifacts**
   - `proposal.md`: broaden the motivation and outcome language from
     inaccuracy-only to material revision required by new information,
     feedback, observed behavior, or changed owner intent; add the universal
     response-footer outcome.
   - `design.md`: replace the current “declare again only when fields change”
     decision with the two-declaration design; record the ordered mode decision
     tree, footer placement, `Action`-as-phase interpretation, and instruction
     placement rationale.
   - `specs/governed-work/spec.md`: require the ordered mode decision tree, the
     exact phase-transition declaration schema, and the same state-and-control
     footer at the end of every final response, including unchanged follow-ups.
   - `specs/change-planning-actions/spec.md`: broaden the update trigger and
     durable finding language; add scenarios for owner feedback and a changed
     detail after seeing behavior in practice.
   - `tasks.md`: reopen the affected governance, initiation, update,
     verification, and acceptance tasks; map them to this findings record.

2. **Distributable implementation and guidance**
   - `.openspec-kit/GOVERNANCE.md`: replace the verbose mode prose with the
     ordered inheritance-first decision tree and define the exact final footer.
   - `.openspec-kit/templates/agents-block.md` and the identical marked block
     in root `AGENTS.md`: state the always-on final-footer rule directly and
     route its details to governance while preserving project-owned text.
   - `.agents/skills/change-initiate/SKILL.md`: replace its generic opening
     declaration with the exact phase-transition declaration and reference the
     shared every-final-response footer.
   - `.agents/skills/change-update/SKILL.md`: broaden its trigger and finding
     terminology, state the upstream artifact-specific mechanics, use the exact
     phase-transition declaration, and reference the shared footer.
   - `.openspec-kit/standards/change-boundaries.md`: define material revision
     broadly rather than as inaccuracy alone.
   - `.openspec-kit/README.md` and `.openspec-kit/docs/roadmaps.md`: align the
     concise user-facing routing and correction descriptions.

3. **Project-owned durable context and evidence**
   - `roadmaps/openspec-governance-kit-v1-roadmap.md` and
     `roadmaps/openspec-governance-kit-v1-brief.md`: replace stale
     “same-intent” or inaccuracy-only wording without changing objective,
     sequence, status, or proof boundaries.
   - `research.md`: add the current Codex instruction-surface evidence and the
     upstream Update mechanics observed during this real invocation.
   - `evidence.md`: record this invocation as real `change-update` evidence,
     distinguishing the observed pre-approval behavior from acceptance that
     remains pending until the approved revision is applied and validated.

### Approval boundary

Approval of this consolidated set would authorize only the listed planning,
skill, governance, documentation, roadmap-wording, research, evidence, and task
edits. It would not authorize implementation review, archive, successor
initiation, staging, commit, or delivery. Any newly discovered material
revision would be presented for separate approval.

### Approval and disposition

The owner approved this consolidated revision set with “approval granted” on
2026-07-25. The update phase reconciled the existing proposal, design, delta
specifications, and task ledger plus this change's visible research and evidence
records. In accordance with the planning-only update boundary, the delivered
skills, kit governance, documentation, managed root `AGENTS.md` block, and
roadmap wording remain for a separately entered Apply phase. No additional
material revision was discovered.

## 2026-07-25 — session phase activation and terminal initiation

### Trigger and authority

The owner identified a second material planning correction after reviewing the
approved reconciliation. This invocation authorizes assessment and preservation
of an exact proposed revision set only. The previously approved planning
artifacts and the delivered implementation remain unchanged pending separate
approval of this set.

### Findings

1. **Workflow phase must be resolved before operating mode.** A governed mode
   exists only because the current request explicitly invokes a governed
   workflow phase or directly continues the same phase in the current
   conversation. After resolving that phase, its selected target determines
   mode: roadmap development or a phase targeting an approved roadmap item or
   roadmap-traced change is roadmap-driven; a phase targeting one standalone
   OpenSpec change is change-driven; without a governed phase, the response is
   prompt-driven.
2. **Repository state never activates session state.** An OpenSpec status,
   active roadmap item, change directory, approval record, or other durable
   artifact is evidence available to a selected phase. Its mere existence
   SHALL NOT enter, resume, or infer that phase for an unrelated current
   request. “Active phase” must therefore be replaced by the defined term
   **current session phase**: a phase explicitly invoked in the conversation
   and not completed, superseded, or abandoned. A direct answer supplying an
   identified in-phase approval, decision, or blocker resolution may continue
   that phase; a later workflow phase still requires its own invocation.
3. **`change-initiate` needs a terminal re-entry guard.** The current skill
   does not explicitly reject re-entry after it has produced an apply-ready
   plan, recorded owner approval, performed any authorized mechanical roadmap
   transition, and returned `Complete`. That omission could let an approved
   plan be revised under initiation authority. Initial feedback and requested
   approval may continue an unfinished initiation, but completed initiation is
   terminal for that change. A later material planning revision routes to
   `change-update`; implementation routes to Apply; a question alone remains
   prompt-driven. Durable OpenSpec status is used to verify this guard, not to
   activate initiation.
4. **Task 6.3 records a future obligation; it does not claim the future
   observation.** Its checked state is defensible because its executable verb
   is “Record,” and the post-archive transition is recorded in `design.md`,
   the delta specification, and `evidence.md`. The actual invocation cannot
   happen before this bootstrap change archives. The wording should be
   clarified so completion means only that the obligation and failure behavior
   are durable. Operational initiation evidence will be produced afterward,
   when the owner invokes `change-initiate` for
   `add-change-delivery-actions`; it must not be claimed as present evidence
   for this change.

### Exact proposed follow-up revision set

No approved planning artifact or implementation file is authorized for this
follow-up until the owner approves this set.

1. **Planning artifacts**
   - `proposal.md`: describe phase-first routing, repository-state
     non-activation, and terminal initiation as part of the governed planning
     outcome.
   - `design.md`: replace the mode-first ordered decision with a phase-first
     algorithm; define current session phase and its continuation boundary;
     state that repository surfaces are evidence rather than activation; and
     make completed initiation non-reentrant.
   - `specs/governed-work/spec.md`: require phase selection before mode,
     prohibit phase inference from repository status alone, and add scenarios
     for an unrelated request in a repository with active artifacts and a
     direct continuation of an explicitly waiting phase.
   - `specs/change-planning-actions/spec.md`: add an initiation finality
     requirement and scenarios for unfinished initial planning, an already
     approved plan needing revision, an implementation request, and a
     read-only question.
   - `tasks.md`: reopen the affected governance, initiation, verification, and
     evidence work; clarify task 6.3 as completion of the durable
     post-archive obligation only, without claiming the later operational
     observation.

2. **Implementation and guidance for a later Apply phase**
   - `.openspec-kit/GOVERNANCE.md`,
     `.openspec-kit/templates/agents-block.md`, root `AGENTS.md`,
     `.openspec-kit/README.md`, and `.openspec-kit/docs/roadmaps.md`: implement
     concise phase-first routing and the repository-state non-activation rule
     at the appropriate instruction layers.
   - `.agents/skills/change-initiate/SKILL.md`: resolve current session phase
     before mode and add the explicit terminal re-entry guard and redirects.
   - `.agents/skills/change-update/SKILL.md`: use the shared current-session
     definition and phase-first transition declaration without implying that
     an artifact status resumes a phase.
   - `.openspec-kit/standards/change-boundaries.md`: distinguish unfinished
     initial planning from a material revision to an approved plan.
   - `research.md` and `evidence.md`: record the resolved semantics, focused
     checks, and the limitation that successor initiation remains a
     post-archive observation.

3. **Strategic records**
   - No roadmap objective, item, sequence, status, or proof boundary changes.
     The existing roadmap and brief need edits only if focused stale-wording
     review finds language that incorrectly treats repository status as
     session activation or claims the future successor observation.

### Approval boundary

Approval would authorize reconciliation of only the planning and support
records in item 1 plus `research.md` and `evidence.md`. It would not authorize
the implementation or guidance edits in item 2, roadmap changes, Apply,
review, archive, successor initiation, staging, or commit. Those implementation
edits would remain tasks for a separately invoked Apply phase.

### Approval and disposition

The owner approved this follow-up revision set with “approved” on 2026-07-25.
The update phase reconciled the existing proposal, design, governed-work and
change-planning-actions delta specifications, task ledger, research, evidence,
and this findings record. No implementation, kit guidance, root instruction
block, roadmap status, staging, commit, review, archive, or successor
initiation was authorized or performed.

## 2026-07-25 — target qualification and canonical instruction ownership

### Trigger and authority

During Apply, the owner reviewed the reconciled implementation and identified
that shared governance semantics were repeated across skills, governance,
standards, orientation documents, and the project brief. The owner also
clarified that invoking a wrapper authorizes read-only target qualification,
while the formal phase declaration belongs after the wrapper establishes an
eligible target, its roadmap relationship, and its allowed scope.

The agent completed a repository-wide instruction-surface review and presented
one consolidated revision set. The owner approved it with “apply change” on
2026-07-25. This approval retains the existing roadmap objective, item, outcome,
sequence, proof boundary, and coherent-change boundary.

### Findings

1. `change-initiate` currently declares or reasons about phase before it
   determines whether the request targets a new outcome, unfinished initiation,
   an approved plan requiring Update, implementation requiring Apply, or a
   read-only question.
2. `change-update` similarly mixes global phase selection with target and
   correction eligibility. Embedded use should remain a subordinate workflow
   inside the governing execution or review phase and inherit that phase's
   authority plus the exact correction approval.
3. The five-field state schema is repeated in governance, both planning skills,
   the project brief, and summaries. It is a shared behavioral contract, not a
   copyable artifact template.
4. The managed `AGENTS.md` block must retain the always-loaded routing and
   footer triggers, while `.openspec-kit/GOVERNANCE.md` owns the exact shared
   state schema and semantics. Skills supply only target-specific values after
   qualification.
5. `.openspec-kit/standards/change-boundaries.md` should own update-versus-new,
   roadmap-fit, and coherent-execution classification, not initiation
   finality, approval sequence, or wrapper procedure.
6. The kit README, roadmap guide, and project brief have accumulated
   operational restatements that should become concise orientation or durable
   rationale linked to canonical governance and skills.
7. `roadmap-develop` still uses the superseded declaration fields and repeats
   shared checkpoint and handoff mechanics, proving that cross-cutting
   instruction changes need an explicit owner-and-consumer sweep.

### Approved consolidated revision set

1. **Planning artifacts**
   - Reconcile the proposal, design, `governed-work` and
     `change-planning-actions` delta specifications, and task ledger with
     read-only target qualification before formal phase entry, the simplified
     mode decision, embedded-update subphase semantics, and canonical
     instruction ownership.
   - Add documentation-standard rules for classifying instruction surfaces,
     defining each shared rule once, limiting downstream restatement, treating
     templates as copyable structures rather than policy stores, and reviewing
     every consumer when a shared instruction interface changes.
   - Update research and evidence with the review method, results, validation,
     and remaining human-observation limits.
2. **Distributable implementation**
   - Restructure `change-initiate` and `change-update` so each qualifies its
     target and eligibility before emitting the shared declaration.
   - Narrowly migrate `roadmap-develop` to the shared state, checkpoint, and
     handoff contracts without redesigning roadmap development.
   - Keep the five-field state schema canonical in `GOVERNANCE.md`; keep only
     the always-loaded trigger in the managed `AGENTS.md` block and its
     identical template.
   - Narrow the change-boundary standard to classification and add canonical
     instruction ownership and consumer-sweep rules to the documentation
     standard.
   - Remove procedural duplication from the kit README, roadmap guide, planning
     skills, and focused roadmap-brief sections while preserving their distinct
     orientation or decision-record roles.
3. **Validation and boundary**
   - Re-run strict OpenSpec validation, focused ownership and routing checks,
     managed-block identity, local link checks, complete changed-path review,
     and `git diff --check`.
   - Leave the index and history unchanged. Do not begin review, archive,
     successor initiation, or delivery.

The approved revision does not create a standalone footer template, change the
distribution boundary, introduce tooling or hidden state, or authorize broad
rewriting of the roadmap-development workflow.

## 2026-07-25 — correction authority, documentation routing, and governed entry

### Trigger and authority

The owner invoked `change-update` for `add-change-planning-actions` and asked
for clarification of three related governance surfaces:

- whether approval of a planning correction also authorizes its execution
  consequences, especially when Update is embedded in an unfinished Apply;
- how the documentation standard should route distributable kit
  documentation separately from project-owned documentation; and
- how the managed `AGENTS.md` block and governance operating-mode section can
  ensure that every response and action is anchored in a governed state while
  retaining a deliberately bounded prompt-driven path.

This is a standalone update in the current conversation. The earlier Apply is
durable context, not a current session phase. This invocation authorizes
qualification and preservation of this exact proposed revision set only. The
owner has not yet selected plan-only or combined plan-and-execute approval for
this set. The approved planning artifacts and delivered implementation remain
unchanged pending that selection and approval.

### Findings and recommendation

1. **Planning-correction and delivery authority are distinct but composable.**
   `change-update` itself remains planning-only: it reconciles the approved
   artifacts and never edits implementation. One owner approval may,
   nevertheless, explicitly authorize both that reconciliation and the
   resulting implementation or remediation sequence. The distinction protects
   scope; it should not force a redundant second approval when the combined
   consequence is already exact, understood, and approved.
2. **Every proposed correction needs one declared approval disposition.**
   Before approval, the exact revision set must state one of:
   - **Plan only:** reconcile the listed planning and support records, validate
     them, and stop before implementation.
   - **Plan and execute:** reconcile and validate the listed planning records,
     then continue without another owner approval into the retained Apply phase
     or an explicitly authorized bounded remediation/Apply transition; perform
     only the listed implementation, documentation, validation, and evidence
     work.
   Approval of the proposal approves its declared disposition. The owner may
   select the other disposition or narrow the set. Merely invoking Update
   inside Apply or review does not choose the disposition.
3. **Combined approval should be the low-friction path when its consequences
   are clear.** Recommend plan-and-execute when the implementation delta,
   affected surfaces, proof, and remaining risks are known; the result remains
   within the same outcome and coherent execution; and no undisclosed
   destructive, external, migration, security, or similarly consequential
   effect requires a separate decision. Recommend plan-only when ambiguity,
   architectural choice, material scope or risk expansion, owner inspection,
   or an unbounded consequence makes execution approval premature. State the
   reason before requesting approval.
4. **Combined approval removes the routine intermediate stop.** After
   plan-and-execute approval, Update reconciles and validates the planning
   surfaces, returns to or enters the explicitly authorized execution scope,
   and continues automatically. It stops again only for a newly discovered
   material revision, failed planning validation that changes the approved
   consequence, a genuine safety or permission blocker, or another side effect
   outside the approved set. The agent does not insert a discretionary
   inspection handoff merely because the artifacts changed.
5. **Incomplete implementation does not weaken or prevent the choice.** A
   correction may revise requirements, design, tasks, validation,
   documentation, evidence, or acceptance while implementation is unfinished.
   Plan-only stops after reconciliation. Plan-and-execute returns to the
   governing Apply scope and completes the approved delta without another
   approval. The proposal must identify whether the delta is already covered
   by retained Apply authority or whether the combined approval also amends
   that exact execution scope.
6. **Review can use the same combined approval without making review itself
   mutable.** A review finding may present one exact plan-and-remediate set.
   Owner approval authorizes planning reconciliation, a bounded
   remediation/Apply transition, validation, and return to review for
   independent re-check without another approval between those steps. The
   review phase does not directly edit implementation, and remediation never
   counts as the independent re-review.
7. **The referenced Apply demonstrates the intended combined path.** In task
   `019f9b13-6648-7dd3-9a4e-72a8b4e7f288`, the active Apply review presented a
   consolidated set that expressly included planning reconciliation followed
   by implementation. The owner's `apply change` approved that set under the
   original Apply authority. The agent validated the planning-only Update
   subphase, returned to Apply, implemented the listed surfaces, and validated
   them without requesting a redundant second approval. The result was
   predictable because the proposed scope and approval evidence both covered
   the complete sequence, not because embedded Update implied execution.
8. **Documentation routing needs an ownership decision, not only a location
   list.** Before writing durable documentation, the documentation standard
   should classify the subject, audience, and owner:
   - reusable installed-kit behavior, governance, standards, guides, and
     templates route under `.openspec-kit/`;
   - repository- or consumer-specific setup, commands, architecture,
     conventions, operations, and orientation route to that project's normal
     project-owned documentation surfaces;
   - workflow requirements, active plans and evidence, and multi-change
     strategy remain in OpenSpec and roadmap surfaces.
   In this self-hosting repository both kit and project documentation coexist,
   but location and ownership must remain distinct. In a consumer repository,
   the kit must never treat the project's root README or `docs/` as kit-owned.
   When one behavior affects both audiences, update both canonical surfaces
   deliberately and link them rather than copying one mixed document.
9. **Every response and action should be attributable to one governed
   state.** The managed block should say that this repository is governed by
   the kit and require the agent to establish current state from the request
   and current conversation before responding or acting. Prompt-driven is the
   governed baseline when no wrapper phase is entered or directly continued;
   it is not an ungoverned escape hatch. Read-only qualification remains
   possible before formal wrapper entry.
10. **Prompt-driven writes need a precise safety boundary.** A prompt-driven
   write may proceed only under an exact owner instruction, within a small,
   bounded, reversible scope, after reading the relevant standards. Work that
   needs durable change or roadmap protection must enter the applicable
   wrapper. The owner may explicitly approve a prompt-driven bypass only by
   naming the target and waived planning or evidence protections; the action
   records that override in its declaration and handoff.
11. **Governance should present one ordered state-establishment algorithm.**
   The operating-mode section should first determine direct continuation,
   wrapper invocation and read-only qualification, or prompt-driven fallback;
   then derive roadmap-driven or change-driven mode from the qualified target.
   It should require the canonical state declaration before any
   state-changing work, including prompt-driven writes, and should link the
   currently installed wrapper entry points (`roadmap-develop`,
   `change-initiate`, and `change-update`). Repository state remains evidence
   only and cannot activate a phase.
12. **The final-response trigger should be unmistakable but not duplicate the
   schema.** The managed block should explicitly require every final
   response—including questions, read-only results, unchanged follow-ups,
   approval stops, and completed work—to end with all five canonical state
   fields and the control-return line. `GOVERNANCE.md` remains the only owner
   of the exact schema and semantics.

### Exact proposed revision set

No approved planning artifact or delivered implementation file is authorized
for revision until the owner approves this set.

1. **Approved planning artifacts**
   - `proposal.md`: add the authority-separation, governed-state anchoring,
     prompt-driven bypass, documentation-routing, and stronger managed-entry
     outcomes without changing the roadmap item or ultimate change outcome.
   - `design.md`: add decisions for independent correction and execution
     authority, explicit execution-consequence classification, incomplete
     implementation handling, documentation ownership routing, the ordered
     governed-state algorithm, prompt-driven write and bypass limits, wrapper
     entry-point links, and the strengthened final-footer trigger.
   - `specs/change-planning-actions/spec.md`: require a correction request and
     approval to declare plan-only or plan-and-execute disposition; preserve
     Update as a planning-only subphase; permit one combined approval to
     authorize the exact execution or remediation consequence; and add
     scenarios for incomplete implementation, an in-scope retained Apply, an
     execution-scope amendment, plan-only approval, combined approval without
     a redundant stop, and review remediation followed by re-review.
   - `specs/governed-work/spec.md`: require every response and action to have a
     governed state; define the ordered continuation, qualification, and
     prompt-driven fallback algorithm; require a declaration before
     prompt-driven writes; constrain prompt-driven writes and explicit
     bypasses; define how one explicit approval can authorize a declared
     multi-phase plan-update and execution/remediation sequence; prohibit
     unapproved automatic transitions; require links to installed wrapper
     entry points; strengthen the every-final-response trigger; and add
     normative documentation ownership routing with kit, project,
     planning/evidence, and dual-audience scenarios.
   - `tasks.md`: add a focused implementation, consumer-sweep, validation, and
     owner-observation task group for these revised requirements without
     closing the existing pending acceptance tasks.

2. **Visible support records**
   - `research.md`: preserve the resolved owner-defined authority and routing
     semantics, note that no external research was needed, and map the current
     instruction and documentation consumers.
   - `evidence.md`: record this standalone pre-approval invocation, later
     planning reconciliation and strict validation if approved, and the
     remaining requirement for Apply and owner observation.
   - `findings.md`: retain this finding, the exact approved set, approval
     evidence, and disposition.

3. **Implementation and documentation under combined approval or a later
   Apply**
   - `.agents/skills/change-update/SKILL.md`: distinguish correction approval
     from inherited or amended execution authority; require a plan-only or
     plan-and-execute disposition in the exact revision set; continue
     automatically after combined approval unless a canonical stop occurs;
     handle incomplete implementation and review remediation; and retain the
     planning-only Update subphase boundary.
   - `.openspec-kit/GOVERNANCE.md`: replace the current loose mode orientation
     with the ordered governed-state establishment algorithm; define
     prompt-driven write and explicit bypass boundaries; require a declaration
     before prompt-driven state changes; define explicit combined
     multi-phase authority and its no-redundant-stop behavior; preserve
     canonical stops for newly discovered risk or scope; and add links to
     current wrapper entry points.
   - `.openspec-kit/standards/documentation.md`: add the subject, audience, and
     ownership router that distinguishes kit documentation, project
     documentation, OpenSpec/roadmap records, and dual-audience changes.
   - `.openspec-kit/templates/agents-block.md` and the identical marked block
     in root `AGENTS.md`: state the governed-repository anchor, prompt-driven
     safety trigger, governance and wrapper routing, and unmistakable
     every-final-response requirement while keeping the exact state schema in
     governance.
   - `.openspec-kit/README.md`: orient installed users to the kit-versus-project
     documentation distinction and the current governed wrapper entry points
     without restating their procedures.

4. **Validation and boundary**
   - Run strict OpenSpec validation; focused scenario and consumer mapping;
     managed-block identity; stale-term and duplicate-contract searches;
     repository-local link checks; complete action-owned changed-path and diff
     review; and `git diff --check`.
   - Preserve the existing roadmap objective, item, sequence, status, outcome,
     distribution boundary, pending acceptance obligations, unrelated dirty
     work, index, and history.

### Approval boundary

The owner may approve this consolidated set with either disposition:

- **Plan only:** authorize reconciliation and validation of items 1 and 2,
  then stop before item 3.
- **Plan and execute:** authorize reconciliation and validation of items 1 and
  2, then explicitly transition into Apply for item 3 and the validation in
  item 4 without another approval.

Neither disposition authorizes review completion, archive, roadmap edits,
successor initiation, staging, or commit. Because this invocation is
standalone, plan-and-execute would supply the explicit new Apply authority; no
earlier session authority is inferred. Any material revision, risk, external
effect, or write outside this exact set remains unapplied pending new approval.

### Approval and disposition

The owner first clarified that the referenced Apply intentionally rolled one
approved correction into planning reconciliation and implementation, and that
requiring another approval after the planning checkpoint would add ceremony
without value when execution and the exact correction were already approved.
The owner also requested the same low-friction option for review remediation,
subject to explicit risk, ambiguity, and inspection considerations.

After this record was revised to require a declared plan-only or
plan-and-execute disposition, the owner responded `approved` to the exact set
and the recommended plan-and-execute disposition. This approval authorizes:

1. reconciliation and validation of the listed planning and visible support
   records;
2. transition from the planning-only Update subphase into Apply without
   another routine approval; and
3. only the implementation, documentation, validation, and evidence surfaces
   listed in this record.

The approval does not authorize review completion, archive, roadmap edits,
successor initiation, staging, or commit. A newly discovered material
revision, risk, external effect, or write outside the exact set requires
another owner decision.

## Follow-up documentation and governance cohesion finding — 2026-07-25

### Material finding

The owner observed the implemented documentation router and governed-entry
surfaces and requested a further outcome-preserving correction:

1. **The project-documentation destination is under-specified.** The phrase
   “normal documentation surfaces” deliberately avoided imposing a tree, but
   this kit is intended to provide an opinionated default. Durable
   project-specific guides, architecture, operations, and troubleshooting
   should route to `/docs`, with the root `README.md` limited to human
   orientation and links. A project may record an explicit local exception,
   but absence of a local convention should not leave placement ambiguous.
2. **Planning and strategy routing needs exact lifecycle locations.**
   Normative current behavior belongs in `openspec/specs/`; active change
   proposals, designs, tasks, delta specs, findings, research, and evidence
   belong in `openspec/changes/<change>/`; archived changes belong in
   `openspec/changes/archive/`. Active roadmaps and their linked support
   documents belong in `roadmaps/`; completed or superseded roadmap material
   belongs in `roadmaps/archive/`. The documentation rules should link to the
   governance contract, roadmap guide, and change workflows that control
   authority and lifecycle rather than attempting to restate them.
3. **The current documentation standard mixes two jobs.** Its durable-writing,
   canonical-ownership, progressive-disclosure, and maintenance rules are
   shared kit standards. Its project file map and content-specific placement
   rules are a distinct project-documentation policy. Splitting these
   responsibilities will make both surfaces more opinionated and easier to
   load at the point of need.
4. **The Dagster ETL rules provide useful missing structure.** The audited
   source is
   `Domestic0641/dagster-etl/legacy-etl/.agent/rules/documentation.md` on the
   repository's `master` branch. It usefully supplies:
   - an explicit in-scope/out-of-scope definition;
   - a decide/place/style/maintain sequence;
   - named canonical locations for human orientation, agent mandates,
     behavioral specifications, project knowledge, architecture decisions,
     troubleshooting, and active work;
   - content-specific code-documentation rules;
   - global-index and link-integrity expectations;
   - concrete examples and an archive policy.

   The kit already has stronger owner/audience classification, canonical
   instruction ownership, risk-based documentation, and non-duplication
   rules. It should adopt the explicit project map, examples, index
   expectations, and project-content distinctions, but not copy rigid
   universal maximums, model-specific root files, or a blanket requirement
   for docstrings and exception lists into every consumer project.
5. **Prompt-driven escalation should be direct and proportional.** The managed
   block should state that durable changes to core project features,
   architecture, public behavior, or multi-change direction normally require
   `change-initiate` or `roadmap-develop`. Small, exact, reversible maintenance
   may remain prompt-driven. Consequential work may remain prompt-driven only
   through the already-defined explicit bypass. This gives the agent a
   practical escalation test instead of the vague word “consequential.”
6. **The canonical state block is discoverable but the wording can be
   stronger.** The managed block already points to `GOVERNANCE.md` and says
   “all five canonical state fields,” so an agent that follows the instruction
   can find the schema. It should link the canonical-state section directly,
   not copy the five labels into the block, preserving one schema owner while
   eliminating any navigation ambiguity.
7. **Governance is cohesive but beginning to carry procedural weight.**
   `GOVERNANCE.md` is 223 lines and currently combines the front-door
   state/authority contract with durable-record, Git-checkpoint, and detailed
   handoff procedures. Length alone is not the issue. The split point is
   responsibility: retain governed-state establishment, authority, modes,
   stops, safety, and the final footer in `GOVERNANCE.md`; move the reusable
   explicit-path checkpoint, durable support-record, and detailed handoff
   procedure to one linked operational standard. Skills can then load that
   operational standard only when they checkpoint or hand off.

### Exact proposed revision set and recommendation

No planning artifact or implementation surface beyond this support record is
authorized by the prior approval because these are newly material
documentation-map and governance-cohesion consequences.

The recommended disposition is **plan and execute**. The locations,
responsibility split, affected consumers, and validation are known and
bounded; no destructive, external, security, migration, or public runtime
effect is involved.

1. **Planning and support records**
   - Reconcile `proposal.md`, `design.md`,
     `specs/governed-work/spec.md`, `tasks.md`, `research.md`,
     `findings.md`, and `evidence.md`.
   - Preserve the existing roadmap outcome, change boundary, distribution
     boundary, and pending owner-acceptance obligations.
2. **Documentation policy**
   - Keep `.openspec-kit/standards/documentation.md` as the concise shared
     decide/write/canonical-ownership/progressive-disclosure/maintenance
     standard and router.
   - Add `.openspec-kit/standards/project-documentation.md` as the opinionated
     project map: root `README.md` for human orientation and index; `/docs` for
     durable project guides, architecture/decision records, operations, and
     troubleshooting; `AGENTS.md` for concise always-loaded agent routing;
     `openspec/specs/` for normative current behavior;
     `openspec/changes/<change>/` and `openspec/changes/archive/` for active and
     archived change records; and `roadmaps/` plus `roadmaps/archive/` for
     active and archived strategy and linked support material.
   - Permit an explicit project-owned exception while making this map the
     default. Add concrete placement examples, index/link expectations, and
     links to governance, roadmap, and change lifecycle owners.
3. **Governance cohesion**
   - Keep `.openspec-kit/GOVERNANCE.md` as the canonical front-door contract
     for state, authority, modes, continuation, stops, safety, and the final
     footer.
   - Add one focused operational standard for durable change-local records,
     explicit-path Git checkpoints, and detailed handoffs; update every skill
     and kit guide that currently relies on those sections to link and load
     the new owner.
   - Do not split merely to hit a line count and do not duplicate state or
     authority semantics outside governance.
4. **Prompt-driven and managed entry**
   - Update `.openspec-kit/templates/agents-block.md` and the identical marked
     root `AGENTS.md` block with the durable-core-change escalation test,
     direct links to `change-initiate`, `roadmap-develop`, and the canonical
     state-block section, while retaining the exact schema only in governance.
   - Reconcile `.openspec-kit/README.md` and the governance standards directory
     as orientation and routing only.
5. **Validation**
   - Run strict OpenSpec validation; exact managed-block identity; local-link
     checks; canonical-owner and consumer sweeps; focused project-routing,
     prompt-escalation, and governance-split assertions; complete action-owned
     diff review; and `git diff --check`.
   - Leave the index and history unchanged absent separate staging or commit
     authority.

### Approval boundary

- **Plan only** authorizes item 1 and strict planning validation, then stops.
- **Plan and execute** authorizes item 1, successful planning validation as an
  internal checkpoint, items 2–4, and item 5 without another routine approval.

Neither disposition authorizes review completion, archive, roadmap status
changes, successor initiation, staging, commit, push, publication, or external
repository writes. A new material consequence outside this exact set requires
another owner decision.

### Approval and disposition

The owner responded `approved` to this exact set and the recommended
plan-and-execute disposition. Successful strict planning validation is the
internal checkpoint before the listed implementation begins. This approval
does not expand any exclusion in the approval boundary above.

## Documentation-map naming and overlay correction — 2026-07-25

### Material finding

Owner review of the implemented documentation split and the proven Dagster ETL
`update-project-docs` skill exposed a narrower, outcome-preserving correction:

1. `project-documentation.md` describes only one part of its actual contract.
   The surface is the kit-supplied default documentation map across kit-owned,
   project-owned, OpenSpec, and roadmap lifecycle records, so
   `documentation-map.md` is the accurate canonical name.
2. A consumer project can develop a substantial documentation architecture
   that diverges from the kit default. The kit must therefore define an
   optional, human-visible project overlay at `docs/documentation-map.md`.
   That overlay records actual audiences, entry points, local locations,
   synchronization or publishing rules, validation, and significant gaps. It
   may refine project-owned documentation but cannot silently relocate
   kit-owned or lifecycle-owned contracts.
3. The future documentation action should be named `manage-documentation` and
   should adapt the proven Dagster lifecycle router. Implementing that skill,
   creating this repository's overlay, and consolidating standards and guides
   under `.openspec-kit/docs/` belong to the later roadmap item, after delivery
   establishes the authority the skill must inherit.
4. The current brief still describes six current standards even though this
   change adds the documentation map and operations/handoff standards.

### Exact approved revision set and disposition

The correction preserves the planning-actions outcome, roadmap fit,
distribution roots, and one-execution boundary. The owner authorized **plan
and execute** by directing the agent to “proceed with all of these changes to
roadmap and the active change.”

1. Revise the v1 roadmap and brief without reordering delivery before
   documentation management: rename the later item and change, name
   `manage-documentation`, record the default map and project overlay,
   Dagster-derived procedure, later physical consolidation, consumer
   ownership limit, proof, boundaries, and installation dependency.
2. Reconcile this change's proposal, design, delta specifications, tasks,
   research, findings, and evidence with the corrected map name and overlay
   contract while retaining the exclusion of documentation automation.
3. Rename
   `.openspec-kit/standards/project-documentation.md` to
   `.openspec-kit/standards/documentation-map.md`; update governance, kit
   orientation, the shared documentation standard, and all three planning
   skills to the new canonical consumer path.
4. Correct current-versus-bootstrap standard counts and search all active
   consumers for stale names.
5. Run strict OpenSpec validation, local-link and stale-reference checks,
   focused ownership and overlay assertions, complete changed-path review, and
   `git diff --check`.

This approval does not authorize physical consolidation, creation of the
project overlay, implementation of `manage-documentation`, staging, commit,
archive, successor initiation, or any external write.

## Successor initiation exposed approval, activation, and checkpoint friction — 2026-07-26

The real `change-initiate add-change-delivery-actions` invocation produced a
valid apply-ready pending plan and stopped for a separate `approved` response.
Owner review found that this does not match the intended human workflow:

1. the owner reviews and iterates on the plan until satisfied, then ordinarily
   signals approval by invoking `change-execute <change>` in the same or a fresh
   session;
2. a normal eligible Ready roadmap item should become Active when initiation
   formally enters, not only after later plan approval;
3. a safe state-changing wrapper handoff should leave an action-scoped local
   commit automatically so durable work is not stranded in a dirty tree; and
4. checkpoint authority must remain narrower than push, publication,
   deployment, destructive recovery, or unrelated-path authority.

The repository also showed the planning item still marked Ready after its work
was underway, while its evidence and acceptance contract treated it as Active.
The prior checkpoint contract correctly protected unrelated work but made local
commit authority an extra conversational step, leaving all planning work
uncommitted at `52de054`.

### Exact approved revision set and disposition

The owner approved **plan and execute** for this outcome-preserving correction:

1. mechanically reconcile the planning roadmap item from Ready to Active;
2. make normal formal initiation entry move only its selected eligible Ready
   item to Active, while preserving the recorded bootstrap exception that
   allows the Proposed delivery item to be planned early without activation;
3. keep initial feedback inside `change-initiate`, checkpoint every coherent
   validated pending version, and make `change-execute <change>` explicit
   plan-and-execute approval of the current complete unchanged plan without a
   separate `approved` response;
4. make every safe state-changing wrapper handoff automatically stage and
   locally commit only reviewed action-owned paths, with no implied push or
   external authority and no automatic commit for failed validation or unsafe
   partial state;
5. reconcile the planning artifacts, shared contracts, skill, roadmap brief,
   evidence, and real successor plan; validate both changes; and create
   separate bounded local commits for the planning-actions set and the
   delivery-actions plan set.

This approval does not authorize push, delivery implementation, specification
synchronization, archive, destructive recovery, or later roadmap work.

## Verification, readability, and canonical-owner correction — 2026-07-26

### Material finding

The owner invoked `change-update add-change-planning-actions` after independent
verification found that the change is structurally valid but not ready to
archive. The correction preserves the roadmap objective, item outcome,
sequence, distribution boundary, and delivery boundary.

The material problems are:

1. Current owner feedback supersedes the earlier readability acceptance.
   Governance and its consumers remain too repetitive and dense for reliable
   use.
2. The owner-approved pre-archive successor-initiation exception was exercised,
   but the planning-action specification, task ledger, design, evidence, and
   roadmap still contain post-archive-only or otherwise stale current-state
   claims.
3. Canonical instruction ownership is not fully implemented. Governance,
   planning skills, standards, guides, the kit README, and the roadmap brief
   still repeat or misassign checkpoint, handoff, roadmap-model, planning
   correction, and authority procedure.
4. The evidence record mixes current conclusions with superseded chronological
   claims, including statements that owner acceptance or genuine Update use
   remains pending after later sections record completion.

The canonical five-field state block remains necessary in `GOVERNANCE.md`
because it is shared by wrapper entry, prompt-driven writes, and every final
response. The correction will keep that schema in one place, separate it from
short universal authority invariants, and route phase-specific or operational
procedure to its actual owner.

### Roadmap-brief preservation constraint

The roadmap support brief is a rationale record, not an operational manual.
Its original product thinking, decisions, rejected paths, evidence, sequence
rationale, and revision triggers must remain intact.

The brief may change only where a current factual or ownership claim is
materially false. The qualified corrections are limited to:

- the obsolete `.agents/skills/roadmap-develop/` distribution-root statement;
- statements assigning checkpoint or detailed handoff procedure to governance
  instead of `standards/operations-and-handoffs.md`; and
- the superseded claim that the real delivery-actions successor can be
  initiated only after this change archives.

No general shortening, restructuring, or deletion of original reasoning in the
brief is included.

### Exact proposed revision set

No approved plan or delivered implementation surface may change until the
owner approves this set and its disposition.

1. **Planning and support records**
   - Reconcile `proposal.md`, `design.md`,
     `specs/change-planning-actions/spec.md`,
     `specs/governed-work/spec.md`, and `tasks.md` with the observed
     pre-archive successor exception, current acceptance state, concise
     canonical-owner model, and remediation proof.
   - Preserve historical reasoning in `findings.md`; make `evidence.md` begin
     with an accurate current-status and complete requirement map while clearly
     identifying superseded chronological observations.
   - Update `research.md` only if a live conclusion or link becomes inaccurate;
     no new external research is required for this owner-defined documentation
     and authority correction.

2. **Governance and shared standards**
   - Refactor `.openspec-kit/GOVERNANCE.md` around one ordered state algorithm,
     one literal five-field state declaration, short universal authority
     invariants, canonical stops, safety, and final-footer semantics.
   - Keep checkpoint and detailed handoff procedure solely in
     `.openspec-kit/standards/operations-and-handoffs.md`; governance retains
     only the authority boundary and a link.
   - Keep reusable update-versus-new and change-versus-roadmap classification
     in `change-boundaries.md`.
   - Keep universal documentation classification and canonical-owner rules in
     `documentation.md`; keep concrete placement in `documentation-map.md`;
     remove overlapping lifecycle and orientation restatements where a link is
     sufficient.

3. **Skills and human orientation**
   - Keep target qualification and ordered phase procedure in
     `change-initiate`, `change-update`, and `roadmap-develop`.
   - Replace repeated full standards lists, Git procedure, roadmap-model prose,
     and shared authority rules with point-of-need references while retaining
     every phase-specific decision and stop.
   - Keep `.openspec-kit/README.md` and `.openspec-kit/docs/roadmaps.md`
     orientation-focused. The roadmap guide owns the roadmap model and
     project-artifact boundary; `roadmap-develop` owns its execution procedure.
   - Update `.openspec-kit/templates/agents-block.md` and the identical managed
     root `AGENTS.md` block only as needed for changed anchors or concise
     always-loaded triggers; preserve their intentional synchronized-copy
     relationship.

4. **Project strategy surfaces**
   - Reconcile `roadmaps/openspec-governance-kit-v1-roadmap.md` with the
     broadened outcome-preserving update boundary, exercised successor
     exception, and actual next governed action.
   - Apply only the three qualified factual corrections to
     `roadmaps/openspec-governance-kit-v1-brief.md`; preserve all original
     rationale and historical thinking.

5. **Validation and return**
   - Run strict OpenSpec validation, a complete requirement-and-scenario map,
     canonical-owner and stale-current-state searches, managed-block identity,
     repository-local link checks, focused readability and duplication review,
     complete changed-path inspection, and `git diff --check`.
   - Obtain fresh owner observation of the revised governance front door before
     claiming readability acceptance.
   - Create the automatic local checkpoint using only the approved
     action-owned paths. Do not push, archive, implement delivery, synchronize
     specifications, or start another roadmap action.

### Recommended disposition

**Plan and execute** is recommended. The planning and documentation
consequences, affected files, preservation rule, validation, and risks are
known and bounded. There is no architecture ambiguity, destructive operation,
external effect, publication, migration, security change, or unbounded
implementation consequence that warrants a second routine approval after
planning reconciliation.

Approval of plan and execute authorizes reconciliation of the listed planning
and support records, strict planning validation, then the exact documentation,
skill, governance, roadmap, evidence, validation, and local-checkpoint work
above without another routine approval. Any newly material file, removal of
roadmap-brief reasoning, changed roadmap strategy, failed planning validation
that changes the consequence, or work outside this set requires another owner
decision.

### Approval and disposition

The owner approved the exact set and recommended **plan and execute**
disposition with `approve.` on 2026-07-26. Planning reconciliation therefore
continues into the listed implementation and validation scope without another
routine approval. The roadmap-brief preservation constraint and every
exclusion above remain binding.

## Plain-language workflow and roadmap ownership correction — 2026-07-26

### Owner observation

Fresh owner review did not accept readability yet:

1. Governance uses **wrapper qualification** without explaining what a wrapper
   is.
2. The roadmap model is linked as agent instruction from
   `.openspec-kit/docs/roadmaps.md`, even though normative agent rules otherwise
   live under `.openspec-kit/standards/`.
3. **Authority invariants** is unnecessarily abstract language.
4. The kit needs an always-applicable rule that makes agent communication
   shorter, plainer, less repetitive, and less dependent on jargon.

This feedback keeps task 12.5 and readability acceptance open. It is material
because the current wording and ownership split affect the always-loaded
governance path and contradict the intended human-orientation versus
machine-instruction boundary.

### Recommended exact correction

Recommend **plan and execute** because the terminology, ownership move,
consumer set, and validation consequence are bounded:

1. Reconcile the proposal, current design decisions, affected `governed-work`
   requirements, tasks, findings, and evidence with the owner observation and
   this correction.
2. In installed runtime guidance, replace unexplained **wrapper** terminology
   with **governed skill**, define the current governed skills in the kit
   README, and rename **Wrapper qualification** to **Requested skill check**.
   Historical change records may retain dated terminology when clearly
   historical.
3. Rename **Authority invariants** to **Approval and scope rules** and rewrite
   any remaining abstract sentences in direct language without weakening
   approval, scope, checkpoint, or stop behavior.
4. Make one short governance section the canonical universal communication
   rule: lead with the outcome or decision, use familiar words, define a
   necessary term on first use, prefer short sentences and scannable lists, and
   omit repetition or routine narration that does not help someone act,
   decide, or verify.
5. Reference that universal rule instead of restating it in the documentation
   standard and roadmap skill; retain only their subject-specific writing and
   decision-record requirements.
6. Move normative roadmap rules from `.openspec-kit/docs/roadmaps.md` to a new
   `.openspec-kit/standards/roadmaps.md`. Fold a concise human explanation of
   roadmap purpose, items, support briefs, and lifecycle ownership into
   `.openspec-kit/README.md`; remove the old guide and update every active
   consumer to the standard.
7. Update the managed `AGENTS.md` template and its exact root copy,
   `GOVERNANCE.md`, the kit README, all three planning skills, operations and
   handoff guidance, change-boundary and documentation standards, and affected
   active specifications so installed terminology and ownership are
   consistent.
8. Run strict OpenSpec validation; exact managed-block, distribution,
   local-link, moved-path, stale-term, canonical-owner, duplication,
   readability, complete changed-path, and whitespace checks. Record the
   results and retain fresh owner observation as the final acceptance gate.

The roadmap brief remains excluded unless this reconciliation discovers a
material factual inaccuracy. No product rationale, roadmap strategy, delivery
authority, archive action, successor activation, or implementation outside the
listed documentation and planning surfaces is authorized.

Approval of this exact set authorizes planning reconciliation followed by the
listed documentation implementation and validation without another routine
approval. A newly material file, roadmap-brief edit, changed roadmap strategy,
or altered delivery consequence requires another owner decision.

### Approval and amended closing-block requirement

The owner approved the exact plan-and-execute set with `approve.` on
2026-07-26 and added one requirement: report commit status in the closing
block. This requirement is part of the approved implementation consequence.
The canonical footer therefore gains `Checkpoint / commit`; consumers refer
to all required fields rather than copying the field count.

## Minimum roadmap sequence and communication trigger — 2026-07-26

Fresh owner review required the roadmap standard's **Define bounded items**
section to reference the change-size rules and require the minimum possible
sequence that reaches the objective within those rules.

The owner also asked whether the communication rules belong in the managed
`AGENTS.md` block. They do not need another copy there: the block already
requires governance to be consulted before responding, and governance is the
canonical owner. Keeping the rules only in governance preserves the
always-loaded trigger without recreating policy duplication.

The exact approved correction is limited to the roadmap standard and its
change-local design, findings, and evidence. It does not change the managed
block, roadmap brief, roadmap strategy, delivery scope, or archive state.
