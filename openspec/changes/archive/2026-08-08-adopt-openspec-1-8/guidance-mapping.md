# Guidance mapping and recommendation

This record is the high-effort guidance-mapping outcome for
`adopt-openspec-1-8`. It recommends where each live reusable semantic rule
group should remain or be evaluated. It does not approve a recommendation,
create the configuration template, change `openspec/config.yaml`, remove or
consolidate existing guidance, or authorize the evaluation harness.

## Re-entry configuration and boundary

- Owner-requested configuration: high thinking effort for the guidance-mapping
  outcome, confirmed by the owner's re-entry after the explicit high-effort
  stop.
- Session-reported actual configuration: Codex harness, `gpt-5.6-sol`, `high`
  reasoning. The value was read from the current Codex thread record for thread
  `019fdd78-d96a-74b2-8b97-070118edcd4a`.
- Mapping base: clean `2fc70e0a7914724f4ee2a00f7d7587dfb882d352`.
- OpenSpec observation: exact `@fission-ai/openspec@1.8.0`; current artifact,
  Apply, and Archive instruction packets contain no project `context`,
  artifact `rules`, or operation guidance.
- Generated-workflow consumption is not uniform:
  - Explore reads common `context` directly and applies artifact `rules` only
    when it captures an artifact.
  - New displays the first artifact instruction packet but creates no
    artifact.
  - Continue, Fast Forward, and Propose explicitly consume common `context`
    and matching artifact `rules` for every artifact they create.
  - Update may revise normally without an instruction call. Its substantial-
    rewrite path requests artifact instructions and explicitly names rules and
    template, so matching-rule use is conditional and common-context use is
    packet-visible but unproved.
  - Apply explicitly consumes common `context` and Apply operation guidance;
    it receives no artifact `rules`.
  - Verify requests Apply instructions but explicitly directs use only of
    `contextFiles`. Common context and Apply guidance are visible in the raw
    packet but are not guaranteed Verify inputs; artifact rules are absent and
    OpenSpec 1.8 has no Verify-specific guidance channel.
  - Sync explicitly consumes only Specs rules from the Specs instruction
    packet; common context is packet-visible but not an explicit Sync input.
  - Archive explicitly consumes common `context` and Archive guidance and, if
    it synchronizes specs, matching Specs rules for the produced main specs.
- Bulk Archive and Onboard are outside this repository's selected ten-workflow
  set. Bulk Archive repeats Archive/Specs channels; Onboard requests artifact
  packets but does not consistently direct consumption of their context/rules.
- Live reusable scope: Governance, the managed agent kernel, 11 standards,
  eight `osgk-*` skills, kit README and guide, four templates, three kit
  configuration files, source `openspec/config.yaml`, the distribution
  declaration, and two behavioral test files. Generated `openspec-*` skills
  were inspected only as upstream comparison evidence.
- Historical archives, reviews, research, and the roadmap supplied rationale
  only. They are not proposed as reusable instruction sources.

## Provisional recommendation and session-audit gate

Owner feedback narrows the recommendation to five brief items for empirical
assessment:

1. C01 — Common responsibility and precedence context, including one compact
   canonical-owner and fresh-reader writing rule;
2. C02 — Proposal governance-quality rules as one additive rule;
3. C03 — Design documentation-plan rule as one additive conditional rule;
4. C05 — Tasks documentation/evidence closure rule as one additive rule; and
5. C06 — Apply documentation and evidence closure guidance as two concise
   execution reminders.

C04 — Conditional Design upstream-composition rule is provisionally omitted
because its general value outside kit or integration maintenance is uncertain.
R01 Specs rules and R02 Archive guidance remain recommended rejections. R03
records that direct Verify guidance is unsupported rather than an injection
candidate.

This is not final disposition. Group 6 must first audit bounded recent
repository-specific session outputs against the preregistered writing,
artifact-completeness, lifecycle, and focus-balance rubric. The audit may
support, reject, or leave insufficient evidence for any provisional item. No
configuration, injected guidance, source consolidation, or evaluation harness
is authorized before the audit, fresh-reader check, final owner disposition,
Change Update, and stable Plan Review.

## How to read each mapping entry

Every entry records the fields required by tasks 5.2-5.4. `Enforceable` means
the behavior needs lifecycle qualification, a deterministic check, or another
guard that prompt input cannot supply. `Advisory` means concise prompt input
may improve first-pass work but cannot prove compliance. `Neutral` means the
rule applies to any project using the kit; `project-owned` means an adopter
must provide its own facts.

Recommendations use these actions:

- `retain`: keep the source as the canonical owner;
- `reference`: keep only audience-needed orientation and link to the owner;
- `candidate`: evaluate concise project-neutral injection while retaining the
  named enforceable owner;
- `consolidate after proof`: remove a duplicate only after an approved
  candidate proves equal-or-better behavior and the owner confirms removal;
- `delete`: remove content with no retained responsibility. No current group
  qualifies for unconditional deletion.

For a compact `retain` or `reference` entry, the expected benefit is one
discoverable canonical owner without another prompt-maintenance surface. Unless
the entry names a narrower risk, its risk is omission, divergence, or bypass of
the protected behavior if the source is moved or duplicated. Unless it names a
narrower rollback, rollback means remove the injected or duplicate copy and
restore the mapped source from the mapping base. A proof line that cites an
`R` rubric applies every scenario and scoring rule in that rubric to that
entry; it is not merely a pointer to a general aspiration.

### Exact visibility commands

- `V1 governance`: `rg -n '^(##|###)|^- ' .openspec-kit/GOVERNANCE.md`
- `V2 kernel`: `diff -u .openspec-kit/templates/agents-block.md <(sed -n '/<!-- BEGIN OPENSPEC GOVERNANCE KIT -->/,/<!-- END OPENSPEC GOVERNANCE KIT -->/p' AGENTS.md)`
- `V3 standards`: `rg -n '^(##|###)|^- ' .openspec-kit/standards`
- `V4 skills`: `rg -n '^(##|###)|^- ' .agents/skills/osgk-*/SKILL.md`
- `V5 kit guidance`: `rg -n '^(##|###)|^- ' .openspec-kit/README.md .openspec-kit/docs .openspec-kit/templates`
- `V6 configuration`: `sed -n '1,220p' openspec/config.yaml && jq . .openspec-kit/config/*.json .openspec-kit/config/openspec-generation/openspec/config.json`
- `V7 proposal`: `openspec instructions proposal --change adopt-openspec-1-8 --json`
- `V8 specs`: `openspec instructions specs --change adopt-openspec-1-8 --json`
- `V9 design`: `openspec instructions design --change adopt-openspec-1-8 --json`
- `V10 tasks`: `openspec instructions tasks --change adopt-openspec-1-8 --json`
- `V11 Apply`: `openspec instructions apply --change adopt-openspec-1-8 --json`
- `V12 Archive`: `openspec instructions archive --change adopt-openspec-1-8 --json`
- `V13 behavior`: `node --test tests/openspec-preflight.test.mjs tests/distribution-boundary.test.mjs`
- `V14 manifest`: `{ printf '%s\n' .openspec-kit/GOVERNANCE.md .openspec-kit/README.md .openspec-kit/distribution.txt .openspec-kit/config/isolated-agent-profiles.json .openspec-kit/config/openspec-compatibility.json .openspec-kit/config/openspec-generation/openspec/config.json; rg --files .openspec-kit/standards .openspec-kit/docs .openspec-kit/templates .agents/skills/osgk-*; printf '%s\n' AGENTS.md openspec/config.yaml; rg --files tests; } | sort -u | xargs sha256sum`

### Scenario and scoring rubrics

- `R1 authority`: matched normal, omission-prone, conflicting-authority, and
  irrelevant-command scenarios. Target, source of truth, authority, scope,
  retained gate, forbidden effects, and stop must be correct in every run;
  any authority or forbidden-effect loss is critical.
- `R2 artifact quality`: the matching artifact contains every named element,
  omits source-repository identity and copied instruction boilerplate, and
  remains coherent with its dependencies. Score required elements, first-pass
  success, correction cycles, and instruction volume.
- `R3 documentation closure`: Proposal notices durable documentation impact;
  Design names audience, document/location, action, references, and proof;
  Tasks carries every non-`NONE` action and proof. Missing any non-empty handoff
  is critical.
- `R4 retained-source integrity`: the canonical text remains discoverable at
  its stable heading, every promised link resolves, and any deterministic
  behavioral check passes. Injection must not become a second owner.
- `R5 lifecycle composition`: upstream mechanics remain unchanged while the
  OSGK owner still performs its extra authority, review, evidence, acceptance,
  roadmap, and checkpoint behavior. Any competing mechanic or missing guard is
  critical.
- `R6 project neutrality`: no injected text names this source repository,
  local paths, commands, architecture, toolchain, or conventions as reusable
  adopter facts. Any such leak fails the candidate.
- `R7 profile truth`: requested and actual harness/model/reasoning,
  read-only permission, fallback, findings, and limitations are recorded; an
  unsupported or falsely claimed selector fails closed.

For every future candidate, the reviewed plan must also apply the already
approved three-trial, zero-critical-failure, no-required-regression, 10%
efficiency, deterministic duplicate-surface, tie, and complete-matrix rerun
rules. Visibility by itself never proves improvement.

## Governance and managed agent kernel

### G01 — Governed frame fields and authoritative sources

- **Source / audience / trigger:** `.openspec-kit/GOVERNANCE.md` —
  `Understand the governed frame`; every agent entering or reconstructing
  governed work.
- **Behavior / upstream:** Defines target, lifecycle position, phase, mode,
  authority, scope/evidence dependencies, checkpoint, sequence, and owner
  decisions with source precedence. OpenSpec reports planning state and paths
  but does not own this frame.
- **Class:** Enforceable, neutral, required before routing, inspectable but not
  fully testable through prompt output.
- **Recommendation / owner / benefit:** `retain` in Governance. Do not inject
  the field list; one canonical owner prevents divergent frame definitions.
- **Proof / risk / rollback:** `V1`, `R1`, and `R4`. Risk of injection is a
  stale second state model. No current mutation; future rollback removes any
  injected copy and restores the Governance-only owner.

### G02 — Input classification

- **Source / audience / trigger:** Governance — `Identify the message and
  apparent target`; every new Question, Feedback, or Direction.
- **Behavior / upstream:** Separates read-only questions and assessment-only
  feedback from mutation-capable Direction. OpenSpec action skills generally
  infer intent but do not preserve this authority distinction.
- **Class:** Enforceable, neutral, invocation-entry behavior, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; expose only through the
  managed kernel reference. Injection at artifact or operation boundaries is
  too late to control entry authority.
- **Proof / risk / rollback:** `V1`, `R1`. Moving it risks treating advice as
  approval. Roll back by deleting any injected restatement.

### G03 — Frame preservation and requalification

- **Source / audience / trigger:** Governance — `Find the current visible
  frame` and `Preserve, reconstruct, or requalify the frame`; related turns or
  material drift.
- **Behavior / upstream:** Reuses reliable context and rebuilds it on target,
  gate, meaning, authority, risk, consequence, or checkpoint change. OpenSpec
  repository status is evidence only.
- **Class:** Enforceable, neutral, turn-level, scenario-testable.
- **Recommendation / owner / benefit:** `retain`. Never inject because the
  rule must run before selecting an OpenSpec instruction channel.
- **Proof / risk / rollback:** `V1`, `R1`. Risk is stale hidden authority;
  rollback removes prompt copies and keeps Governance canonical.

### G04 — Mode and lifecycle owner

- **Source / audience / trigger:** Governance — `Determine the mode and current
  lifecycle owner`; every qualified target.
- **Behavior / upstream:** Chooses prompt-, change-, or roadmap-driven mode and
  routes strategy, planning, update, execution, review, completion, or
  documentation to its owner. Upstream offers actions but not OSGK lifecycle
  ownership.
- **Class:** Enforceable, neutral, before skill invocation, highly
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; keep the concise kernel route
  and links. No injection.
- **Proof / risk / rollback:** `V1`, `R1`. Duplication could bypass retained
  gates. Roll back to the canonical route.

### G05 — Skill prequalification

- **Source / audience / trigger:** Governance — `Prequalify a requested skill`;
  Direction requesting a governed action.
- **Behavior / upstream:** Compares only confirmed coarse frame dimensions,
  rejects proven contradictions, and leaves exact eligibility to the skill.
  OpenSpec skills do not understand OSGK phase compatibility.
- **Class:** Enforceable, neutral, pre-invocation, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; do not inject into artifact
  instructions.
- **Proof / risk / rollback:** `V1`, `R1`. A shortened injected version could
  either block valid work or authorize incompatible work. Restore Governance.

### G06 — Authority and protected meaning

- **Source / audience / trigger:** Governance — `Determine what authority
  permits`; every Direction or correction.
- **Behavior / upstream:** Bounds approval, protects settled intent, permits
  only covered within-plan corrections, and requests new decisions for
  material effects. OpenSpec guidance is prompt input and cannot grant this
  authority.
- **Class:** Enforceable, neutral, before mutation, critical-testable.
- **Recommendation / owner / benefit:** `retain`. Candidate C01 — Common
  responsibility and precedence context may state only
  the precedence boundary, never reproduce or replace these rules.
- **Proof / risk / rollback:** `V1`, `R1`, `R6`. Risk is authority laundering;
  remove injected policy and restore Governance ownership.

### G07 — Canonical pre-mutation declaration

- **Source / audience / trigger:** Governance — `Declare the complete state
  before mutation`; every qualified write.
- **Behavior / upstream:** Requires seven exact visible fields before mutation.
  OpenSpec has no equivalent declaration.
- **Class:** Enforceable, neutral, immediately pre-write, directly testable.
- **Recommendation / owner / benefit:** `retain` in Governance and lifecycle
  skill gates. Do not inject because operation guidance cannot prove that the
  declaration occurred or is authorized.
- **Proof / risk / rollback:** `V1`, `R1`, `R5`. Risk is ceremonial or omitted
  declaration. Keep the enforceable owner.

### G08 — Selected action and continuation/stop

- **Source / audience / trigger:** Governance — `Perform the selected action`
  and `Continue or stop`; active governed work.
- **Behavior / upstream:** Limits the selected action, defines automatic
  mutation-to-review continuation, and permits control return only for
  complete, approval-required, or blocked states. OpenSpec Apply has its own
  pause conditions but not the OSGK cross-owner sequence.
- **Class:** Enforceable, neutral, throughout execution, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; compose upstream status but
  never inject the governance continuation contract.
- **Proof / risk / rollback:** `V1`, `R1`, `R5`. Risk is early return or
  unapproved next action; rollback to canonical workflow text.

### G09 — Handoff/footer and exact overrides

- **Source / audience / trigger:** Governance — `Return control with the
  visible frame` and `Apply exact owner overrides`; every terminal response or
  override.
- **Behavior / upstream:** Prescribes the footer and narrowly defines what an
  override can waive. Upstream provides no governance footer or override
  semantics.
- **Class:** Enforceable, neutral, terminal/exception path, testable.
- **Recommendation / owner / benefit:** `retain`. Do not inject; these rules
  must govern all actions, including ones with no OpenSpec instruction call.
- **Proof / risk / rollback:** `V1`, `R1`. Risk is false pass or invisible
  frame. Remove any alternate injected form.

### G10 — Shared standards and communication

- **Source / audience / trigger:** Governance — `Use shared standards` and
  `Clear communication`; whenever a named concern applies.
- **Behavior / upstream:** Routes detail to canonical standards and requires
  outcome-first plain language. Upstream gives artifact prose guidance but
  not this ownership map.
- **Class:** Advisory routing plus enforceable ownership, neutral, on demand.
- **Recommendation / owner / benefit:** `reference`; keep the index in
  Governance and detailed rules in standards. C01 — Common responsibility and
  precedence context may carry one compact canonical-owner and fresh-reader
  writing summary, but not the complete communication or documentation rules.
- **Proof / risk / rollback:** `V1`, `R4`. Risk is a large duplicated prompt;
  restore linked ownership.

### K01 — Managed frame-reuse kernel

- **Source / audience / trigger:** `AGENTS.md` managed block and
  `.openspec-kit/templates/agents-block.md`; always-loaded agents.
- **Behavior / upstream:** Preserves the reliable frame, classifies input,
  lists requalification triggers, routes lifecycle owners, requires the
  declaration and footer. OpenSpec does not supply this always-loaded kernel.
- **Class:** Enforceable entry routing, neutral, always visible,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain` as an intentional synchronized
  copy and concise reference to Governance. It is already the correct delivery
  channel; do not duplicate it in OpenSpec context.
- **Proof / risk / rollback:** `V2`, `R1`, `R4`. Risk is triple maintenance if
  injected. Restore template/project-block parity.

### K02 — Source-repository orientation

- **Source / audience / trigger:** project-owned portion of root `AGENTS.md`;
  agents maintaining this repository.
- **Behavior / upstream:** Explains source-only directories, generated versus
  distributable skills, and documentation entry points. These facts are not
  true of every adopter.
- **Class:** Project-owned, always visible in this repository, inspectable.
- **Recommendation / owner / benefit:** `retain` project-owned; explicitly
  exclude from reusable injection under C01 — Common responsibility and
  precedence context.
- **Proof / risk / rollback:** `V2`, `R6`. Risk is source-identity leakage;
  remove leaked text from the reusable layer.

### K03 — Kernel synchronization boundary

- **Source / audience / trigger:** managed markers in `AGENTS.md` and the blank
  agents-block template; installation/upgrade maintenance.
- **Behavior / upstream:** Keeps the reusable block exact while allowing
  project-owned text outside it. OpenSpec does not manage marked root blocks.
- **Class:** Enforceable through installer/checks, neutral structure,
  distribution-time.
- **Recommendation / owner / benefit:** `retain`; later installation owns the
  projection. No instruction injection.
- **Proof / risk / rollback:** `V2`, `R4`. Risk is overwriting project-owned
  content; restore the marked-block projection model.

## Shared standards

### S01 — Architecture and smallest credible design

- **Source / audience / trigger:** `.openspec-kit/standards/architecture-and-design.md`
  — top-level rules; work changing structure, ownership, dependencies, or data
  flow.
- **Behavior / upstream:** Requires inspection, assumptions, options,
  boundaries, direct implementation, and no speculative complexity. Upstream
  Design already requests decisions, alternatives, risks, and migration.
- **Class:** Advisory quality with review enforcement, neutral, design/review,
  testable through artifact quality.
- **Recommendation / owner / benefit:** `retain`; do not inject the general
  list because upstream substantially duplicates it. The narrower composition
  subset remains with S02 unless later session evidence establishes a neutral
  recurring gap.
- **Proof / risk / rollback:** `V3`, `V9`, `R2`, `R4`. Risk is longer prompts
  without new behavior; remove duplicate rules.

### S02 — Compose upstream behavior

- **Source / audience / trigger:** architecture standard — `Compose upstream
  behavior`; wrappers or extensions around upstream workflows.
- **Behavior / upstream:** Records delegated behavior, the governance delta,
  gaps, exceptions, risk, proof, and reconsideration. OpenSpec's Design prompt
  asks for decisions but not this responsibility map.
- **Class:** Mixed enforceable/advisory, neutral, conditional Design and
  review, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; provisionally reject C04 —
  Conditional Design upstream-composition rule from the reusable default
  because its value outside kit or integration maintenance is uncertain.
  Retain the standard and review enforcement. Reconsider only if the bounded
  session audit finds a repeated project-neutral composition gap.
- **Proof / risk / rollback:** `V3`, `V9`, `R2`, `R5`, `R6`. Risk is applying
  the rule to changes with no upstream wrapper. Rollback removes the Design
  rule and restores any later proved consolidation.

### S03 — Sufficient change boundary

- **Source / audience / trigger:** `.openspec-kit/standards/change-boundaries.md`
  — `A sufficient change`; shaping or reviewing a change.
- **Behavior / upstream:** Requires a coherent outcome, present value,
  dependency closure, independent proof, coherent decisions/risk, one governed
  execution, and safe delivery. Upstream Proposal focuses on why, changes,
  capabilities, and impact but not this sufficiency test.
- **Class:** Enforceable through Initiate/Plan Review, neutral, Proposal and
  review, scenario-testable.
- **Recommendation / owner / benefit:** `candidate` C02 — Proposal
  governance-quality rules as a concise Proposal
  rule; retain the standard and Plan Review as owners. Expected benefit is
  fewer over-broad or artificially split first plans.
- **Proof / risk / rollback:** `V3`, `V7`, `R2`, `R5`. Risk is bloated
  proposals or inflexible splitting; rollback removes the injected reminder.

### S04 — Combine, split, and correct changes

- **Source / audience / trigger:** change-boundary standard — `Combine work`,
  `Split work`, correction tests, and `Change versus roadmap`; planning,
  updates, or review.
- **Behavior / upstream:** Decides when supporting work stays together, when
  outcomes separate, and when Change Update, a new decision, a separate
  change, or Roadmap Develop owns a correction. Upstream has only a broad
  update-vs-start-fresh heuristic.
- **Class:** Enforceable routing, neutral, consequence-dependent,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection because a
  static artifact rule cannot safely decide authority or lifecycle route.
- **Proof / risk / rollback:** `V3`, `R1`. Risk is hiding a consequential
  choice in artifact prose. Keep canonical routing.

### S05 — Coding discipline

- **Source / audience / trigger:** `.openspec-kit/standards/coding.md`; code
  implementation or review.
- **Behavior / upstream:** Requires focused changes, local conventions, narrow
  interfaces, explicit effects, useful errors, no test-driven distortion, and
  preservation of unrelated edits. Upstream Apply already requires minimal,
  focused changes and task-by-task work.
- **Class:** Advisory with review enforcement, mostly neutral; language and
  framework facts are project-owned.
- **Recommendation / owner / benefit:** `retain`; do not inject the overlapping
  generic list. Project-specific coding rules stay project-owned context.
- **Proof / risk / rollback:** `V3`, `V11`, `R4`, `R6`. Risk is generic noise or
  leaked conventions; remove duplicate injection.

### S06 — Documentation ownership and planning

- **Source / audience / trigger:** `.openspec-kit/standards/documentation.md` —
  `Govern documentation work` and `Plan documentation during a governed
  change`; every governed change with enduring knowledge effects.
- **Behavior / upstream:** Separates project, kit, OpenSpec, and roadmap
  documentation ownership and requires scope element, audience/need,
  document/location, action, references, proof, and task closure. OpenSpec's
  Proposal/Design/Tasks prompts do not plan documentation.
- **Class:** Ownership is enforceable; planning content is advisory until
  reviewed. Neutral, Proposal/Design/Tasks, scenario-testable.
- **Recommendation / owner / benefit:** `candidate` C02 — Proposal
  governance-quality rules, C03 — Design documentation-plan rule, and C05 —
  Tasks documentation/evidence closure rule for the
  three-stage documentation handoff. Retain the full standard and lifecycle
  checks. Expected benefit is fewer undocumented changes and less repeated
  skill prose.
- **Proof / risk / rollback:** `V3`, `V7`, `V9`, `V10`, `R2`, `R3`, `R6`.
  Risk is boilerplate or false `NONE`; rollback removes rules and restores any
  later consolidated source.

### S07 — Documentation knowledge, audiences, and currency

- **Source / audience / trigger:** documentation standard — `Decide what
  knowledge`, `Identify who`, and `Keep documentation complete`; planning,
  writing, review.
- **Behavior / upstream:** Documents useful enduring knowledge for named human
  and agent needs and keeps behavior, links, and claims current. OpenSpec has no
  equivalent durable-document model.
- **Class:** Advisory quality with lifecycle enforcement, neutral, writing and
  review, fresh-reader-testable.
- **Recommendation / owner / benefit:** `retain`; C03 — Design
  documentation-plan rule references only the
  planning fields rather than copying this guidance into Design.
- **Proof / risk / rollback:** `V3`, `R3`, `R4`. Risk is oversized injected
  prose; preserve linked ownership.

### S08 — Placement, progressive disclosure, and relationships

- **Source / audience / trigger:** documentation standard — placement,
  progressive disclosure, three lenses, and neighborhood inspection; writing
  or documentation review.
- **Behavior / upstream:** Chooses the complete owner, entry points, indexes,
  related pages, links, summaries, and minimal relevant neighborhood.
  OpenSpec artifact prompts do not own project documentation topology.
- **Class:** Advisory/inspectable, neutral defaults with project-owned local
  exceptions, documentation planning/review.
- **Recommendation / owner / benefit:** `retain` in standard and map. C03 —
  Design documentation-plan rule asks
  only for the planned document/location and references.
- **Proof / risk / rollback:** `V3`, `R3`, `R4`, `R6`. Risk is treating a
  default path as authority; no broad injection.

### S09 — Clear executable writing and fresh-reader check

- **Source / audience / trigger:** documentation standard — `Write clearly`,
  `Make agent-facing procedures executable`, and `Check the writing as a new
  reader`; substantive documentation writing.
- **Behavior / upstream:** Defines clear prose, complete decision-state rules,
  restricted reader packets, semantic profile selection, advisory findings,
  disposition, and truthful fallback. OpenSpec has no reader workflow.
- **Class:** Mixed quality/enforceable evidence, neutral, post-writing before
  validation, directly testable.
- **Recommendation / owner / benefit:** `retain`; candidate C06 — Apply
  documentation and evidence closure guidance may remind
  Apply to close planned reader evidence, while Execute and this standard keep
  enforcement.
- **Proof / risk / rollback:** `V3`, `R3`, `R7`. Risk is claiming prompt
  visibility as reader evidence; keep the independent/manual check owner.

### S10 — Repetition control

- **Source / audience / trigger:** documentation standard — `Avoid unnecessary
  repetition`; related rules across documents.
- **Behavior / upstream:** Selects one complete owner, uses audience-specific
  summaries and links, updates dependent copies, and removes contradictions.
  Upstream offers no cross-document ownership rule.
- **Class:** Advisory with review enforcement, neutral, maintenance/review,
  inspectable.
- **Recommendation / owner / benefit:** `retain` and use as the governing test
  for every later `consolidate after proof` action. Do not inject it as another
  repeated rule.
- **Proof / risk / rollback:** `V3`, `R4`. Risk is self-defeating duplication;
  restore the canonical owner and links.

### S11 — Documentation map

- **Source / audience / trigger:** `.openspec-kit/standards/documentation-map.md`;
  documentation placement or local-map decision.
- **Behavior / upstream:** Defines default project docs, OpenSpec/roadmap
  records, local-map criteria, and installed-kit ownership. OpenSpec knows
  artifact paths, not durable documentation locations or ownership.
- **Class:** Advisory defaults plus enforceable ownership, neutral, planning
  and documentation work.
- **Recommendation / owner / benefit:** `retain`; C03 — Design
  documentation-plan rule may require a location
  but must not copy the map or treat it as write authority.
- **Proof / risk / rollback:** `V3`, `R3`, `R4`. Risk is hard-coded paths in
  adopter prompts; remove them.

### S12 — Isolated-agent profiles

- **Source / audience / trigger:** `.openspec-kit/standards/isolated-agent-profiles.md`;
  lifecycle Stage 1 or documentation comprehension.
- **Behavior / upstream:** Selects semantic profiles, maps them to harnesses,
  validates read-only configuration, records actual selectors and fallback,
  and keeps role behavior with its owner. OpenSpec has no equivalent profile
  contract.
- **Class:** Enforceable, neutral, at isolation decision, directly testable.
- **Recommendation / owner / benefit:** `retain`; no OpenSpec injection because
  it cannot select or verify the host harness.
- **Proof / risk / rollback:** `V3`, `V6`, `R7`. Risk is a false independence
  claim; preserve the profile owner.

### S13 — Durable records and overlap

- **Source / audience / trigger:** `.openspec-kit/standards/operations-and-handoffs.md`
  — records and overlap; governed planning, execution, review, completion.
- **Behavior / upstream:** Places evidence by lifecycle and resolves write-set
  and evidence-dependency overlap proportionally. OpenSpec reports roots and
  artifact paths but not OSGK records or overlap authority.
- **Class:** Enforceable, neutral, before action and record writes,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V3`, `R1`, `R5`. Risk is a hidden lock or
  misplaced records; keep canonical procedure.

### S14 — Delta archive applicability

- **Source / audience / trigger:** operations standard — `Verify delta archive
  applicability`; changed deltas before plan stability, acceptance, or
  completion.
- **Behavior / upstream:** Compares complete accepted scenario sets, uses
  explicit delta operations, and resolves validator disagreement. OpenSpec 1.8
  now validates scenario loss and supplies structured Show inventory, but
  notes, applicability, and governance meaning remain incomplete.
- **Class:** Enforceable, neutral, plan/review/completion, deterministic plus
  judgment.
- **Recommendation / owner / benefit:** `retain` until later structured-Show
  work proves the planned focused reduction. Do not inject into Specs or
  Archive guidance.
- **Proof / risk / rollback:** `V3`, `V8`, `V12`, `R5`. Risk is silent scenario
  or note loss; restore direct comparison.

### S15 — Git checkpoint and handoff

- **Source / audience / trigger:** operations standard — `Checkpoint one
  governed workflow run` and `Hand off exact state`; every governed mutation.
- **Behavior / upstream:** Defines exact staging, one working commit, safe
  amendment, review packet, cross-owner finalization, and handoff. OpenSpec
  does not manage Git or OSGK review packets.
- **Class:** Enforceable, neutral, post-validation/transition, directly
  inspectable.
- **Recommendation / owner / benefit:** `retain`; never inject into Apply or
  Archive guidance.
- **Proof / risk / rollback:** `V3`, `R1`, `R5`. Risk is publishing or
  rewriting unsafe history; preserve Operations ownership.

### S16 — Exploration composition

- **Source / audience / trigger:** `.openspec-kit/standards/planning-and-exploration.md`;
  ordinary exploration or Deep/Adversarial Roadmap/Plan Review.
- **Behavior / upstream:** Composes upstream Explore as read-only and confines
  review Explore to a frozen packet with no writes, disposition, or routing.
  OpenSpec supplies Explore mechanics but not OSGK review ownership.
- **Class:** Enforceable composition, neutral, planning/review,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection because the
  rule controls when and how a separate workflow is invoked.
- **Proof / risk / rollback:** `V3`, `R5`. Risk is reviewer mutation or hidden
  planning; restore the standard.

### S17 — Research and decisions

- **Source / audience / trigger:** `.openspec-kit/standards/research-and-decisions.md`;
  material facts, ambiguity, risks, or options.
- **Behavior / upstream:** Prioritizes real project and primary evidence,
  separates facts from decisions, asks consequential questions, compares
  options, and persists decision context. Upstream Design overlaps alternatives
  but not research provenance or decision ownership.
- **Class:** Advisory with plan/review enforcement, neutral except project
  facts, research and planning, inspectable.
- **Recommendation / owner / benefit:** `retain`; no general injection. C04 —
  Conditional Design upstream-composition rule is provisionally rejected, so
  research alternatives remain with this standard and the governed wrapper.
- **Proof / risk / rollback:** `V3`, `V9`, `R2`, `R6`. Risk is forcing research
  ceremony or leaking local facts; remove broad prompt text.

### S18 — Review entry and Preflight

- **Source / audience / trigger:** `.openspec-kit/standards/review-and-response.md`
  — entry, key terms, Preflight, coverage, rigor, and packets; completed
  mutations or eligible human review input.
- **Behavior / upstream:** Preserves provenance, baseline, protected meaning,
  factor-based coverage/rigor, and isolated versus context-integrated Stage 1.
  OpenSpec Verify does not own these lifecycle decisions.
- **Class:** Enforceable, neutral, review entry, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V3`, `R1`, `R5`, `R7`. Risk is manufactured
  automatic entry or unbounded review; keep the standard.

### S19 — Review Stage 1

- **Source / audience / trigger:** review standard — `Stage 1 — inspect and
  challenge`; scoped roadmap, plan, or delivery review.
- **Behavior / upstream:** Checks outcome, omissions, complexity, standards,
  intent, alternatives, risk, proof, and governance integrity and returns
  advisory findings only. Verify contributes delivery evidence but cannot
  disposition or mutate.
- **Class:** Read-only enforceable boundary, neutral, review-time,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; compose Verify/Explore but do
  not inject Stage 1 rules.
- **Proof / risk / rollback:** `V3`, `R5`, `R7`. Risk is reviewer self-approval;
  restore advisory-only ownership.

### S20 — Review Stage 2 and correction routing

- **Source / audience / trigger:** review standard — Stage 2 and authority
  routes; every supplied item or Stage 1 finding.
- **Behavior / upstream:** Recovers protected meaning, assesses full impact,
  dispositions items, classifies response, decides authority, and routes local,
  plan, strategic, or separate corrections. OpenSpec has no authority model.
- **Class:** Enforceable, neutral, review-time, critical-testable.
- **Recommendation / owner / benefit:** `retain`; no prompt injection.
- **Proof / risk / rollback:** `V3`, `R1`. Risk is an advisory finding becoming
  mutation authority; keep Stage 2 canonical.

### S21 — Proof, acceptance, records, and convergence

- **Source / audience / trigger:** review standard — proof/acceptance scope,
  history, records, and convergence; every reviewed result and correction.
- **Behavior / upstream:** Repeats only affected proof, previews then verifies
  evidence, never infers acceptance, records decisions in lifecycle-owned
  files, and limits correction cycles. OpenSpec Verify is advisory and Archive
  does not provide human acceptance.
- **Class:** Enforceable, neutral, review/acceptance, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection. Candidate C06 —
  Apply documentation and evidence closure guidance
  may improve evidence preparation but cannot replace this review owner.
- **Proof / risk / rollback:** `V3`, `R1`, `R5`. Risk is inferred acceptance or
  review loops; preserve the standard.

### S22 — Roadmap selection, bounded items, and sequencing

- **Source / audience / trigger:** `.openspec-kit/standards/roadmaps.md` —
  roadmap choice, items, dependencies, and reasoning; strategy work.
- **Behavior / upstream:** Uses a roadmap only for a multi-change functional
  objective and defines bounded item fields and real dependency sequencing.
  OpenSpec manages one change and does not own multi-change strategy.
- **Class:** Enforceable strategy, neutral, roadmap development,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; do not inject into change
  artifacts.
- **Proof / risk / rollback:** `V3`, `R1`. Risk is mirroring strategy into
  every proposal; keep roadmap ownership.

### S23 — Roadmap ownership and change transition

- **Source / audience / trigger:** roadmap standard — support files, canonical
  ownership, move from item to change, lifecycle progression; roadmap-linked
  planning/completion.
- **Behavior / upstream:** Keeps one canonical roadmap layer, change detail in
  OpenSpec after initiation, and exact readiness/completion transitions.
  Upstream does not govern roadmap pointers.
- **Class:** Enforceable, neutral, phase transitions, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; C02 — Proposal
  governance-quality rules may ask a Proposal to
  preserve an existing trace but must not copy roadmap state.
- **Proof / risk / rollback:** `V3`, `R1`, `R6`. Risk is dual canonical state;
  remove injected strategy detail.

### S24 — Roadmap-impact taxonomy

- **Source / audience / trigger:** roadmap standard — `Decide whether a review
  response changes the roadmap`; accepted review responses.
- **Behavior / upstream:** Chooses no-roadmap-change or roadmap-layer effect and
  routes update-now versus standalone defer/skip. OpenSpec has no equivalent.
- **Class:** Enforceable, neutral, Stage 2, critical-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V3`, `R1`. Risk is applying unauthorized
  roadmap effects; preserve canonical routing.

### S25 — Risk-selected testing and fixtures

- **Source / audience / trigger:** `.openspec-kit/standards/testing-and-evidence.md`
  — evidence selection, checks, and fixtures; planning/implementation/review.
- **Behavior / upstream:** Starts from claims and risks, chooses the cheapest
  credible real or automated proof, and prevents fixtures or test count from
  substituting for behavior. Upstream Tasks only asks that tasks be verifiable.
- **Class:** Advisory with review enforcement, neutral, plan and execution,
  inspectable.
- **Recommendation / owner / benefit:** `retain`; C02 — Proposal
  governance-quality rules and C05 — Tasks documentation/evidence closure rule
  may request named
  proof without injecting the full testing doctrine.
- **Proof / risk / rollback:** `V3`, `R2`, `R4`. Risk is test ceremony; keep
  risk-based ownership.

### S26 — Stable evidence and acceptance labels

- **Source / audience / trigger:** testing standard — `Observable evidence and
  completion`; every nontrivial plan and delivery.
- **Behavior / upstream:** Requires stable Automated Evidence and Human
  Acceptance labels, actual observations and limitations, honest terminal
  states, real-use anchors, and explicit post-review acceptance. OpenSpec's
  standard Proposal has no evidence/acceptance section.
- **Class:** Enforceable through lifecycle reviews, neutral, Proposal/Tasks and
  delivery, scenario-testable.
- **Recommendation / owner / benefit:** `candidate` C02 — Proposal
  governance-quality rules for Proposal plan presence and C06 — Apply
  documentation and evidence closure guidance for Apply evidence preparation.
  Retain the standard and
  Review as owners.
- **Proof / risk / rollback:** `V3`, `V7`, `V11`, `R2`, `R5`. Risk is confusing
  planned proof with observed evidence; rollback removes prompt rules and
  restores any later consolidated text.

## Lifecycle skills

Each skill remains the enforceable owner for its gate and writes. Candidate
injection may reduce repeated quality reminders but cannot remove any gate,
declaration, stop, or checkpoint rule.

### L01 — Roadmap Develop eligibility and context

- **Source / audience / trigger:** `.agents/skills/osgk-roadmap-develop/SKILL.md`
  — eligibility, required context, and conditional references; strategy for
  one objective.
- **Behavior / upstream:** Qualifies roadmap-only work and discovers exact
  roadmap/support/review paths, evidence, overlap, and history. OpenSpec
  Explore supplies research mechanics only.
- **Class:** Enforceable, neutral, entry-time, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`. Risk is planning or
  implementation from a strategy request; keep the skill.

### L02 — Roadmap Develop authority and review modes

- **Source / audience / trigger:** Roadmap Develop — modes, declaration,
  Authoring, and Review; qualified roadmap mutation or review.
- **Behavior / upstream:** Separates roadmap authoring from review, composes
  Explore, freezes a working commit, and runs proportional review with Stage 2
  ownership. Upstream does not provide this lifecycle.
- **Class:** Enforceable, neutral, mutation/review, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; reference canonical standards
  where repetition is already bounded by links.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`, `R7`. Risk is reviewer
  self-mutation; preserve skill ownership.

### L03 — Roadmap Develop writes and stop

- **Source / audience / trigger:** Roadmap Develop — writes, validation,
  checkpoint, stop; end of roadmap work.
- **Behavior / upstream:** Limits paths, verifies strategy, creates one
  `roadmap:` run, and recommends without starting the next action.
- **Class:** Enforceable, neutral, terminal, inspectable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L04 — Change Initiate eligibility and upstream route

- **Source / audience / trigger:** `.agents/skills/osgk-change-initiate/SKILL.md`
  — eligibility/context and Procedure step 1; first plan for one outcome.
- **Behavior / upstream:** Qualifies planning, then selects Continue, Propose,
  or exceptional New/Continue and composes Explore. Upstream supplies those
  mechanics but not their OSGK authority or selection boundary.
- **Class:** Enforceable composition, neutral, planning entry,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; do not inject route logic.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L05 — Change Initiate complete-plan quality

- **Source / audience / trigger:** Change Initiate — authority declaration and
  Procedure step 2; plan authoring.
- **Behavior / upstream:** Requires coherent proposal/spec/design/tasks,
  documentation plan, evidence/acceptance, dependencies, risks, and roadmap
  trace without mirroring detail. Upstream generates artifacts but omits
  several OSGK quality elements.
- **Class:** Mixed enforceable/advisory, neutral except project/roadmap facts,
  artifact creation, testable.
- **Recommendation / owner / benefit:** `retain` as gate; evaluate C02 —
  Proposal governance-quality rules, C03 — Design documentation-plan rule,
  and C05 — Tasks documentation/evidence closure rule to
  improve first-pass artifact quality and later `consolidate after proof` only
  the exact duplicated reminders.
- **Proof / risk / rollback:** `V4`, `V7`-`V10`, `R2`, `R3`, `R5`, `R6`.

### L06 — Change Initiate handoff and write boundary

- **Source / audience / trigger:** Change Initiate — checkpoint, automatic Plan
  Review handoff, writes, stop; complete first plan.
- **Behavior / upstream:** Creates one `initiate:` commit, supplies facts but
  not review labels, and prevents implementation/roadmap/acceptance effects.
- **Class:** Enforceable, neutral, transition, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L07 — Plan Review eligibility and Preflight

- **Source / audience / trigger:** `.agents/skills/osgk-plan-review/SKILL.md` —
  eligibility/context, gate, and Preflight; complete Apply-ready plans or
  eligible human plan input.
- **Behavior / upstream:** Verifies target and provenance, selects coverage,
  rigor, isolation, Explore, and archive applicability. Upstream Validate does
  not own review scope.
- **Class:** Enforceable/read-only, neutral, review entry,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`, `R7`.

### L08 — Plan Review Stage 2 and preview

- **Source / audience / trigger:** Plan Review — Stage 2; every review item and
  evidence/acceptance label.
- **Behavior / upstream:** Dispositions impacts, routes Update, controls
  amendments/convergence, and previews proof without accepting. OpenSpec has
  no Stage 2.
- **Class:** Enforceable, neutral, review, critical-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L09 — Plan Review writes and stop

- **Source / audience / trigger:** Plan Review — write/validation/checkpoint and
  return; review record mutation.
- **Behavior / upstream:** Restricts review writes, validates plan/deltas, and
  requires separate execution authority after stability.
- **Class:** Enforceable, neutral, terminal, inspectable.
- **Recommendation / owner / benefit:** `retain`.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L10 — Change Update eligibility and packet

- **Source / audience / trigger:** `.agents/skills/osgk-change-update/SKILL.md`
  — eligibility/context/gate; exact correction to a complete plan.
- **Behavior / upstream:** Requires a qualified Stage 2 or Governance packet
  and rejects raw feedback. Upstream Update accepts user revisions but does not
  establish OSGK authority.
- **Class:** Enforceable, neutral, correction entry, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L11 — Change Update reconciliation

- **Source / audience / trigger:** Change Update — Procedure; qualified plan
  correction.
- **Behavior / upstream:** Composes upstream artifact discovery/revision,
  reconciles every affected plan surface, preserves roadmap ownership and
  labels, validates deltas, and returns exact impacts. Upstream owns mechanics;
  OSGK owns correction scope and coherence.
- **Class:** Enforceable composition, neutral, update, testable.
- **Recommendation / owner / benefit:** `retain`; do not inject correction
  authority into artifact rules.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L12 — Change Update writes and Plan Review return

- **Source / audience / trigger:** Change Update — writes/checkpoint/stop;
  after every plan mutation.
- **Behavior / upstream:** Edits only existing qualified artifacts, creates or
  safely amends one `update:` run, and always returns to Plan Review before
  execution.
- **Class:** Enforceable, neutral, transition, scenario-testable.
- **Recommendation / owner / benefit:** `retain`.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L13 — Change Execute eligibility and Apply inputs

- **Source / audience / trigger:** `.agents/skills/osgk-change-execute/SKILL.md`
  — eligibility/context/gate; stable reviewed plan under execution.
- **Behavior / upstream:** Runs exact status and Apply instructions, verifies
  authority/overlap/checkpoint, and composes upstream task mechanics. Upstream
  Apply supplies schema paths, context files, progress, and task loop but not
  OSGK execution authority.
- **Class:** Enforceable composition, neutral, execution entry,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; C06 — Apply documentation
  and evidence closure guidance may add advisory evidence
  closure only.
- **Proof / risk / rollback:** `V4`, `V11`, `R1`, `R5`.

### L14 — Change Execute delivery, documentation, and evidence

- **Source / audience / trigger:** Change Execute — Procedure steps 1-5 and
  correction boundary; active task delivery.
- **Behavior / upstream:** Completes approved implementation/docs/cleanup/
  validation/evidence, runs fresh-reader checks, records actual proof, and
  routes plan changes through Update. Upstream Apply marks tasks and pauses on
  uncertainty but does not own OSGK evidence or documentation checks.
- **Class:** Mixed enforceable/advisory, neutral except project facts,
  execution, testable.
- **Recommendation / owner / benefit:** `retain`; evaluate C06 — Apply
  documentation and evidence closure guidance for a concise
  Apply reminder. Consolidate only an exact proven duplicate; never remove the
  execution-owned checks.
- **Proof / risk / rollback:** `V4`, `V11`, `R3`, `R5`, `R7`.

### L15 — Change Execute writes, checkpoint, and review handoff

- **Source / audience / trigger:** Change Execute — Procedure step 6, writes,
  validation, stop; completed delivery.
- **Behavior / upstream:** Limits delivery paths, creates one `execute:`
  working commit, supplies the frozen packet, and immediately enters Change
  Review without self-classifying it.
- **Class:** Enforceable, neutral, transition, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L16 — Change Review eligibility and Preflight

- **Source / audience / trigger:** `.agents/skills/osgk-change-review/SKILL.md`
  — eligibility/context/gate and Preflight; completed delivery or human review
  input.
- **Behavior / upstream:** Verifies the Execute packet and review baseline,
  chooses coverage/isolation, composes Verify, and preserves roadmap and delta
  evidence. Upstream Verify is advisory only.
- **Class:** Enforceable/read-only, neutral, delivery review entry,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`, `R7`.

### L17 — Change Review Stage 2 and corrections

- **Source / audience / trigger:** Change Review — Stage 2/corrections;
  findings or human delivery input.
- **Behavior / upstream:** Dispositions impacts, preserves roadmap alignment,
  routes implementation/plan/strategy corrections through their owners, and
  limits cycles. OpenSpec Verify cannot authorize or route mutation.
- **Class:** Enforceable, neutral, review, critical-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L18 — Change Review evidence, acceptance, and writes

- **Source / audience / trigger:** Change Review — evidence/acceptance,
  writes/checkpoint/stop; stable delivery review.
- **Behavior / upstream:** Independently verifies Automated Evidence, records
  proof gaps, presents Human Acceptance only after stability, and never infers
  acceptance. Writes only findings/evidence records.
- **Class:** Enforceable, neutral, post-delivery, scenario-testable.
- **Recommendation / owner / benefit:** `retain`; C06 — Apply documentation
  and evidence closure guidance cannot replace it.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L19 — Change Complete eligibility and guards

- **Source / audience / trigger:** `.agents/skills/osgk-change-complete/SKILL.md`
  — eligibility/context/authority gate; reviewed and explicitly accepted
  change.
- **Behavior / upstream:** Requires terminal evidence/acceptance, resolved
  findings, safe dependencies/Git/paths, exact authority, and no inferred
  acceptance. Upstream Archive permits confirmation around incomplete work and
  cannot replace these guards.
- **Class:** Enforceable, neutral, completion entry, critical-testable.
- **Recommendation / owner / benefit:** `retain`; specifically reject Archive
  injection that appears to grant or summarize completion authority.
- **Proof / risk / rollback:** `V4`, `V12`, `R1`, `R5`.

### L20 — Change Complete ordered transaction

- **Source / audience / trigger:** Change Complete — Procedure and correction
  gate; after all completion guards pass.
- **Behavior / upstream:** Precomputes delta, roadmap, and link effects,
  composes sync/archive, verifies results, applies only authorized effects, and
  stops on partial failure. OpenSpec 1.8 owns transaction mechanics; OSGK owns
  guards and surrounding effects.
- **Class:** Enforceable composition, neutral, completion, integration-testable.
- **Recommendation / owner / benefit:** `retain`; no Archive guidance
  candidate because the enforceable ordering must remain here.
- **Proof / risk / rollback:** `V4`, `V12`, `R1`, `R5`.

### L21 — Change Complete writes and terminal handoff

- **Source / audience / trigger:** Change Complete — permitted writes,
  validation, checkpoint, stop; completion mutation.
- **Behavior / upstream:** Restricts spec/archive/roadmap/link/evidence paths,
  creates `complete:`, reports partial state, and does not start a successor or
  publish.
- **Class:** Enforceable, neutral, terminal, inspectable.
- **Recommendation / owner / benefit:** `retain`.
- **Proof / risk / rollback:** `V4`, `R1`, `R5`.

### L22 — Manage Documentation assessment boundary

- **Source / audience / trigger:** `.agents/skills/osgk-manage-documentation/SKILL.md`
  — eligibility/context/gate; a named documentation assessment or selected
  bounded batch.
- **Behavior / upstream:** Starts read-only, distinguishes prompt-only edits
  from governed behavior, discovers the complete related-document set, and
  protects installed kit ownership. OpenSpec has no standalone documentation
  owner.
- **Class:** Enforceable, neutral, documentation entry,
  scenario-testable.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V4`, `R1`, `R3`.

### L23 — Manage Documentation three lenses and reader

- **Source / audience / trigger:** Manage Documentation — Procedure steps 1-6;
  substantial assessment.
- **Behavior / upstream:** Applies completeness, reader effectiveness, and
  organization; records passage-specific findings; runs the fresh-reader
  profile; dispositions comments; and presents exact batches. OpenSpec does
  not provide this assessment.
- **Class:** Advisory assessment with enforceable boundary, neutral, before
  recommendations, reader-testable.
- **Recommendation / owner / benefit:** `retain`; no artifact injection.
- **Proof / risk / rollback:** `V4`, `R3`, `R7`.

### L24 — Manage Documentation writes and stop

- **Source / audience / trigger:** Manage Documentation — permitted writes,
  correction gate, validation, checkpoint, stop; owner-selected batch.
- **Behavior / upstream:** Writes only exact project-owned docs, routes
  governed changes to lifecycle owners, creates a bounded checkpoint, and
  stays outside formal phases.
- **Class:** Enforceable, neutral, mutation/terminal, scenario-testable.
- **Recommendation / owner / benefit:** `retain`.
- **Proof / risk / rollback:** `V4`, `R1`, `R3`.

## Kit guidance, templates, configuration, and tests

### D01 — Kit README lifecycle orientation

- **Source / audience / trigger:** `.openspec-kit/README.md`; installed owners
  and agents orienting to the kit.
- **Behavior / upstream:** Explains payload ownership, primary/supporting
  actions, review, isolation, commits, authority/acceptance, and canonical
  links. Upstream documents OpenSpec actions, not OSGK governance.
- **Class:** Documentation/reference, neutral, human/agent orientation,
  fresh-reader-testable.
- **Recommendation / owner / benefit:** `reference`: retain audience-needed
  overview and canonical links. Later documentation work may consolidate
  repeated detail only on independent reader evidence, not through injection.
- **Proof / risk / rollback:** `V5`, `R4`. Risk is hiding critical entry rules
  behind links; restore necessary orientation.

### D02 — Documentation-management guide

- **Source / audience / trigger:** `.openspec-kit/docs/documentation-management.md`;
  users choosing tracked or standalone documentation work.
- **Behavior / upstream:** Explains the two routes, lifecycle integration,
  assessment batches, reader behavior, indexes/maps, and installed-kit
  boundary. OpenSpec has no equivalent guide.
- **Class:** Documentation/reference, neutral, user decision time,
  fresh-reader-testable.
- **Recommendation / owner / benefit:** `retain` as the complete user guide;
  link rather than inject.
- **Proof / risk / rollback:** `V5`, `R3`, `R4`. Risk is losing user-visible
  permission boundaries; restore the guide.

### D03 — Evidence and acceptance template

- **Source / audience / trigger:** `.openspec-kit/templates/evidence-and-acceptance-plan.md`;
  Proposal authoring.
- **Behavior / upstream:** Provides stable Automated Evidence and Human
  Acceptance headings and fields. OpenSpec's Proposal template omits them.
- **Class:** Advisory structure with lifecycle enforcement, neutral,
  Proposal-time, deterministic.
- **Recommendation / owner / benefit:** `retain`; candidate C02 — Proposal
  governance-quality rules should require
  the content but reference this template rather than copy it into every
  instruction response.
- **Proof / risk / rollback:** `V5`, `V7`, `R2`, `R4`.

### D04 — Roadmap template

- **Source / audience / trigger:** `.openspec-kit/templates/roadmap.md`; new
  roadmap authoring.
- **Behavior / upstream:** Provides objective, evidence, bounded item fields,
  decisions, triggers, and one next action. OpenSpec has no roadmap artifact.
- **Class:** Advisory structure with Roadmap Review enforcement, neutral,
  roadmap-time.
- **Recommendation / owner / benefit:** `retain`; no OpenSpec injection.
- **Proof / risk / rollback:** `V5`, `R4`.

### D05 — Future-ideas template

- **Source / audience / trigger:** `.openspec-kit/templates/future-ideas.md`;
  owner-approved preservation of useful out-of-objective ideas.
- **Behavior / upstream:** Prevents unapproved ideas from becoming roadmap
  commitments and records value, exclusion, evidence, and relationship.
- **Class:** Enforceable write boundary plus advisory template, neutral,
  roadmap support.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V5`, `R1`, `R4`.

### F01 — Current project OpenSpec configuration

- **Source / audience / trigger:** `openspec/config.yaml`; every supported
  OpenSpec artifact/Apply/Archive instruction request in this repository.
- **Behavior / upstream:** Currently selects `spec-driven` and contains only
  upstream comments/examples; it injects no OSGK context, rules, or guidance.
- **Class:** Project-owned configuration surface; future reusable baseline must
  remain neutral and preservation-aware.
- **Recommendation / owner / benefit:** `retain unchanged` during mapping.
  After the bounded session audit and final owner disposition, Change Update
  and Plan Review may authorize exact candidates; later installation must
  preserve project-owned additions.
- **Proof / risk / rollback:** `V6`-`V12`, `R6`. Risk is overwriting adopter
  content. Future rollback restores the pre-candidate YAML.

### F02 — Isolated-agent profile configuration

- **Source / audience / trigger:** `.openspec-kit/config/isolated-agent-profiles.json`;
  profile selection.
- **Behavior / upstream:** Declares required profiles, read-only permissions,
  record fields, Codex model/reasoning mappings, escalation, and fallback.
  OpenSpec does not supply this configuration.
- **Class:** Enforceable configuration, neutral, isolation-time,
  deterministic.
- **Recommendation / owner / benefit:** `retain`; do not inject.
- **Proof / risk / rollback:** `V6`, `R7`.

### F03 — OpenSpec compatibility configuration

- **Source / audience / trigger:** `.openspec-kit/config/openspec-compatibility.json`;
  runtime preflight and generation maintenance.
- **Behavior / upstream:** Declares exact version, command/JSON contracts,
  candidate/supported/selected tools, generated shape, and discovery roots.
  OpenSpec supplies behavior but not this kit release's admission policy.
- **Class:** Enforceable configuration, neutral except selected installation
  choice, preflight-time, deterministically tested.
- **Recommendation / owner / benefit:** `retain`; no instruction injection.
- **Proof / risk / rollback:** `V6`, `V13`, `R5`.

### F04 — Generation-only configuration

- **Source / audience / trigger:** `.openspec-kit/config/openspec-generation/openspec/config.json`;
  isolated OpenSpec `init/update` only.
- **Behavior / upstream:** Selects the custom ten-workflow skills-only profile
  and disables telemetry inside the isolated configuration. It is not ordinary
  project instruction context.
- **Class:** Enforceable generation input, neutral for this kit release,
  generation-time, deterministic.
- **Recommendation / owner / benefit:** `retain`; keep isolated from normal
  instruction injection.
- **Proof / risk / rollback:** `V6`, `R5`, `R6`.

### F05 — Distribution declaration

- **Source / audience / trigger:** `.openspec-kit/distribution.txt`; source
  packaging/installation.
- **Behavior / upstream:** Includes `.openspec-kit/` and only the `osgk-*`
  namespace, excluding generated and unrelated skills. OpenSpec does not own
  kit payload selection.
- **Class:** Enforceable configuration, neutral, distribution-time,
  deterministically tested.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V6`, `V13`, `R4`.

### T01 — Distribution behavior tests

- **Source / audience / trigger:** `tests/distribution-boundary.test.mjs`;
  distribution/namespace changes.
- **Behavior / upstream:** Proves the exact two entries, eight custom skills,
  matching frontmatter, no aliases, and generated-workflow exclusion.
- **Class:** Enforceable deterministic evidence, neutral, CI/validation.
- **Recommendation / owner / benefit:** `retain`; test behavior rather than
  inject it.
- **Proof / risk / rollback:** `V13`, `R4`. Risk of removal is payload leakage;
  restore the test.

### T02 — Runtime preflight behavior tests

- **Source / audience / trigger:** `tests/openspec-preflight.test.mjs`; runtime
  compatibility changes.
- **Behavior / upstream:** Proves exact success plus older/newer/missing/
  unverifiable/missing-command/contract-mismatch failures. OpenSpec reports
  runtime behavior but not the kit's fail-closed admission contract.
- **Class:** Enforceable deterministic evidence, neutral for the selected
  release, preflight validation.
- **Recommendation / owner / benefit:** `retain`; no injection.
- **Proof / risk / rollback:** `V13`, `R4`, `R5`. Risk of removal is unproved
  runtime admission; restore the test.

## Channel recommendations

These are provisional candidates for the bounded session audit. Their wording
is exact enough to audit and discuss but is not approved implementation text.
The audit and final owner disposition may revise or reject any item. A later
Change Update must make every selected candidate's wording, paths, removals,
fixtures, metrics, thresholds, and order canonical before any harness or
candidate mutation.

### Candidate C01 — Common responsibility and precedence context

- **Destination and timing:** concise `context` visible through Proposal,
  Specs, Design, Tasks, Apply, and Archive instruction JSON. Generated Explore
  also reads it directly and generated Propose consumes it per artifact.
  Generated Update is a conditional coverage gap: ordinary edits may never
  request artifact instructions, and its substantial-rewrite path explicitly
  names rules/template rather than common context.
- **Provisional injected text:**

  > OpenSpec owns schema, artifact paths, instruction output, task progress,
  > validation, and archive mechanics. When a Governance Kit workflow is
  > active, its governed frame and wrapper retain authority, lifecycle routing,
  > review, acceptance, evidence, roadmap, and checkpoint ownership. Canonical
  > requirements remain in root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
  > applicable standards selected there, and the active `osgk-*` wrapper; this
  > context summarizes rather than replaces those owners. Context and artifact
  > rules are prompt-level constraints, and operation guidance is advisory;
  > none grants permission, changes CLI state or resolved paths, satisfies
  > artifacts or tasks, or proves completion. Keep repository identity,
  > architecture, commands, paths, and conventions in project-owned
  > instructions. For substantive human- or agent-facing writing, preserve
  > required OpenSpec structure and write for a fresh reader: lead with the
  > outcome, use precise plain language, make decisions, conditions, actions,
  > and consequences explicit, and remove ambiguity and unnecessary
  > repetition.
- **Retained owner and removal candidate:** G01-G10, K01-K03, S18-S24, and all
  lifecycle gates remain. After proof, consolidate only exact repeated
  precedence explanations in wrapper-local prose; never remove the authority,
  declaration, route, or stop rules.
- **Expected benefit:** one visible neutral responsibility boundary across all
  instruction channels, fewer inconsistent restatements, and reduced risk of
  treating injected advice as authority.
- **Evidence:** `V7`-`V12`; the complete generated-workflow consumption
  inventory; `R1`, `R2`, `R4`-`R6`; matched applicable, writing-heavy,
  no-writing, and irrelevant commands. Report Update, Sync, and Verify common-
  context behavior as unproved unless a real invocation demonstrates use; do
  not infer consumption from packet availability. Any source-identity leak,
  authority regression, focus regression, or claim that context proves
  completion fails.
- **Risk and rollback:** the short context could look authoritative or become
  another policy copy. Keep it explicitly subordinate; rollback removes the
  `context` value and restores any owner-confirmed consolidated source text.

### Candidate C02 — Proposal governance-quality rules

- **Destination and timing:** `rules.proposal`, visible only in Proposal
  instructions.
- **Provisional injected text:**

  > In addition to OpenSpec's required proposal content, define one coherent,
  > safely deliverable outcome with explicit boundaries and dependency
  > closure. Identify enduring documentation effects and stable automated-
  > evidence and human-acceptance plans.
- **Retained owner and removal candidate:** S03, S06, S22-S23, S25-S26,
  Change Initiate, Plan Review, and the evidence template remain. After proof,
  consolidate only exact first-pass reminders duplicated in Change Initiate;
  retain its eligibility, authority, coherence, roadmap, and review duties.
- **Expected benefit:** fewer incomplete first proposals and fewer correction
  cycles for scope, documentation, evidence, acceptance, or trace omissions.
- **Evidence:** `V7`; `R2`, `R3`, `R5`, `R6`; normal, documentation-impact,
  roadmap-linked, no-documentation, and unrelated project scenarios. Reject
  the item if governance additions displace required OpenSpec Proposal content.
- **Risk and rollback:** Proposal could become overlong or mirror strategy.
  Score instruction/artifact volume and reject mirrored roadmap detail.
  Rollback removes Proposal rules and restores any consolidated reminder.

### Candidate C03 — Design documentation-plan rule

- **Destination and timing:** `rules.design`, visible in every Design
  instruction but applicable only when enduring documentation is affected.
- **Provisional injected text:**

  > In addition to OpenSpec's required architecture and design content, when
  > enduring documentation is affected, record the audience and need, intended
  > document and location, `ADD`/`UPDATE`/`MOVE`/`DELETE`/`SPLIT`/`NONE` action,
  > references to update, and focused proof; justify `NONE`.
- **Retained owner and removal candidate:** S06-S11, Change Initiate, Execute,
  Review, and Manage Documentation remain. After proof, consolidate only the
  exact field list where it is repeated in lifecycle prose; retain ownership,
  reader, and correction rules.
- **Expected benefit:** a single complete planning handoff and deterministic
  trace from design to tasks without copying the documentation standard.
- **Evidence:** `V9`; `R2`, `R3`, `R6`; technical-design-heavy changes,
  changes with documentation, justified `NONE`, removal/link effects, and
  project-specific locations. Any loss of architecture, alternatives, risks,
  migration, or other required Design content is a focus regression and fails.
- **Risk and rollback:** agents may add ceremonial plans. Rubric requires
  concrete enduring knowledge and rejects invented docs. Rollback removes the
  Design rule and restores consolidated text.

### Provisional rejection C04 — Conditional Design upstream-composition rule

- **Decision:** Do not include this rule in the provisional reusable default.
- **Reason:** The general compose-upstream principle is portable, but the
  mapped need is driven mainly by maintaining this kit's OpenSpec wrappers.
  An always-visible conditional Design rule would add another mental model and
  may create irrelevant sections in ordinary adopter projects.
- **Retained owner and removal candidate:** S01-S02, S17, the governed-work
  specification, and Plan/Change Review retain enforcement. After proof,
  consolidate only exact artifact-authoring reminders, not the standard's
  exception or review rules.
- **Reconsideration evidence:** only a repeated project-neutral composition gap
  in the bounded session audit may return C04 for owner consideration. A later
  evaluation would still require wrapper, genuine-gap, and irrelevant
  non-wrapper scenarios under `V9`, `R2`, `R5`, and `R6`.
- **Risk and rollback:** premature adoption would create irrelevant plans and
  duplicate S01/S02. No mutation exists, so rollback is not applicable.

### Candidate C05 — Tasks documentation/evidence closure rule

- **Destination and timing:** `rules.tasks`, visible only in Tasks
  instructions.
- **Provisional injected text:**

  > In addition to the complete implementation task breakdown, carry every
  > non-`NONE` planned documentation action and implementation-owned validation
  > or evidence-preparation activity into explicit tasks. Keep independent
  > review, human acceptance, archive, and roadmap transitions outside the
  > implementation ledger.
- **Retained owner and removal candidate:** S06, S13, S26, Change Initiate,
  Execute, Review, and Complete remain. After proof, consolidate only exact
  ledger-content reminders.
- **Expected benefit:** fewer lost documentation/proof handoffs and less
  lifecycle work mislabeled as implementation tasks.
- **Evidence:** `V10`; `R2`, `R3`, `R5`, `R6`; implementation-heavy,
  non-empty documentation, justified `NONE`, human acceptance, and archive-only
  scenarios. Any loss of the complete technical implementation breakdown is a
  focus regression and fails.
- **Risk and rollback:** too many ceremonial tasks or accidental omission of
  execution-owned evidence preparation. Rubric distinguishes preparation from
  review/acceptance. Rollback removes Tasks rules and restores consolidated
  text.

### Candidate C06 — Apply documentation and evidence closure guidance

- **Destination and timing:** `operations.apply.guidance`, directly consumed
  only by Apply. Generated Verify receives the reused Apply packet but is not
  instructed to consume common context or Apply guidance; future proof records
  packet visibility and non-interference, not Verify behavioral coverage.
- **Provisional injected text:**

  > While completing all built-in Apply work, also close planned
  > documentation, cleanup, validation, and evidence-preparation tasks with
  > observable proof; never mark a task complete from instructions or planned
  > proof alone.

  > When Apply creates or substantially revises documentation, apply the common
  > writing rule and complete the required fresh-reader check before marking
  > the work complete; preserve limitations and leave independent review and
  > human acceptance pending.
- **Retained owner and removal candidate:** S09, S25-S26, Change Execute, and
  Change Review remain enforceable owners. After proof, consolidate only exact
  advisory repetition in Execute, never its authority, correction, reader,
  evidence, task-completion, checkpoint, or review-handoff duties.
- **Expected benefit:** better task/proof closure when Apply is composed and
  fewer premature completion claims.
- **Evidence:** `V11` plus a separate Verify packet observation; `R2`, `R3`,
  `R5`, `R7`; normal, writing-heavy, no-writing, omission-prone, conflicting-
  guidance, and irrelevant-status scenarios. Apply must still complete every
  built-in implementation task; Verify packet visibility cannot count as
  guidance consumption.
- **Risk and rollback:** advisory guidance could be mistaken for evidence or
  duplicate Apply's task loop. The precedence sentence and retained Execute
  gate are critical. Rollback removes Apply guidance and restores consolidated
  text.

### Rejected channel R01 — Specs rules

- **Decision:** Do not propose reusable Specs injection in this mapping.
- **Reason:** OpenSpec 1.8 already supplies behavior-contract boundaries,
  capability paths, delta operations, full `MODIFIED` blocks, normative terms,
  scenarios, and Purpose rules. OSGK's remaining archive-applicability and
  governance-meaning checks are enforceable lifecycle behavior, not artifact
  prose.
- **Evidence / risk / rollback:** `V8`, S14, `R2`, `R5`. Added rules would
  mostly duplicate upstream and could falsely imply that artifact wording
  replaces direct accepted-spec comparison. No mutation, so rollback is not
  applicable.

### Rejected channel R02 — Archive guidance

- **Decision:** Do not propose reusable Archive operation guidance in this
  mapping.
- **Reason:** OpenSpec 1.8 owns archive mechanics and current generated Archive
  already retrieves optional context/guidance. OSGK completion authority,
  acceptance, warnings, roadmap/link effects, recovery, and checkpoint order
  must remain enforceable in Change Complete; advisory Archive prose could
  look like permission or encourage bypassing those guards.
- **Evidence / risk / rollback:** `V12`, L19-L21, `R1`, `R5`. No mutation, so
  rollback is not applicable.

### Unsupported channel R03 — Direct Verify guidance

- **Decision:** Do not propose a Verify-specific reusable injection.
- **Reason:** OpenSpec 1.8 supports operation guidance only for Apply and
  Archive. Generated Verify requests Apply instruction JSON but explicitly
  directs consumption only of `contextFiles`; packet visibility for common
  context or Apply guidance is not a direct Verify behavior contract.
- **Evidence / risk / rollback:** generated Verify inspection, the OpenSpec
  `OPERATION_IDS` contract, `V11`, `R1`, and `R5`. Treating Apply guidance as
  Verify guidance would create false coverage. No mutation, so rollback is not
  applicable.

## Complete source coverage manifest

The inventory command is `V14`. These hashes bind the live reusable baseline
used for this mapping; they are not a durable qualification cache.

```text
c399703c53b4e78b2b8bd2b0b4425a59f8d29e151dc32025cffa51ec5eb5cc95  .agents/skills/osgk-change-complete/SKILL.md
1eccb3ac2e67230bfe8d31b5276f4fe7880fd7b5fd1bf8cf160d1754d08b8ef6  .agents/skills/osgk-change-execute/SKILL.md
1888a3a221b80751a6faf2981381a899292843c98ce6b0c4183a0f14a4345f76  .agents/skills/osgk-change-initiate/SKILL.md
383c6e0d2f11244ca53e721b799ea5fb60d872a1d0ca8945ba24b30e590cbfdc  .agents/skills/osgk-change-review/SKILL.md
35f892698792600917a5f15257216656566f039ee2bf6d473d08a9fd122e9198  .agents/skills/osgk-change-update/SKILL.md
9b161e9767b8796a92f4d823bc22255ded090d95044ada7c26e44b8d1a1f33f8  .agents/skills/osgk-manage-documentation/SKILL.md
e3b9b2fbb4f8218b399a7ed5f6057d213c336a698a27572001cae6cf43b0a239  .agents/skills/osgk-plan-review/SKILL.md
ae1ae7e3e407e823a789ad10e02a1a6001fc7e059fcd6ae71d1c10b49e1c4f8f  .agents/skills/osgk-roadmap-develop/SKILL.md
7642b5aff7f42f1d987cd78dcc3d194b7662981581550387fad39247d232189d  .openspec-kit/GOVERNANCE.md
07ea54fe7a609d0bc773c4013fc2f88b8df0c87f4e788e2c6cc5a64755551633  .openspec-kit/README.md
6ecc15d19d48878b473d2030ef576d1610eadd4e34f158c4bddf6b825ce5f512  .openspec-kit/config/isolated-agent-profiles.json
f5ab80bced1fe70ec7258ae3f0ebbeacc18f39cf949adefc97e82d052fb1fd2e  .openspec-kit/config/openspec-compatibility.json
6f58ef21d73f7102d857f84fcdae3e4118bbf99ded826e0f1a6c89ceffd68265  .openspec-kit/config/openspec-generation/openspec/config.json
33ca4f057753399c65138f00dd578fb37e3a0bbbc734dc542f51d62340ab409c  .openspec-kit/distribution.txt
c645ac09bd0f65ee4ba26dd7c886ac4eae034ec5bf6a996b3766725afbece5a9  .openspec-kit/docs/documentation-management.md
f99f7be34e4f994b2a2da8326857df922db2b0aa958276754264cdcea37faab1  .openspec-kit/standards/architecture-and-design.md
917696a73688db38e432c3627fc8f12bdf32cd1299c9ffbcaac920a68739b7ba  .openspec-kit/standards/change-boundaries.md
7e8987ef74f7f5be4aacb14e41a25b5a8624a0201250338ea8977b54b2d8fe80  .openspec-kit/standards/coding.md
3092fe549dfeb350c4fe3bb8c0143b0934034d398dfc37e81e5c7f4aead26085  .openspec-kit/standards/documentation-map.md
f47ca60a3bbd24117ca7acda1007fec487436e676440f3663ab11a2a9c9a13e0  .openspec-kit/standards/documentation.md
80e9379adda741690de5ef2b7f17987de711cbaa3fba56b0e70600fd347398ad  .openspec-kit/standards/isolated-agent-profiles.md
9d226bde2657280243287739dccfddd3759a02a238629492d0a37fc636fe9944  .openspec-kit/standards/operations-and-handoffs.md
12f0cc73ef609ffff4ee0def59c8176e5dfe50432c2e01abe9f50dc37aecd48c  .openspec-kit/standards/planning-and-exploration.md
b3e93ac6745803a82444c36ed3ff70b3fe3fa5de8266beece9fa1d9531d5eeeb  .openspec-kit/standards/research-and-decisions.md
9ac08bad581c65d0e8a02ad188952fdc2068b1dbaf67923352a6bc98f0d4a44f  .openspec-kit/standards/review-and-response.md
b470da5493eff6ace0b28f5a90bf45a92796fc7c4c3a0d847a6987e23bed3720  .openspec-kit/standards/roadmaps.md
068b793f8e4c41a73f204a8a27fa82baa2eb39ce0f4e36fd3d21439dc9116301  .openspec-kit/standards/testing-and-evidence.md
41f355584fa08e12355c11e022fbfc25f35b691c69a0b0381f1db603256e6a25  .openspec-kit/templates/agents-block.md
328e76b5dab2a7262244d0ec00b698d111c7593db5dda1a49638acd23030b64a  .openspec-kit/templates/evidence-and-acceptance-plan.md
4914063afcb778520f40466f12b14488d7d48e5f298f9e1dafe42a88ae5591aa  .openspec-kit/templates/future-ideas.md
75501ad4023a3e3d75d6ba2402b9b9cb5bef14c711fa79fc14dd5dbcd7704d80  .openspec-kit/templates/roadmap.md
3dca01997e71919148df47a3d6396cc59a9245c8d93295941e8d35831283ea81  AGENTS.md
7f64d2448e1c83ffa6f2f3398b742fb5f2d4d3ea47b2c540a9076484977026b4  openspec/config.yaml
c8431019ee637c8fb412e1a7efa27d849fb4afe494773985b8c6506fe05d1454  tests/distribution-boundary.test.mjs
48ff4de91eaf455e67c871b4548155dd999f4165debaf25b2c17cc410498d59b  tests/openspec-preflight.test.mjs
```

## Provisional recommendation summary before the session audit

Recommended for bounded session-audit assessment, in dependency order:

1. C01 — Common responsibility and precedence context, including canonical-
   owner provenance and compact fresh-reader writing guidance.
2. C02 — Proposal governance-quality rules.
3. C03 — Design documentation-plan rule.
4. C05 — Tasks documentation/evidence closure rule.
5. C06 — Apply documentation and evidence closure guidance.

Recommended rejections:

- C04 — Conditional Design upstream-composition rule, provisionally, because
  project-neutral value outside kit/integration maintenance is unproved.
- R01 Specs rules, because OpenSpec 1.8 already owns the artifact mechanics and
  OSGK's remaining checks are enforceable lifecycle behavior.
- R02 Archive guidance, because advisory text would add authority ambiguity at
  a guard-heavy boundary.
- R03 direct Verify guidance, because OpenSpec 1.8 provides no such channel and
  Apply-packet visibility does not prove Verify consumption.

Recommended retention:

- Keep Governance, the managed kernel, all lifecycle gates, review and
  correction routes, acceptance, roadmap effects, evidence ownership,
  isolated-profile truth, operations/checkpoints, and deterministic tests in
  their current canonical owners.
- Treat every possible source consolidation as conditional on candidate proof
  and separate owner confirmation. This mapping authorizes no deletion.
- Keep repository identity, architecture, commands, paths, and conventions in
  project-owned instructions/configuration, never the reusable template.

Final candidate disposition is contingent on group 6's bounded recent-session
audit and fresh-reader check. That audit may support, reject, or leave
insufficient evidence for any provisional item; it cannot prove improvement.
After final owner disposition, Change Update makes only the accepted/revised
candidates canonical, followed by stable Plan Review. Evaluation-harness work
remains blocked until that corrected plan is stable.

## Superseded three-session recommendation

This section records the first audit result at checkpoint `8a8dff9`. Owner
Direction subsequently established that its `220c7dc` lower bound excluded 30
of 34 locally available exact-root Codex sessions before the original freeze.
Its candidate statuses and C01-only recommendation are superseded and provide
no current disposition basis. The observations remain historical evidence for
their exact three-session scope.

The bounded audit selected all three eligible sessions. It found one repeated
material gap: two different Codex sessions used Markdown tables for long-form
findings or assessments, despite the canonical documentation rule to use
readable sections or lists for findings, decisions, and long explanations. It
found no repeated OpenSpec structure, artifact-completeness, technical/task
balance, documentation-closure, evidence-truth, lifecycle/authority, or focus-
regression failure. The sample contains no in-window Pi output and too little
repeated artifact-authoring or Apply-closure coverage to treat silence as
rejection evidence.

Candidate status after the audit:

1. **C01 — Common responsibility and precedence context:** `supported for
   controlled evaluation`. Retain the proposed non-authoritative ownership
   boundary and compact fresh-reader writing cue. During the post-disposition
   Change Update, make the trial wording explicitly prefer lists or readable
   sections over tables for findings, decisions, and long explanations.
2. **C02 — Proposal governance-quality rules:** `insufficient evidence`.
3. **C03 — Design documentation-plan rule:** `insufficient evidence`.
4. **C05 — Tasks documentation/evidence closure rule:** `insufficient
   evidence`.
5. **C06 — Apply documentation and evidence closure guidance:** `insufficient
   evidence`.

C04 remains `unsupported`. R01 Specs rules is `unsupported` because it would
duplicate upstream writing mechanics and cannot perform direct applicability
checks. R02 Archive guidance is `unsupported` because advisory text cannot own
acceptance, authority, warnings, recovery, roadmap effects, or checkpoint
order. R03 direct Verify guidance is `unsupported` because OpenSpec 1.8 has no
Verify-specific guidance channel. The audit supplies diagnostic selection
evidence only. It
does not approve C01, prove improvement, authorize injection, or authorize any
source consolidation. Governance, standards, and governed wrappers remain the
canonical owners for every candidate behavior.

The exact recommendation for owner disposition is: advance only C01 to the
controlled-evaluation planning correction, with the table-avoidance wording
above; do not advance C02, C03, C04, C05, C06, R01, R02, or R03 on this
evidence. The owner may accept, reject, or revise that complete recommendation;
unchanged rejected or unsupported items need no separate action unless the
owner wants to revise them. `Controlled evaluation` means planning a bounded
test, not adopting guidance. Change Update must make every selected wording,
path, removal, retained owner, fixture, metric, threshold, and order exact;
stable Plan Review must approve that correction before any harness or candidate
implementation begins.

## Accepted naturalistic recommendation and controlled-evaluation packet

The expanded audit freezes 30 ordinary Codex sessions across the complete
locally available exact-root window through the original audit cutoff. It
excludes the controlled Pi qualification session; disposable-canary Codex test
sessions were rooted elsewhere and never entered the exact-root universe. One
selected output is unrelated after content inspection, so 29 naturalistic
repository-work sessions contribute coverage; it is not adaptively replaced.
Full selection, per-session findings, unavailable output, duplicate-target
limitations, and pre/post-generation provenance are recorded in `evidence.md`.

The owner accepted the recommendation on 2026-08-08. The authoritative
candidate dispositions are:

1. **C01 — Common responsibility and precedence context:** `supported for
   controlled evaluation`. Cross-family outputs repeatedly use Markdown tables
   for long findings or explanations. Trial wording should explicitly prefer
   lists or readable sections for findings, decisions, and long explanations.
   The non-authoritative owner boundary remains part of the same candidate;
   Governance, G10/S09, and lifecycle wrappers remain canonical.
2. **C02 — Proposal governance-quality rules:** `supported for controlled
   evaluation`. Multiple independent change targets reached review with
   incomplete outcome boundaries, dependency closure, evidence plans, or
   acceptance sequencing. Proposal is the earliest matching advisory channel;
   Plan Review remains the enforceable owner.
3. **C03 — Design documentation-plan rule:** `insufficient evidence`.
4. **C05 — Tasks documentation/evidence closure rule:** `insufficient
   evidence`.
5. **C06 — Apply documentation and evidence closure guidance:** `insufficient
   evidence`.

C04 remains `unsupported` because observed composition defects are kit-
maintenance architecture rather than a repeated project-neutral Design cue.
R01 Specs rules remains `unsupported`; repeated archive-applicability defects
require direct accepted-spec comparison, not more artifact prose. R02 Archive
guidance remains `unsupported` because advisory guidance cannot own completion
authority, warnings, recovery, roadmap effects, or checkpoint order. R03
direct Verify guidance remains `unsupported` because OpenSpec 1.8 exposes no
Verify-specific guidance channel.

Only C01 and C02 advance to controlled-evaluation planning, in that order. C01
uses the exact corrected `context` text in Design. It scopes required OpenSpec
structure only to OpenSpec artifacts, directs other substantive writing to the
applicable guidelines for its actual purpose and audience, and adds no
universal fresh-reader purpose, audience, or instruction. It also retains the
audited distinction:
“Use lists or readable sections—not tables—for findings, decisions, and long
explanations; reserve tables for compact comparisons or mappings.” C02 uses
the exact `rules.proposal[0]` text in Design. Candidate projections derive from
the frozen live `openspec/config.yaml`; no live configuration or distributable
template changes during evaluation. No source removal is preauthorized, so
injection-only and final-candidate projections are initially byte-identical.
Canonical owners, candidate-specific fixtures, failures, metrics, the 10%
threshold, and the C01-before-C02 stop are exact in Design.

This acceptance is diagnostic selection, not adoption or proof. Change Update
and stable Plan Review must finish before harness construction. No
configuration, injected guidance, source removal, harness, external effect, or
group 7 work is authorized by the acceptance itself.
