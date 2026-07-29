# Independent review findings

## Review target and result

- **Reviewed checkpoint:** `cd87da42438abd1b03c953ecd30f947310df55ea`
- **Plan baseline:** `840e4663b6c8b07336f99abb85be3ae1acaa8da6`
- **Result:** Failed. The change is not ready for acceptance or completion.
- **Reason:** The implementation is structurally complete, but it does not
  meet its own clarity, concision, audience-fit, non-duplication, and
  independent-proof requirements. The owner's detailed reading exposed
  problems that execution's writing check did not detect.

## Verification summary

| Dimension | Result |
| --- | --- |
| Completeness | 26 of 26 tasks are marked complete; all 10 requirements and 45 scenarios have corresponding delivered surfaces. |
| Correctness | Blocking defects remain in lifecycle integration, terminology, user orientation, documentation structure, and writing-quality proof. |
| Coherence | The delivered rules are internally consistent about permissions, but documentation work is presented as a parallel execution procedure and shared guidance is repeated across too many surfaces. |

## ADM-R1 — Documentation is presented as a second execution workflow

- **Severity:** Blocking
- **Affected requirements and paths:** Documentation plan delivery;
  `.agents/skills/change-execute/SKILL.md:98`,
  `openspec/changes/add-documentation-management/specs/change-execution/spec.md:3`,
  `.openspec-kit/standards/documentation.md:22`, and
  `openspec/changes/add-documentation-management/tasks.md:23`
- **Evidence:** The plan correctly says that every non-`NONE` documentation
  action and its proof must become a delivery task. Execution already follows
  the task ledger and marks a task complete only after its implementation and
  proof exist. The added `Deliver the documentation plan` section nevertheless
  tells execution to load the design plan and perform documentation as a
  separate procedure. It also restates the general rule for deciding whether a
  discovery needs Update.
- **Consequence:** An agent cannot tell whether documentation is completed in
  the normal task loop or by a later pass over `design.md`. This creates a real
  risk of duplicate work, skipped task-ledger work, or a documentation cleanup
  pass after implementation.
- **Classification:** Plan and implementation defect
- **Required disposition:** Reconcile the plan and implementation so the
  documentation plan is the planning source and the task ledger is the
  execution source. `change-execute` should say that documentation tasks are
  completed in the normal task loop, with the design plan consulted only for
  the audience, owner, affected links, and proof behind a task. Keep the
  general correction rule in the existing execution section and give at most
  one short documentation example.

## ADM-R2 — Internal vocabulary makes the instructions hard to understand

- **Severity:** Blocking
- **Affected requirements and paths:** Documentation impact planning,
  documentation plan delivery, and the writing rules;
  `.agents/skills/change-initiate/SKILL.md:133-151`,
  `.agents/skills/change-execute/SKILL.md:100-120`,
  `.agents/skills/change-update/SKILL.md:135-150`,
  `.openspec-kit/standards/documentation.md:22-27`,
  and the corresponding change specifications and plan
- **Evidence:** Important instructions depend on unexplained or compressed
  phrases such as `context-bounded rule`, `schema-authoritative artifact`,
  `change-local support record`, `approved consequence`, `reusable-kit
  correction`, and `execution write set`. The change also uses “consumer
  project,” “governance-kit source maintenance,” and “installed kit” before
  clearly explaining the practical distinction.
- **Consequence:** A reader must translate the kit's internal vocabulary before
  they can act. Different agents may infer different permission or routing
  rules from the same sentence.
- **Classification:** Plan and implementation writing defect
- **Required disposition:** Replace coined labels and abstract policy phrases
  with direct descriptions. Explain once, in ordinary language, the difference
  between a project using an installed copy of the kit and this repository
  changing the kit itself. Link to that explanation where the distinction
  matters. Preserve stable workflow and evidence names; this finding does not
  authorize renaming established identifiers merely to make them sound
  friendlier.

## ADM-R3 — The guide and standalone skill lead with mechanics instead of user outcomes

- **Severity:** Blocking
- **Affected requirements and paths:** Focused standalone documentation action
  and human capability orientation;
  `.openspec-kit/docs/documentation-management.md:1-53`,
  `.agents/skills/manage-documentation/SKILL.md:1-17`, and
  `.openspec-kit/README.md:66-72`
- **Evidence:** The guide opens with an unexplained contrast between delivery
  and cleanup, then introduces “project-owned documentation” and a prominent
  installed-kit warning before explaining the feature. Its standalone-action
  bullets describe a map and a bounded sweep, not what a user can accomplish.
  `Choose the smallest useful context` exposes agent loading mechanics in a
  human guide without explaining their benefit. The skill description repeats
  the same process-first framing.
- **Consequence:** A user cannot quickly answer what documentation management
  does, when it happens automatically, or when the standalone skill is useful.
  A rare kit-maintenance distinction distracts from the ordinary use case.
- **Classification:** Implementation defect with a missing acceptance claim
- **Required disposition:** Rewrite the guide and skill description
  outcome-first. Start with a short overview of planning, delivery, independent
  review, and focused standalone maintenance. Describe standalone outcomes,
  such as creating useful project navigation or bringing one named
  documentation area back in line with current behavior. Keep agent loading
  procedure in skills, not in the human overview. Move the installed-kit note
  to the point where a user might otherwise try to edit it.

## ADM-R4 — The standard, default map, and project overlay mix different questions

- **Severity:** Blocking
- **Affected requirements and paths:** Canonical ownership and placement,
  context-limited documentation work, and the common documentation plan;
  `.openspec-kit/standards/documentation.md:5-200`,
  `.openspec-kit/standards/documentation-map.md:1-107`,
  `docs/documentation-map.md:1-67`, and
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md`
- **Evidence:**
  - The standard lists `Why`, `How`, `What`, and `Evidence` as if they were one
    classification. Change evidence and roadmap reasoning already have
    separate owners, while enduring project documentation needs more practical
    guidance about helping people and agents use, understand, operate, and
    safely change the project.
  - `Scope element` includes “removal” without saying that it means removing a
    behavior, interface, workflow, or document.
  - Owner type (project or kit) and information type (project knowledge or
    lifecycle record) are presented as one three-item list even though they are
    different decisions.
  - The default map says the standard “has classified” the need, although an
    agent applies the standard. It also uses the unexplained phrase “mapped
    class.”
  - The installed-kit table appears before the more useful project organization
    guidance.
  - The source-repository overlay repeats default-map concepts and includes
    workflow-specific loading and validation procedure.
  - At 200 lines, the standard reached its own cohesion trigger. Execution
    justified keeping every section but did not test whether planning, context
    loading, and phase-specific maintenance procedure could be shorter or
    moved to the skills that perform it.
- **Consequence:** Readers must separate placement, permission, ownership,
  information purpose, lifecycle authority, and agent procedure themselves.
  The regular project route is harder to find than the exceptional kit route,
  and the local overlay does more repeating than refining.
- **Classification:** Plan and implementation information-architecture defect
- **Required disposition:** Reconcile the plan, specification, and delivered
  documents around distinct questions:
  1. what future people or agents need to accomplish or understand;
  2. which project document owns that knowledge;
  3. whether a lifecycle record separately owns a decision, plan, or evidence;
  4. whether the target is ordinary project documentation or kit source.
  Add brief human and agent examples, explain deletion plainly, keep shared
  writing and ownership rules in the standard, and keep phase procedure in
  skills. Make the default map project-first, place installed-kit routing last,
  and reduce the project overlay to actual local differences and navigation.

## ADM-R5 — The change claims a writing check that it did not perform

- **Severity:** Blocking
- **Affected requirements and paths:** Independent documentation audit,
  task 6.4, AE-1, HA-1, and HA-2;
  `.agents/skills/change-review/SKILL.md:67-84`,
  `openspec/changes/add-documentation-management/tasks.md:40-42`,
  `openspec/changes/add-documentation-management/evidence.md:99-114`,
  and `openspec/changes/add-documentation-management/design.md:360-379`
- **Evidence:** The standard contains useful writing rules and the review skill
  names clarity and concision, but neither provides a repeatable cold-reader
  check. Task 6.4 is marked complete; its recorded evidence discusses line
  counts and cohesion but does not show that an unfamiliar reader tested the
  changed passages. AE-1 explicitly leaves writing quality to later judgment,
  while HA-1 and HA-2 cover routing and discovery rather than whether the
  instructions are understandable. The owner's reading immediately found
  numerous failures.
- **Consequence:** A change can pass execution evidence while visibly violating
  its own writing rules. Reviewers get a list of qualities but no practical
  method or evidence format for applying them.
- **Classification:** Plan, implementation, and evidence defect
- **Required disposition:** Add a small cold-reader checklist and concrete
  bad-to-better examples to the shared writing guidance, then make review
  record evidence for that checklist on the actual changed passages. The check
  should ask whether the reader can identify the purpose, actor, action, next
  step, and any necessary term definition without hidden context. Add a stable
  human-acceptance claim for the usefulness and clarity of the writing. Do not
  add a new writing skill, prose-lint dependency, or automated score that
  pretends to replace reader judgment.

## ADM-R6 — The installed-kit rule is copied more widely than its value warrants

- **Severity:** High
- **Affected requirements and paths:** Canonical ownership and placement;
  `.openspec-kit/standards/documentation.md:59-70`,
  `.openspec-kit/standards/documentation-map.md:28-40`,
  `.openspec-kit/docs/documentation-management.md:7-11`, and the four changed
  lifecycle or supporting skills that repeat the route
- **Evidence:** The plan says the standard is the one owner of the complete
  permission rule, but the same multi-step project/kit/source/install
  distinction appears in initiation, Update, execution, the standalone skill,
  the guide, both maps, the plan, and evidence. The guide makes the rare
  installed-kit case one of its first messages.
- **Consequence:** Repetition increases cognitive load for ordinary project
  work and makes future wording drift more likely. It also weakens the change's
  stated “write once, link from consumers” rule.
- **Classification:** Plan and implementation duplication defect
- **Required disposition:** Keep the complete rule in one canonical standard.
  At action points that can reach installed files, retain only the shortest
  local guard and a link. Remove it from surfaces where it does not affect the
  user's next decision. Keep this source repository's special maintenance
  routing in its project-owned orientation, outside the reusable managed block.

## ADM-R7 — The managed `AGENTS.md` block has a broken reading sequence

- **Severity:** High
- **Affected requirements and paths:** Human and agent entry-point quality;
  `AGENTS.md:21-32` and `.openspec-kit/templates/agents-block.md:3-14`
- **Evidence:** A colon after the governance-contract link promises a list, but
  the plain-language paragraph interrupts before the bullets. The bullets then
  depend on an unexplained priority sequence, especially “otherwise let an
  explicitly invoked governed skill check its target before entry.” The root
  source-repository orientation is correctly outside the managed block, but
  the synchronized reusable block itself remains difficult to parse.
- **Consequence:** The always-loaded entry point obscures the first decision an
  agent must make. Because the root block and template are synchronized, fixing
  only one would also create distribution drift.
- **Classification:** Plan and implementation defect; the original plan's
  explicit exclusion of the managed block is no longer adequate
- **Required disposition:** Update the plan to include the managed block and
  template as one synchronized correction. Put the plain-language rule before
  a complete state-selection sentence, rewrite the three cases in direct
  language, and preserve the current governance behavior.

## Owner-feedback coverage

Every item in the attached feedback is accounted for below. “Satisfied” means
no correction is needed for that narrow point; it does not override a related
finding.

| Feedback item | Review disposition |
| --- | --- |
| Is the documentation plan in the task ledger, and does execution use the ledger or revisit design separately? | `ADM-R1` |
| Does documentation need a separate execution section? | `ADM-R1` |
| The execution-versus-Update rule applies to all tasks, not only documentation. | `ADM-R1` |
| “Approved consequence” is unclear. | `ADM-R2` |
| “Current entry points … context-bounded rule” is jargon. | `ADM-R2` |
| Avoid coined compound adjectives such as “context-bounded,” “change-local,” and “schema-authoritative.” | `ADM-R2` |
| Clarify the paragraph about installed kit files. | `ADM-R2`, `ADM-R6` |
| Clearly explain an ordinary project using the kit versus development of the kit itself. | `ADM-R2` |
| “Reusable-kit change” and “execution write set” are poor wording. | `ADM-R2` |
| Write one canonical rule and refer to it elsewhere; review should check redundancy with a checklist. | `ADM-R5`, `ADM-R6` |
| The human guide should begin with an overview of the feature. | `ADM-R3` |
| “Project-owned documentation” is introduced without explanation. | `ADM-R2`, `ADM-R3` |
| The installed-kit note is too prominent for most users. | `ADM-R3`, `ADM-R6` |
| The purpose of `manage-documentation` is unclear. | `ADM-R3` |
| The map/sweep bullets describe internal processes instead of outcomes. | `ADM-R3` |
| “Choose the smallest useful context” is opaque. | `ADM-R3`; move agent procedure out of the human guide |
| The map should say the agent applies the standard; the standard does not classify by itself. | `ADM-R4` |
| “Mapped class” is unclear. | `ADM-R4` |
| Move the toolkit section of the default map to the bottom. | `ADM-R4`, `ADM-R6` |
| Reconsider `Why` and `Evidence` as enduring-documentation categories and add useful human/agent examples. | `ADM-R4` |
| The fallback location for the documentation plan is badly written. | `ADM-R2` |
| Explain what “removal” means. | `ADM-R4` |
| Separate project-versus-kit ownership from knowledge-versus-lifecycle type. | `ADM-R4` |
| Keep this repository's kit-development instructions outside the reusable managed block. | Satisfied: root `AGENTS.md:3-18` already does this; `ADM-R7` still requires repairing the reusable block's grammar |
| The writing rules were not actually used. | `ADM-R5` |
| The documentation standard is long; move phase procedure to the relevant skills. | `ADM-R4` |
| The project overlay repeats the default and gives regular project work unnecessary kit detail. | `ADM-R4`, `ADM-R6` |
| The managed agent block leaves the governance-contract sentence hanging and interrupts its bullets. | `ADM-R7` |

## Smallest correction route

All seven findings concern the same approved outcome and the files or directly
related rules already used to deliver it. The smallest safe route is one
combined plan-and-remediation pass inside
`add-documentation-management`, followed by a new independent review.

The useful writing improvements belong in this change because it already
promises clear, concise, audience-appropriate documentation and a review that
checks those qualities. The bounded additions are concrete examples, a
cold-reader checklist, evidence that the checklist was applied, and an
outcome-first rewrite of this change's affected surfaces. A general Codex
writing system, new writing skill, repository-wide prose sweep, linter, or
evaluation platform would be a separate outcome and is not part of this route.

## Fresh independent review of `c5a2578`

- **Reviewed checkpoint:** `c5a2578`
- **Result:** Failed. The refinement materially improves the documentation,
  but the standalone assessment contract and optional subagent policy are not
  yet precise enough for acceptance.
- **Verification:** All 36 delivery tasks are marked complete, strict
  validation passes, the execution diff is internally coherent, and a new
  Terra/medium fresh-context A/B reading preferred the refined passages.

## ADM-R8 — Assessment and recommendation are not yet a complete operating phase

- **Severity:** Blocking
- **Affected requirements and paths:** Focused standalone documentation action;
  `.agents/skills/manage-documentation/SKILL.md:16-79`,
  `.agents/skills/manage-documentation/SKILL.md:88-99`, and
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:151-202`
- **Evidence:** The skill now separates discovery, proposal, implementation,
  and validation at heading level, but each functional mode has only a
  one-sentence description. It does not tell the agent how to identify a
  deficiency, connect it to evidence and the applicable standard, or turn it
  into one specific proposed improvement. The proposed-changes list names
  scope and affected documents but does not require a deficiency-by-deficiency
  assessment. The broad-scope rule also treats repository-wide assessment and
  repository-wide redesign as if they require the same route.
- **Consequence:** Two agents can apply the same mode and produce materially
  different assessments. A useful read-only whole-repository documentation
  assessment is unnecessarily prevented even though only the resulting
  redesign, migration, governed decision, or implementation may require a
  lifecycle wrapper.
- **Classification:** Plan and implementation defect
- **Required disposition:** Define five explicit stages: discovery, assessment,
  recommendation, approved implementation, and validation/checkpoint. For each
  functional mode, require the recommendation phase to identify the observed
  deficiency, evidence and applicable standard, reader or system consequence,
  exact proposed improvement, affected documents and relationships, and proof.
  Permit a named whole-repository assessment in read-only mode with declared
  coverage, exclusions, and limitations. Route only proposed implementation
  that changes governed decisions or requires a project-wide redesign,
  migration, or other durable core outcome. Keep assess-only work checkpoint
  free unless the owner separately approves a durable report file; checkpoint
  every approved edit set through the existing explicit-path procedure.

## ADM-R9 — The cold-reader subagent policy has useful evidence but no economical invocation contract

- **Severity:** High
- **Affected requirements and paths:** Documentation plan delivery and
  independent documentation audit;
  `.agents/skills/change-execute/SKILL.md:114-118`,
  `.agents/skills/change-review/SKILL.md:94-99`,
  `openspec/changes/add-documentation-management/specs/change-execution/spec.md:19-22`,
  and
  `openspec/changes/add-documentation-management/specs/change-review/spec.md:29-33`
- **Evidence:** The execution cold read found five real defects that were
  corrected. A separate blind A/B evaluation using `gpt-5.6-terra` with medium
  reasoning and no inherited conversation independently preferred the refined
  passages and confirmed the clearer assessment/edit split, direct invocation,
  index-first route, and reduced map duplication. It also found residual
  ambiguities. Both checks concluded that this evidence is not sufficient to
  mandate routine subagent use. The current skills independently allow the
  same kind of subagent in execution and review without saying when the second
  call adds evidence rather than repeats the first. They also do not define the
  input packet, output record, or overhead measurement.
- **Consequence:** A material documentation change may pay twice for nearly
  the same observation, while different prompts produce incomparable evidence.
  Supplying the whole standard would also make the reader less “cold” and
  increase context cost.
- **Classification:** Plan and implementation design defect
- **Required disposition:** Keep the cold reader optional and targeted. Define
  one minimal packet containing the intended reader, their task, the actual
  passage, and comprehension questions; exclude plans, rationale, evidence,
  and the full standard. The governing agent remains responsible for standards
  compliance. Prefer one execution cold read when a materially rewritten
  instruction or entry point is likely to rely on hidden context. Review
  should not repeat it by default; invoke a new reader only when execution
  evidence is absent, stale after remediation, inadequate, or the independent
  reviewer identifies a material unresolved comprehension risk. Record the
  model/configuration when known, incremental defects found, corrections
  caused, latency or usage when available, and limitations. Do not have the
  cold reader invoke `manage-documentation`: that would load governance,
  standards, maps, approval, and checkpoint procedure and defeat both
  freshness and low overhead.

## ADM-R10 — Progressive disclosure and cohesion guidance are incomplete outside kit-owned files

- **Severity:** High
- **Affected requirement and path:** Effective documentation system;
  `.openspec-kit/standards/documentation.md:103-111`,
  `.openspec-kit/standards/documentation.md:147-187`
- **Evidence:** The standard defines progressive discovery and disclosure but
  does not state their operational goals: helping people find what they need
  efficiently and helping agents avoid loading irrelevant material into their
  context windows. It gives one general audience/responsibility split rule,
  but its only explicit cohesion-review prompts are restricted to kit-owned
  surfaces. “Make related documents work together” lists a useful
  documentation neighborhood without saying that planning, standalone
  assessment, execution, and review apply that method.
- **Consequence:** Projects receive less guidance than the kit for deciding
  when a document should split and link, and readers cannot easily tell when
  the related-document section is operationally relevant.
- **Classification:** Plan and implementation documentation defect
- **Required disposition:** State the human-navigation and agent-context
  purposes of progressive disclosure. Add general qualitative split-and-link
  guidance for every project: split when distinct audiences, tasks,
  responsibilities, independently useful detail, or poor cohesion make one
  document hard to use; treat size as a review prompt rather than a quota.
  Keep numeric kit thresholds only as kit-specific examples if they remain
  useful. Introduce the related-document section as the shared assessment
  method used by planning, standalone documentation management, delivery, and
  review.

## ADM-R11 — The refined cold-reader surfaces retain small but consequential seams

- **Severity:** High
- **Affected paths:** `.agents/skills/manage-documentation/SKILL.md:12-14`,
  `.openspec-kit/docs/documentation-management.md:12-16`,
  `AGENTS.md:16-18`, and `docs/documentation-map.md:43-45`
- **Evidence:** The blind A/B evaluation found the refined versions materially
  better, but the skill introduction still says every request presents changes
  for approval even though assess-only work does not. The owner guide provides
  a direct edit invocation but not an equivalent assessment-only invocation.
  “Governed wrapper,” “lifecycle wrapper,” and “lifecycle records” remain
  unexplained at cold entry points. The local map correctly removed the
  lifecycle table, but its remaining wrapper sentence is less immediately
  understandable than direct language about requirements, change records, and
  roadmaps.
- **Consequence:** A skim reader can still misunderstand whether an assessment
  needs approval and may need internal vocabulary translated before choosing
  the next action.
- **Classification:** Implementation writing defect
- **Required disposition:** Qualify the skill introduction with “for an edit
  request,” add one direct assessment-only invocation to the guide, and replace
  the remaining entry-point shorthand with ordinary descriptions or a useful
  link. Preserve the cleaner index/map division rather than restoring the
  duplicated lifecycle table.

## Smallest correction route after `c5a2578`

Use one combined `change-update` and remediation pass within
`add-documentation-management`. Reconcile the standalone assessment contract,
subagent invocation policy, progressive-disclosure and cohesion guidance, and
the four residual cold-reader seams. Do not add a separate documentation
writer/reviewer skill. After remediation, repeat strict validation and a fresh
independent review. The existing HA-1 through HA-4 remain pending.

## Fresh independent review of `121ebaa`

- **Reviewed checkpoint:** `121ebaa0600bcfd17b701c1b803fe07c0664d2b6`
- **Result:** Failed. The prior findings are resolved in the current delivered
  surfaces, but two blocking correctness and evidence gaps remain.
- **Verification:** All 53 delivery tasks are marked complete, strict change
  and repository validation pass, all 113 checked relative link targets and
  20 checked local heading anchors resolve, the managed `AGENTS.md` block
  matches its template, and the seven delivered skills have valid
  frontmatter.

The current implementation resolves `ADM-R1` through `ADM-R11`. The normal
task loop owns documentation delivery, shared rules have one owner, project
documentation is the default, the standalone action starts read-only, review
performs no cold-reader delegation, and the final entry points use direct
language. Those resolutions do not close the two findings below.

## ADM-R12 — Recommendation batches omit their required validation

- **Severity:** Blocking
- **Affected requirement and paths:** Focused standalone documentation action;
  `.agents/skills/manage-documentation/SKILL.md:70-78` and
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:180-186`
- **Evidence:** The specification requires each independently selectable
  recommendation batch to identify its exact scope, validation, dependencies,
  safe sequence, and one implementation pathway. The skill requires focused
  validation for the report as a whole and a proof check for each deficiency,
  but its per-batch fields list only scope, dependencies, safe sequence, and
  pathway. It does not require the agent to assign the applicable validation
  to each batch.
- **Consequence:** When an owner selects only one of several independent
  batches, the selected proposal can lack an explicit validation obligation.
  The agent must infer which report-level or deficiency-level checks belong to
  that batch, so the implemented approval surface does not satisfy the
  requirement it governs.
- **Classification:** Implementation defect against an adequate plan.
- **Required disposition:** Update `manage-documentation` so every batch
  records its focused validation together with its scope, dependencies, safe
  sequence, and pathway. Preserve the existing deficiency-level proof and the
  single recommendation/approval surface. No planning revision is required.

## ADM-R13 — AE-4 does not prove cold-read coverage for every substantive surface

- **Severity:** Blocking
- **Affected requirements and paths:** Effective documentation system,
  Documentation plan delivery, AE-4, and task 11.5;
  `openspec/changes/add-documentation-management/proposal.md:196-212`,
  `openspec/changes/add-documentation-management/tasks.md:82-85`,
  `openspec/changes/add-documentation-management/evidence.md:613-664`,
  `openspec/changes/add-documentation-management/evidence.md:790-813`, and
  `openspec/changes/add-documentation-management/evidence.md:892-922`
- **Evidence:** AE-4 requires one cold read for every substantively new or
  rewritten documentation surface. The durable records name three real
  passage groups, then later packets covering the standard, the standalone
  skill, initiation, execution, review, the owner guide, and the kit README
  introduction. They do not identify a cold-read passage and result for every
  other substantive delivered surface. At minimum, the records do not
  demonstrate coverage for the new or materially changed `change-update` and
  `change-complete` instructions, the default documentation map, or the new
  source-repository documentation index. Execution nevertheless records AE-4
  as passed and task 11.5 as complete.
- **Consequence:** The evidence cannot establish the proposal's universal
  reader-check claim, and review cannot truthfully preserve AE-4 as passed.
  Independent review of the current text does not replace the specifically
  planned implementation-time cold reads.
- **Classification:** Execution and evidence defect against an adequate plan.
- **Required disposition:** Reconstruct the complete set of substantively new
  or rewritten surfaces, preserve valid existing cold reads, obtain and record
  only the missing passage-specific cold reads under the canonical procedure,
  apply any in-scope correction through execution, and then rerun affected
  validation. Correct AE-4 and task status from actual evidence rather than
  inferring coverage. No new acceptance claim or planning revision is
  required unless the evidence reveals a material change to an existing
  claim.

## Smallest correction route after `121ebaa`

Use one bounded `change-execute add-documentation-management` correction pass
under the existing approved result. Add per-batch validation to the standalone
skill, close the missing cold-read evidence honestly, repeat the affected
checks, checkpoint only the exact implementation, task, and evidence paths,
and return for fresh independent review. The current plan is adequate, so a
ceremonial `change-update` is not required. HA-1 through HA-5 remain pending.

## Fresh independent review of `cc2da72b84df3707a9427a21de44671128b96dc2`

- **Result:** Failed. The final remediation resolves `ADM-R12` and `ADM-R13`,
  but two new blocking correctness gaps remain.
- **Verification:** All 57 delivery tasks are marked complete, strict change
  and repository validation pass, all 121 checked local links and 28 checked
  heading anchors resolve, the managed `AGENTS.md` block matches its template,
  and the seven delivered skills have valid frontmatter.

## ADM-R14 — The old accepted documentation-routing requirement is not migrated

- **Severity:** Blocking
- **Affected requirements and paths:** Canonical ownership and placement;
  `openspec/specs/governed-work/spec.md:80-132`,
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:33-112`,
  and `openspec/changes/add-documentation-management/proposal.md:122-155`
- **Evidence:** The accepted `governed-work` capability still owns
  `Documentation ownership routing`. It permits a local documentation map when
  documentation complexity, synchronization, validation, or significant gaps
  exceed the default and permits the map to record those concerns. The new
  `documentation-management` requirement instead makes itself the canonical
  owner, allows a local map only for different roots, uncovered entry points,
  publication rules, or a small useful link set, and requires that map to
  contain only those differences and links. The proposal lists six modified
  capabilities and contains no `governed-work` delta or migration task.
- **Consequence:** Specification synchronization would leave two accepted
  requirements governing the same decision with different permission and
  content boundaries. An agent could follow the older accepted scenario and
  create a validation- or gap-oriented map that the new requirement forbids.
  The accepted specifications would also contradict the change's
  one-canonical-owner design.
- **Classification:** Plan and specification-migration defect
- **Required disposition:** Add `governed-work` to the affected capabilities
  and migrate or remove its `Documentation ownership routing` requirement and
  scenarios after mapping each retained behavior to
  `documentation-management`. Reconcile the proposal, design, task ledger,
  evidence, and strict validation. Do not leave two accepted owners or discard
  an old scenario without explicit migration proof.

## ADM-R15 — Completion turns every reviewed documentation item into an acceptance obligation

- **Severity:** Blocking
- **Affected requirements and paths:** Documentation completion guard and
  proportionate acceptance;
  `openspec/changes/add-documentation-management/specs/change-completion/spec.md:3-8`,
  `.agents/skills/change-complete/SKILL.md:42-50`,
  `openspec/changes/add-documentation-management/design.md:253-262`, and
  `.openspec-kit/standards/testing-and-evidence.md:65-78`
- **Evidence:** The design requires explicit acceptance for documentation
  claims “where planned,” and the evidence standard sizes human acceptance to
  owner-visible claims and risks that automation and review cannot establish.
  The delivered completion skill instead defines a planned documentation
  observation as “each documentation item the plan requires review to assess”
  and requires a terminal acceptance result for every such item. Review audits
  every documentation-plan entry, including entries proved statically or by
  independent inspection.
- **Consequence:** A future change with several internal or mechanically
  verifiable documentation entries would need separate human acceptance for
  every entry even when its approved Evidence and Acceptance Plan requires
  only one satisfaction decision. This contradicts the approved proportional
  acceptance model and can block completion on obligations the plan never
  created.
- **Classification:** Plan, specification, and implementation defect
- **Required disposition:** Define the guard in terms of the proposal's
  planned documentation-related human-acceptance obligations, not every
  documentation item review assesses. Reconcile the completion delta, skill,
  design wording, tasks, and evidence while preserving the existing rule that
  every planned acceptance ID receives an honest post-review terminal result.

## Smallest correction route after `cc2da72`

Both findings preserve the approved documentation-management outcome and
concern its planning records, directly related accepted requirement, delta
specifications, lifecycle skill, and evidence. Use one combined
plan-and-remediation execution under the existing correction authority, then
return for fresh independent review. No new outcome or roadmap decision is
required.

## Fresh independent review of `d3eec5b9fa984ef45b59a0f1a5eb5808810e8d22`

- **Result:** Failed. The latest migration and generated-workflow orientation
  corrections resolve `ADM-R14` and `ADM-R15`, but the owner's real-use
  `manage-documentation` session exposes four new blocking defects and one
  high-severity roadmap defect.
- **Verification:** All 64 delivery tasks are marked complete, all 12
  requirements and 59 scenarios have corresponding delivered surfaces, strict
  selected-change and repository validation pass, the latest execution
  checkpoint is clean, and the only review-start dirt is the unrelated
  untracked `openspec/changes/preserve-change-archive-links/` directory.
- **Real-use evidence:** Codex task
  `019fa894-d856-7640-90a5-3dcf1ec81e45` exercised
  `manage-documentation` as a whole-repository sweep, then asked it to explain
  its scope and writing-style coverage. The task record is treated as
  observable workflow evidence, not as planning authority.

## ADM-R16 — Whole-repository scope is declared too late and has no source-repository default

- **Severity:** Blocking
- **Affected requirement and paths:** Load only the documentation needed for
  the task and Focused standalone documentation action;
  `.agents/skills/manage-documentation/SKILL.md:24-49`,
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:125-133`,
  and
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:261-264`
- **Evidence:** The skill requires a whole-repository assessment to declare
  coverage, exclusions, depth, and limitations, but it does not say when that
  declaration must be made or how this source repository's dual project-and-kit
  role changes the default set. In the tested task, the agent first described
  installed-kit and lifecycle records as excluded from proposed edits, then
  later said the distributable roots were kit-source documentation, and only
  the final report supplied the effective assessment boundary. The coverage
  accounting was also internally inconsistent: it reported 123 tracked
  Markdown files as 36 current entry-point, kit, skill, and roadmap files plus
  78 OpenSpec records and 12 generated workflow files. Those categories total
  126; the checkpoint actually contained 33 files outside `openspec/` and
  `.codex/`, 78 under `openspec/`, and 12 under `.codex/`.
- **Consequence:** The owner cannot know before a long sweep whether reusable
  Governance Kit source documentation is included, and the final coverage
  claim cannot be reconciled from its own categories.
- **Classification:** Plan, specification, and implementation usability
  defect.
- **Required disposition:** For a named whole-repository assessment, require
  the agent to declare the complete assessment set before the content pass and
  reconcile its categories and counts. When root project guidance and the
  local map identify this exact Governance Kit source repository, include both
  project-maintenance documentation and reusable kit source documentation by
  default and say so explicitly. Do not generalize that exception to an
  ordinary project that merely has an installed kit.

## ADM-R17 — Governed OpenSpec and roadmap records are treated as documentation sweep targets

- **Severity:** Blocking
- **Affected requirement and paths:** Canonical ownership and placement, Load
  only the documentation needed for the task, and Focused standalone
  documentation action;
  `.agents/skills/manage-documentation/SKILL.md:44-47`,
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:33-112`,
  and
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:228-243`
- **Evidence:** The skill keeps accepted specifications, changes, evidence,
  and roadmaps outside the edit scope but permits read-only inspection for
  accuracy. It does not explicitly keep them outside the documentation
  assessment and structural sweep. The tested task therefore reported a
  three-lens review of accepted specifications and active changes and ran its
  link pass across 78 OpenSpec records. That out-of-scope pass produced the
  archived-roadmap-link recommendation and a new change proposal even though
  the owner had asked for a documentation sweep, not review of lifecycle
  artifacts.
- **Consequence:** A whole-repository documentation request expands into
  historical and active lifecycle review, spends most of its coverage on
  governed records, and produces recommendations the owner did not ask the
  documentation skill to investigate.
- **Classification:** Plan, specification, and implementation boundary
  defect.
- **Required disposition:** Exclude OpenSpec artifacts and roadmap records
  from the documentation assessment, editorial review, and structural sweep
  by default. The governing agent may consult the minimum current requirement,
  plan, evidence, or strategy record needed as an accuracy source, but must
  label it as source material rather than an assessed document. Include a
  governed artifact as an assessment target only when the owner explicitly
  names it, and continue to route any correction through its owning workflow.

## ADM-R18 — The writing-quality lens can be claimed without passage-specific evidence

- **Severity:** Blocking
- **Affected requirement and paths:** Focused standalone documentation action
  and Effective documentation system;
  `.agents/skills/manage-documentation/SKILL.md:53-81`,
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md:162-193`,
  and
  `.openspec-kit/standards/documentation.md:137-184`
- **Evidence:** The skill requires all three assessment lenses and a complete
  record for each deficiency, but it requires no record showing how the
  writing-quality lens was applied when the agent reports no deficiency. The
  tested task claimed a deep style review of the standard, maps, guide, skills,
  and entry points, yet its report contained no passage-specific editorial
  observations and no new style recommendation. Its later clarification
  repeated that the style lens had been applied but offered only a list of
  named qualities. The task's concrete recommendations came from broken links,
  missing orientation, stale lifecycle text, and archive behavior.
- **Consequence:** Neither the owner nor independent review can distinguish a
  genuine editorial pass from a skipped or superficial lens. Material clarity,
  jargon, audience-fit, or organization problems can receive an unsupported
  pass.
- **Classification:** Plan, specification, implementation, and evidence
  defect.
- **Required disposition:** Make a substantial or whole-repository assessment
  record its writing judgment on actual passages. For every primary surface
  claimed as deeply reviewed, record either an actionable finding or a concise
  rubric-based pass observation naming the intended reader, purpose,
  actor/action/next step, terminology, and relevant document relationship.
  The recommendation report may remain deficiency-focused, but its coverage
  record must make a no-finding result auditable.

## ADM-R19 — Standalone assessment omits the fresh-reader evidence the owner requires

- **Severity:** Blocking
- **Affected requirements and paths:** Standalone documentation action,
  Effective documentation system, and Independent documentation audit;
  `openspec/changes/add-documentation-management/proposal.md`,
  `openspec/changes/add-documentation-management/design.md`,
  `openspec/changes/add-documentation-management/specs/documentation-management/spec.md`,
  `openspec/changes/add-documentation-management/specs/change-review/spec.md`,
  `.agents/skills/manage-documentation/SKILL.md`, and
  `.agents/skills/change-review/SKILL.md`
- **Evidence:** The current approved design requires review to apply the
  editorial rubric itself without another delegated read because
  `change-execute` already obtains a cold read for substantive delivered
  writing. The tested session instead invoked `manage-documentation`, whose
  assessment happened outside that lifecycle and claimed a style pass without
  a context-isolated reader or passage-specific recommendations. The owner's
  use of “review” referred to assessment within that standalone skill, not the
  governed `change-review` phase.
- **Consequence:** The standalone assessment lacks the fresh-reader signal
  that should inform its recommendations, while the first remediation placed a
  redundant reader in lifecycle review after execution had already supplied
  that evidence.
- **Classification:** Owner-approved outcome-preserving planning decision with
  corresponding specification and implementation changes.
- **Required disposition:** During a substantial standalone assessment,
  including a whole-repository sweep, run one context-isolated read-only
  fresh-reader subagent after the governing agent's passage assessment and
  before the recommendation report. Give it only the intended audience and
  task, actual passages and directly necessary links, scope constraints, and
  editorial rubric. The governing agent evaluates its comments and
  incorporates useful recommendations into the deficiency-specific
  recommendation list. Preserve execution's post-writing cold read. Review
  verifies the passages and execution evidence independently without
  delegating another reader.

## ADM-R20 — The roadmap still directs agents to an already completed plan update

- **Severity:** High
- **Affected path:** `roadmaps/openspec-governance-kit-v1-roadmap.md:200-205`
  and `roadmaps/openspec-governance-kit-v1-roadmap.md:420-426`
- **Evidence:** The roadmap says the documentation plan must be aligned with
  the cancelled fast-workflow change before fresh review and names
  `change-update add-documentation-management` as the next governed action.
  That alignment was checkpointed before the current execution and the owner
  has now invoked fresh review. Earlier review evidence already identified
  the pointer as stale, but it remains unchanged.
- **Consequence:** The canonical strategy record misstates current readiness
  and can send a maintainer back to a completed planning action instead of the
  actual review correction or acceptance path.
- **Classification:** Roadmap-maintenance defect outside this review's write
  authority.
- **Required disposition:** Route the status and next-action correction to
  `roadmap-develop`. Preserve the current item outcome and history; update only
  the stale readiness statement and pointer after the review disposition is
  known.

## Smallest correction route after `d3eec5b`

Use one combined `change-update` and plan-and-remediate pass for `ADM-R16`
through `ADM-R19`. Reconcile the whole-repository source default, governed
artifact exclusion, passage-specific writing evidence, and standalone
assessment reader across the proposal, design, documentation-management and review
specifications, task ledger, `manage-documentation`, `change-review`, the
documentation standard where needed, guide, and evidence. Then return for
fresh independent review.

Keep `ADM-R20` separate under `roadmap-develop`; it changes the canonical
strategy record rather than this change's implementation. The current result
is not ready for HA-1 through HA-5 or completion.

## Current disposition after review of `686b16c396aa5f8286ad655d60919493578d7850`

- `ADM-R1` through `ADM-R19` are resolved in the current delivered
  implementation. Fresh independent review confirmed the final corrections
  for whole-repository scope, governed-record exclusion, passage-specific
  evidence, standalone reader routing, entry-point orientation, reader
  authority, acceptance vocabulary, and roadmap-template status.
- `ADM-R20` remains open and high severity. It is a roadmap-maintenance defect
  outside this change review's write authority, not a defect in the delivered
  implementation. It does not block this review pass or the owner's human
  acceptance decisions, but `roadmap-develop` must correct the stale live
  roadmap status and next-action pointer before completion relies on that
  strategy state.
- No new actionable finding was recorded by this review.
