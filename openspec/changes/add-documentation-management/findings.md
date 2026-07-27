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
