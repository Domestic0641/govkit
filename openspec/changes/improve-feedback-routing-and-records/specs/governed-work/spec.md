## ADDED Requirements

### Requirement: Owner controls post-execution feedback handling
After execution has completed and checkpointed a change, material owner
feedback SHALL NOT automatically select assessment or implementation. The
agent SHALL present one concise choice:

1. assess the feedback first through `change-review`, using the approved plan,
   implementation, standards, tests, and evidence without editing planning or
   implementation; or
2. implement the feedback now, allowing the agent to classify direct
   remediation, required `change-update`, another owner decision, roadmap work,
   or a separate change.

The implement-now choice SHALL authorize the agent to select the technically
correct correction route without another workflow-choice question. It SHALL
NOT authorize an unclear intended result, new material consequence, expanded
scope, important risk, destructive effect, external effect, or another action
outside the feedback and existing approval boundary.

Ordinary completed execution with no new owner feedback SHALL continue to
fresh independent review under the existing lifecycle contract.

#### Scenario: Owner chooses assessment first
- **WHEN** completed execution receives material owner feedback and the owner
  chooses assessment first
- **THEN** the agent invokes `change-review`, traces every supplied feedback
  item to evidence and a disposition, makes no planning or implementation
  edits, and returns recommendations

#### Scenario: Owner chooses implementation now
- **WHEN** completed execution receives material owner feedback and the owner
  chooses implementation now
- **THEN** the agent classifies and performs the smallest authorized direct
  remediation or planning-and-remediation route without asking the owner to
  choose internal wrapper mechanics

#### Scenario: Feedback requires another material decision
- **WHEN** implementation of owner feedback would require an unclear result,
  expanded scope, important new effect, or materially different risk
- **THEN** the agent leaves that consequence unapplied and requests the exact
  missing decision even though implement-now was selected

#### Scenario: Completed execution receives no feedback
- **WHEN** execution completes and no material owner feedback changes the
  delivered result
- **THEN** the normal next action remains fresh `change-review`

### Requirement: Full labels and list-first durable records
Current canonical governance guidance SHALL use full stable numbered labels
instead of coded evidence, acceptance, feedback, or finding identifiers. The
supported labels SHALL be `Automated Evidence <number>`, `Human Acceptance
<number>`, `Feedback Item <number>`, and `Review Finding <number>`. The full
label SHALL remain unchanged from its first durable record through tasks,
evidence, review, acceptance, completion, and archive.

The documentation standard SHALL require headings and lists by default. A
Markdown table SHALL be used only when readers need to compare the same small
set of short values across several items and the grid materially improves that
comparison. Instructions, findings, evidence, decisions, long explanations,
and independently revised content SHALL NOT use Markdown tables.

Archived changes and their historical labels SHALL remain unchanged.

#### Scenario: New change plans evidence
- **WHEN** initiation creates an Evidence and Acceptance Plan
- **THEN** it uses full labels such as `Automated Evidence 1` and `Human
  Acceptance 1` in readable headings and preserves them through later phases

#### Scenario: Feedback or review creates a durable item
- **WHEN** material feedback or an actionable review finding needs a durable
  record
- **THEN** it receives the next stable full `Feedback Item` or `Review Finding`
  label without a coded companion or later renumbering

#### Scenario: Author chooses a document structure
- **WHEN** durable content contains instructions, findings, evidence,
  decisions, long explanations, or independently revised entries
- **THEN** the author uses headings and lists instead of a Markdown table

#### Scenario: Concise comparison benefits from a grid
- **WHEN** readers must compare the same short attributes across several items
  and a grid is materially clearer
- **THEN** the document may retain a concise Markdown table and records that
  rationale when the choice is not obvious

#### Scenario: Historical evidence uses coded labels
- **WHEN** an archived change contains an earlier coded evidence, acceptance,
  feedback, or finding label
- **THEN** the workflow preserves that historical record and applies the new
  convention only to current canonical and future material

## MODIFIED Requirements

### Requirement: Ordinary scoped Git checkpoints
The shared operational standard SHALL define one inspectable explicit-path
checkpoint procedure for all governed skills and SHALL NOT depend on a
controller, lifecycle mutex, hidden phase state, phase-session file, generated
inventory, or default kit-managed worktree.

At action start, the skill SHALL resolve the Git root; report the branch and
starting commit; distinguish staged, unstaged, deleted, and untracked paths;
name exact action-owned write paths; and stop when conflicts, ambiguous
ownership, or inseparable overlapping edits prevent a safe checkpoint.

At action finish, the skill SHALL list and review every action-owned changed
path and relevant diff; run focused validation and `git diff --check`; and, at
each safe state-changing handoff, stage only exact action-owned paths, inspect
staged names and the staged diff, confirm unrelated pre-existing work remains
unstaged, create one local checkpoint commit using the applicable concise
lifecycle prefix and a summary that names the target or result, and report the
resulting SHA, evidence, limitations, and all remaining dirty paths.

Change-lifecycle checkpoints SHALL use `initiate:` for `change-initiate`,
`update:` for `change-update`, `execute:` for `change-execute`, `review:` for
`change-review`, and `complete:` for `change-complete`. The mapping SHALL
apply only to new commits. `roadmap-develop` SHALL use `roadmap:` followed by
an objective- or result-bearing summary. The mapping SHALL NOT rename wrapper
skills, commands, canonical phases, or existing Git history. Skill
invocation SHALL provide narrow local commit permission but SHALL NOT
authorize push, publication, deployment, destructive recovery, history
rewriting, or inclusion of unrelated dirt.

#### Scenario: Scoped checkpoint is prepared
- **WHEN** an authorized action reaches a checkpoint
- **THEN** the agent performs the complete explicit-path procedure and reports
  its evidence and limitations

#### Scenario: Change lifecycle checkpoint is committed
- **WHEN** initiation, Update, execution, review, or completion creates a new
  local checkpoint
- **THEN** its commit begins with `initiate:`, `update:`, `execute:`, `review:`,
  or `complete:` respectively and the remaining summary identifies the target
  or result

#### Scenario: Roadmap checkpoint is committed
- **WHEN** roadmap development creates a new local checkpoint
- **THEN** its commit begins with `roadmap:` and the remaining summary
  identifies the objective or result

#### Scenario: Unrelated dirty work exists
- **WHEN** starting inspection finds unrelated staged, unstaged, deleted, or
  untracked work that does not overlap authorized paths
- **THEN** the skill reports and preserves it while continuing only on
  separable action-owned paths

#### Scenario: Edits cannot be separated safely
- **WHEN** pre-existing and action-owned edits overlap in one file and cannot
  be separated safely
- **THEN** the agent stops for an owner decision

#### Scenario: Safe state-changing handoff
- **WHEN** a governed skill has coherent action-owned changes and its required
  validation passes
- **THEN** it stages only those paths, reviews the staged names and diff,
  confirms unrelated work remains unstaged, commits locally with its
  applicable prefix, and reports the resulting SHA and remaining dirt

#### Scenario: Pending plan is returned for feedback
- **WHEN** a planning skill returns a coherent validated pending plan for owner
  feedback
- **THEN** it commits that exact pending version using `initiate:` or `update:`
  so a fresh session can reconstruct it

#### Scenario: Existing history uses the former prefix
- **WHEN** earlier commits begin with a full wrapper name such as
  `change-review:`
- **THEN** the workflow preserves those commits and applies the concise prefix
  only to new checkpoints

#### Scenario: Checkpoint is unsafe
- **WHEN** validation fails, partial state is unsafe, or action-owned edits
  cannot be separated from unrelated work
- **THEN** the skill does not automatically commit and stops with the exact
  blocker or recovery permission required

### Requirement: Proportionate change-local records
Governed actions SHALL keep authoritative proposal, specification, design, and
task state in the OpenSpec artifacts defined by the active schema. When
substantial research, material owner feedback, agent-produced findings,
approvals, or evidence would obscure those artifacts, an action MAY create
plainly named, linked records such as `research.md`, `findings.md`,
`evidence.md`, or a small `evidence/` directory under the change root.

`research.md` SHALL preserve significant sources, findings, applicability,
limitations, alternatives, and planning implications. `findings.md` SHALL be
the optional durable home for material feedback supplied by the owner or
produced by the agent when the item needs assessment, disposition, correction
routing, or resolution history. Each material item SHALL use one readable
section that records its full stable numbered label, title, source and
checkpoint, feedback or finding, evidence and assessment, disposition and
route, status, and resolution evidence or remaining condition.

`findings.md` SHALL distinguish owner feedback and other feedback inputs as
`Feedback Item <number>` from additional defects independently produced by
review as `Review Finding <number>`. It SHALL NOT use a Markdown table,
transcribe the conversation, copy delivery tasks or evidence, or become a
parallel task system. `tasks.md` SHALL continue to own authorized delivery
work, and `evidence.md` SHALL continue to own actual commands, observations,
results, review, acceptance, and lifecycle outcomes.

Change-local records SHALL be created only when warranted, SHALL remain
visible and linked from an authoritative artifact or handoff, and SHALL NOT
become schema artifacts, mandatory placeholders, transcript archives, hidden
lifecycle state, or a parallel task system. Later actions SHALL inspect
relevant visible records in addition to schema-reported artifacts.

#### Scenario: Detailed research would overload the design
- **WHEN** substantial research findings and background materially inform a
  change but would obscure its concise proposal or design
- **THEN** the action may preserve them in a linked change-local `research.md`
  and records their implications in the authoritative plan

#### Scenario: Material owner feedback needs durable disposition
- **WHEN** an owner supplies multiple material feedback items after execution
  and their assessments or corrections must remain traceable
- **THEN** `findings.md` gives each one a full stable `Feedback Item` label and
  records its evidence, disposition, route, status, and resolution without
  copying tasks or evidence

#### Scenario: Review discovers another actionable defect
- **WHEN** independent review discovers a material defect that was not one of
  the supplied feedback items
- **THEN** `findings.md` records it under the next full stable `Review Finding`
  label and links its correction and later resolution evidence

#### Scenario: Concise context fits an existing artifact
- **WHEN** research, feedback, a finding, approval, or evidence can remain
  clear and maintainable in an existing artifact
- **THEN** the action records it there and creates no ceremonial support file

#### Scenario: Passing review has no material item
- **WHEN** review passes with no material supplied feedback requiring durable
  disposition and no actionable finding
- **THEN** the action records the passing result in `evidence.md` and does not
  create an empty `findings.md`

### Requirement: Delivery tasks and review or acceptance results
`tasks.md` SHALL track only implementation, required documentation, cleanup,
validation, evidence collection, and concise evidence status or links. It
SHALL NOT encode independent review, finding decisions, human acceptance,
completion, archive, or roadmap successor transitions as incomplete delivery
tasks.

Once execution begins, every change SHALL maintain one change-local
`evidence.md`. Every proposal SHALL define what must be proved in an
`Evidence and Acceptance Plan`, using full stable numbered labels for each
`Automated Evidence` and `Human Acceptance` obligation. The kit SHALL supply
that structure as a distributed proposal template fragment without requiring
an upstream schema fork. `evidence.md` SHALL preserve those full labels and
record actual automated checks, real-use observations, independent review,
human acceptance, completion, archive, roadmap-transition results, relevant
paths or commits, and limitations. It SHALL remain with the change after
archive.

Material feedback and findings MAY use a linked `findings.md` under the
proportionate record requirement. A separate `acceptance.md` SHALL NOT be
created because acceptance judges the same evidence and belongs in its durable
history. Every applicable review or acceptance obligation SHALL end with one
honest recorded result: `passed`, `delegated`, `not applicable`, or `waived`.
Completion SHALL reconcile every planned full label and SHALL reject a missing
result, an unexplained `not applicable`, or a `waived` result without the exact
owner waiver and known limitation.

#### Scenario: Implementation is complete before review
- **WHEN** every implementation, documentation, cleanup, validation, and
  evidence task has supporting evidence but review has not begun
- **THEN** `tasks.md` is complete and the handoff reports review as the next
  action rather than leaving unrelated unchecked tasks

#### Scenario: Owner waives an obligation
- **WHEN** an exact owner waiver skips a review or acceptance obligation
- **THEN** the workflow record marks it `waived` with the known limitation and
  does not add a fake completed task

#### Scenario: Execution begins
- **WHEN** an approved change enters execution
- **THEN** execution creates or continues `evidence.md` and records results
  there rather than adding lifecycle checkboxes to `tasks.md`

#### Scenario: Acceptance is recorded
- **WHEN** review identifies a human observation and the owner supplies its
  result
- **THEN** the full `Human Acceptance` label, claim, observation, result,
  actor or accepted source, and limitation are recorded in `evidence.md`
  without creating `acceptance.md`

#### Scenario: Completion checks the planned list
- **WHEN** completion compares the proposal with `evidence.md`
- **THEN** every planned full `Automated Evidence` and `Human Acceptance`
  label must have an actual terminal result or completion stops and names the
  missing or incomplete entry
