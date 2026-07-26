# Planning-action research

## Upstream OpenSpec check — 2026-07-25

The locally installed CLI reports version `1.6.0` (`openspec.cmd --version`).
The current upstream primary documentation was checked because workflow
behavior can change:

- [Commands](https://github.com/Fission-AI/OpenSpec/blob/main/docs/commands.md)
  presents `/opsx:propose` as the core-profile default that creates a change
  and its apply-required planning artifacts in one action.
- The same reference describes `/opsx:explore` as a read-only thinking and
  investigation workflow with no artifact creation; it can lead to Propose or
  the expanded workflow once the uncertainty is resolved.
- `/opsx:new` scaffolds a change, `/opsx:continue` creates the next ready
  artifact from the dependency graph, and `/opsx:ff` creates all remaining
  planning artifacts in dependency order.
- [Workflows](https://github.com/Fission-AI/OpenSpec/blob/main/docs/workflows.md)
  describes Update as appropriate for learning-driven refinements of an
  existing change and recommends a fresh change when the intent has
  fundamentally changed or the scope is distinct.

The current documentation also says that New, Continue, and Fast-forward are
expanded-profile workflows. The wrappers therefore describe the intended
upstream operation and require the agent to use resolved CLI instructions;
they do not assume an expanded command is configured. This confirms the
approved design: use Explore only for material uncertainty, Propose by default
for a clear new change, New plus Continue only when an artifact-level decision
changes downstream planning, Fast-forward for a clear partial plan, and Update
only for an approved outcome-preserving correction. No material conflict with
the approved design was found.

## Codex instruction placement and Update mechanics — 2026-07-25

The current Codex manual was fetched through the official manual helper. Its
[AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
states that Codex reads applicable `AGENTS.md` files before work and combines
global, repository, and nested guidance in precedence order. It identifies
repository `AGENTS.md` as the durable team surface and global
`~/.codex/AGENTS.md` as the personal cross-repository surface. Its skill
guidance describes skills as discoverable reusable workflows. Therefore the
managed root block must state the every-response footer rule directly,
governance owns its complete semantics, and phase skills own their transition
values rather than the always-on trigger.

The installed upstream `openspec-update-change` workflow uses
`openspec status --change <name> --json` to enumerate existing concrete
artifact paths. When a substantial rewrite needs artifact rules or a template,
it calls `openspec instructions <artifact-id> --change <name> --json`. An
attempt to query `openspec instructions update` confirmed that `update` is not
a schema artifact. The wrapper should name the artifact-specific mechanism to
avoid that ambiguity.

## Repository and roadmap check

The canonical V1 roadmap and its linked brief identify this change as the
first Ready item. The archived `establish-governance-core` change supplies the
governance contract, shared standards, distribution boundary, roadmap model,
and `roadmap-develop` skill that this change extends. Current accepted specs
and the archived planning artifacts reinforce the same boundaries.

The next item, `add-change-delivery-actions`, remains Proposed and depends on
this change. It owns execution, review, completion, and delivery evidence; no
such behavior is introduced here. No competing active change was found.

## Starting checkpoint

- Git root: `C:/Dev/openspec-governance-kit`
- Branch and commit: `main` at `52de054729d690fe2dca7e84c2e3c9af4659bb86`
- Staged paths: none.
- Unstaged pre-existing paths: `AGENTS.md`, `BOOTSTRAP.md` (deleted),
  `README.md`, `roadmaps/openspec-governance-kit-v1-brief.md`, and
  `roadmaps/references/README.md`.
- Untracked pre-existing path: the active
  `openspec/changes/add-change-planning-actions/` directory.

The action-owned implementation paths are `.agents/skills/change-initiate/`,
`.agents/skills/change-update/`, `.openspec-kit/distribution.txt`,
`.openspec-kit/GOVERNANCE.md`, `.openspec-kit/README.md`,
`.openspec-kit/standards/change-boundaries.md`,
`.openspec-kit/docs/roadmaps.md`, `.openspec-kit/templates/agents-block.md`,
the marked kit block in `AGENTS.md`,
`roadmaps/openspec-governance-kit-v1-brief.md`, and this active change's
support records and task ledger. The existing edits to the marked block's
surroundings and the brief's bootstrap reference are separable and will be
preserved.

## Session-phase and initiation-finality decision — 2026-07-25

Owner review resolved an ambiguity in the first approved reconciliation:
workflow phase is selected before operating mode. A governed phase exists in a
session only when the current request explicitly invokes that workflow, or
directly continues the same unfinished phase by supplying its identified
approval, decision, or blocker resolution. After phase selection, its target
determines roadmap-driven or change-driven mode. Without a governed phase, the
response is prompt-driven.

Durable repository facts remain essential inputs after phase selection, but
they are not session control signals. An Active roadmap item, OpenSpec status,
change directory, or approval record cannot enter or resume a workflow merely
because it exists. This distinction prevents an unrelated request from
silently re-entering work associated with a repository artifact.

The same review found that the delivered `change-initiate` skill does not yet
state a terminal re-entry guard. The approved design now distinguishes:

- unfinished initial planning and the exact approval requested by initiation,
  which may continue within that initiation;
- a completed, durably approved initiation, which cannot be re-entered;
- a later material approved-plan revision, which routes to `change-update`;
- implementation, which routes to Apply; and
- a read-only question with no invoked workflow, which remains prompt-driven.

No external research was needed for this correction because it resolves
owner-defined governance semantics rather than an unstable upstream behavior.
The existing OpenSpec status research remains applicable as artifact evidence
and does not imply phase activation.

## Canonical instruction-surface review — 2026-07-25

The owner requested a repository-wide review after the first Apply
reconciliation exposed repeated instructions. The review enumerated every file
under `.openspec-kit/` and `.agents/skills/`, inspected the accepted
`governed-work` specification and active delta specifications, and searched the
distributable and project guidance surfaces for repeated phase, declaration,
footer, update-boundary, checkpoint, and handoff language.

The accepted specification already requires one canonical rule with references
from consumers. The review found repeated operational detail in
`GOVERNANCE.md`, the managed block, both planning skills, `roadmap-develop`, the
kit README, roadmap guide, change-boundary standard, and the project roadmap
brief. The useful separation is:

- managed `AGENTS.md` block: always-loaded routing and footer triggers;
- `GOVERNANCE.md`: shared state, authority, modes, continuation, stops, safety,
  and footer semantics;
- `standards/operations-and-handoffs.md`: support records, explicit-path
  checkpoints, and detailed handoff procedure;
- shared standards: reusable classification or quality rules;
- skills: target qualification and step-by-step phase procedure;
- README and guides: human orientation;
- OpenSpec specifications: normative behavior; and
- project briefs: durable rationale and decisions.

Templates are appropriate for artifacts that are copied or instantiated. The
five-field state block is a behavioral contract, so a separate template would
add a synchronization boundary without improving discovery. Its exact schema
belongs in governance; the managed block triggers it, and skills provide only
phase-specific values.

## Combined correction authority and documentation routing — 2026-07-25

The owner-defined governance question did not require external research. It
concerns predictable authority composition inside this kit rather than
unstable upstream behavior.

Task `019f9b13-6648-7dd3-9a4e-72a8b4e7f288` supplies direct operational
evidence. An Apply phase was current. The agent proposed one consolidated set
that expressly covered planning reconciliation followed by implementation.
The owner replied `apply change`. The agent recorded that response as approval
of the complete set under the original Apply authority, executed a
planning-only embedded Update, validated it, returned to Apply, implemented
the listed surfaces, and validated them without a second approval. The useful
property was not implicit inheritance from Update; it was that the proposal,
approval evidence, and declared scope all described the complete sequence.

The resulting authority model has two explicit dispositions:

- plan-only approval reconciles and validates planning, then stops; and
- plan-and-execute approval reconciles and validates planning, then continues
  through the exact retained or newly authorized Apply/remediation scope
  without a redundant handoff.

Review can use the same composition by approving a bounded
plan-and-remediate sequence that returns for independent re-review. Review
itself remains non-mutating, and remediation is not its own review evidence.

The documentation consumer sweep for this correction is:

- `.openspec-kit/standards/documentation.md` owns reusable routing by subject,
  audience, and owner;
- `.openspec-kit/GOVERNANCE.md` owns authority composition, governed-state
  establishment, prompt-driven limits, wrapper routing, and continuation;
- `.openspec-kit/templates/agents-block.md` and the marked root `AGENTS.md`
  block are the intentional synchronized always-loaded trigger;
- `.agents/skills/change-update/SKILL.md` owns correction qualification,
  approval-disposition procedure, reconciliation, and its return boundary;
- `.openspec-kit/README.md` provides installed-user orientation only; and
- the delta specifications own the normative behavior while this change's
  design and findings preserve rationale and decisions.

Kit documentation and project documentation cannot be routed by filename
alone. In this self-hosting repository both coexist. The stable discriminator
is subject, audience, and owner: reusable installed-kit behavior belongs under
`.openspec-kit/`; repository- or consumer-specific operation belongs in the
project's normal documentation map; requirements, active plans and evidence,
and strategy remain in specifications, OpenSpec changes, and roadmaps.

## Dagster ETL documentation-rule audit — 2026-07-25

The owner identified the private `Domestic0641/dagster-etl` repository as a
useful project-documentation reference. The GitHub connector resolved and read
`legacy-etl/.agent/rules/documentation.md` from its `master` branch.

Useful elements not yet explicit in this kit were:

- a clear definition of project documentation and explicit exclusions;
- a decide/place/style/maintain sequence;
- named locations for human orientation, agent mandates, behavioral
  specifications, durable project knowledge, architecture decisions,
  troubleshooting, and active work;
- concrete examples for ambiguous categories;
- root indexes and link-integrity expectations; and
- a defined archive destination.

The current kit is stronger on subject/audience/owner classification,
canonical instruction ownership, dual-audience updates, risk-proportionate
evidence, and progressive disclosure. The approved reconciliation adopts the
reference repository's explicit map and examples without adopting its
project-specific `llm.md`, model adapters, hard universal line limits, or
blanket docstring/exception-list mandates.

The resulting default map is root `README.md` for human orientation and links,
`/docs` for durable project guides and knowledge, `openspec/specs/` for
normative current behavior, active and archive paths under
`openspec/changes/` for change records, and active and archive paths under
`roadmaps/` for strategy and linked support documents. A project may state an
explicit local exception; the kit still never owns those project files.

No broader external consensus research is needed. The decision is an
owner-selected kit convention informed by a real project example, and it does
not depend on unstable third-party behavior.

## Dagster ETL `update-project-docs` skill review — 2026-07-25

The owner identified the working
`.codex/skills/update-project-docs/SKILL.md` in
`Domestic0641/dagster-etl` as the preferred procedural reference. The GitHub
connector read the repository's `master` version with blob
`499f5993f76fb35eb5f1c8632ea498112a9f17c9`.

The reusable design is:

- one phase router for planning, execution, review, completion, and standalone
  sweeps;
- add, update, move, delete, split, and justified no-op documentation-plan
  actions;
- decide, place, style, and maintenance audit lenses;
- explicit deferral risks, stale-reference searches, and focused validation;
  and
- a reusable standard plus project-local documentation rules and commands.

The future `manage-documentation` skill should adapt this design after the
delivery actions exist. It must replace repository-state phase inference with
the governance contract's current-session authority, prevent independent
review from editing without approved remediation, avoid silently initiating a
missing review from completion, and protect installed kit files in consumers.
Dagster-specific mirror paths, ETL documents, and validation commands remain
project-local evidence rather than kit defaults.
