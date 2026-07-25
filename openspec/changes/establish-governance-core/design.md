## Context

The repository is in its one-change bootstrap phase. Upstream OpenSpec governs this planning and the later apply, verify, and archive actions. The two old repositories are read-only evidence: their useful concepts may inform requirements, but their two-repository split, package-manager/controller, manifest, inventory, lock, compatibility, migration, fixture, and prose-validation systems are explicitly rejected.

This change must make the source repository capable of governing its later work without implementing that later work. The result crosses instructions, standards, templates, a repository-scoped skill, maintenance acceptance evidence, and a live project roadmap, so their ownership and timing must be unambiguous.

## Goals / Non-Goals

**Goals:**

- Establish one human-auditable, include-only distributable surface.
- Establish one concise governance contract and six non-duplicative shared
  standards, each justified by use in at least two action contexts.
- Make `roadmap-develop` discoverable and sufficient to research, propose, obtain approval for, and write one strategic roadmap.
- Prove the workflow through a real owner-observed scenario that creates the
  repository's initial live roadmap.
- Leave the repository apply-ready in one coherent governed execution with ten or fewer substantive tasks.

**Non-Goals:**

- Implement any later lifecycle skill, installer, sync engine, runtime isolation, migration, feedback, release, compatibility, or custom-schema feature.
- Build a package manager, controller, generalized validator, ownership model, fixture ecosystem, lifecycle state store, or second repository.
- Pre-populate the live roadmap during implementation or begin its first item after acceptance.

## Decisions

### 1. The payload is a two-entry include list

`.openspec-kit/distribution.txt` will contain only:

```text
.agents/skills/roadmap-develop/
.openspec-kit/
```

Directory membership is the boundary. All canonical distributable files live directly at their target paths; the source repository keeps no second installed copy.

**Alternative rejected:** A generated manifest, per-file inventory, ownership registry, hashes, or a package-manager/controller would obscure the bootstrap boundary and recreate unearned legacy machinery.

### 2. Canonical guidance is layered by purpose and consumer

- `.openspec-kit/GOVERNANCE.md` owns operating modes, approvals, action boundaries, continuation, safety, checkpoint procedure, and stop conditions.
- Six `.openspec-kit/standards/*.md` files own architecture-and-design,
  change-boundaries, coding, testing-and-evidence, documentation, and
  research-and-decisions. A standard exists only for durable project-neutral
  rules used by at least two action contexts.
- `.openspec-kit/README.md` and focused `.openspec-kit/docs/` pages explain human use.
- `.openspec-kit/templates/agents-block.md` is a short routing hook, not another governance source.
- Skills define their action workflows and name the exact shared standards they
  require. Prompt-driven state-changing work reads only standards relevant to
  the affected surface.

`GOVERNANCE.md` includes a compact directory describing when each standard is
relevant. It directs change initiation, update, sequencing, and review to
`change-boundaries.md` without duplicating that standard's decision rules.

The maintenance-owned root `AGENTS.md` receives the marked routing section for self-hosting while retaining its bootstrap instructions outside that section until archive activates self-hosting.

**Alternative rejected:** Repeating complete rules in every skill or root instruction file invites drift and makes the payload harder to audit.

### 2a. Change boundaries are a decision test, not suggestions

A valid OpenSpec change has one coherent outcome, standalone present value,
dependency closure, a real use scenario that can succeed without pretending a
later outcome exists, coherent decision/risk/reconsideration boundaries,
feasibility in one governed execution, and a safely deliverable result.

Work is too small when it has no standalone value and exists only to enable one
downstream outcome; it is combined with that outcome. An enabling capability
may remain separate when it is independently useful now, can be exercised and
proved on its own, or serves multiple present consumers. Work is too large when
parts are independently useful, acceptable, safely deliverable, or deferrable,
or require separate owner decisions, risk treatment, rollback, or unrelated
real use scenarios. Parts remain together when a split would create an unusable
or unsafe intermediate state, a risky double migration, or prevent a necessary
atomic transition.

**Alternative rejected:** Task quotas and weak “consider combining or
splitting” language do not decide whether a deliverable is a coherent change.

### 3. Roadmap artifacts are blank until real use

The distributable templates define a live roadmap and optional future ideas.
There is no standalone acceptance template. No live `roadmaps/` file is shipped
or pre-populated. During the planned real use scenario, `roadmap-develop` uses
the v4 brief, approved `BOOTSTRAP.md`, relevant source code, configuration,
tests, documentation, Git history, planning artifacts, other repository
evidence, and owner decisions to create
`roadmaps/<objective>-roadmap.md`.

The roadmap is strategic and exists for a tangible functional objective serving
an identified audience or user when delivery requires multiple sequenced
OpenSpec changes and durable strategy across them. A single change may still
require research and architecture decisions without needing a roadmap. Each
roadmap item identifies a bounded OpenSpec change candidate, one coherent
outcome, one primary real use scenario, sequencing rationale, boundaries,
decisions, and revision triggers. It is not an implementation task list or a
prewritten OpenSpec plan.

**Alternative rejected:** Pre-writing the roadmap in implementation would make
the real use scenario ceremonial and fail to prove the skill creates a useful
project-owned strategy.

### 4. The real use scenario is the integration proof

Automated checks will cover structural facts and focused content behavior where useful, but no exact-prose or broad fixture suite will be built. The decisive proof is the owner personally observing Codex discover and invoke the repository skill in this real source repository, produce an understandable recommendation, obtain approval, create only approved project-owned artifacts, expose exact checkpoint paths, and stop.

Acceptance observations and the procedure are recorded in `tasks.md` under
Execution Evidence and Review Findings rather than a separate maintenance
acceptance file. If acceptance exposes a material planning error, the exact
proposed revisions are recorded under Approved Plan Updates and require owner
approval before artifacts change.

Automated tests are not a quota or default proof of seriousness. A test is
planned or added only when it demonstrably reduces a named failure or regression
risk, protects a contract or decision, and earns its implementation and
maintenance cost. Focused inspection, static checks, real-repository behavior,
and human observation may be stronger evidence depending on the claim.

Fixtures receive the same risk-and-cost test. Small representative fixtures can
protect parsers, serializers, stable protocols, migrations, deterministic
transforms, edge cases, or compact regressions. They are rejected when they
grow into a parallel fake ecosystem, duplicate production logic, or substitute
for integration evidence.

**Alternative rejected:** Synthetic repositories or fixture volume cannot prove skill discovery, communication quality, owner control, or the usefulness of the resulting roadmap.

### 5. Git safety uses explicit paths and ordinary commands

The governance contract will define starting-state inspection, allowed paths, changed-file review, relevant checks, `git diff --check`, explicit staging, staged-name and staged-diff review, overlap handling, commit authority, and final reporting. The skill links to that procedure.

**Alternative rejected:** A phase controller, hidden session state, lifecycle mutex, or default managed worktree is unjustified for one bootstrap skill and reduces inspectability.

### 6. Implementation and acceptance have distinct write sets

Implementation may create the distributable governance, standards, documentation, templates, skill, focused checks if needed, and acceptance instructions/evidence structure. It must not create the live roadmap. The later real acceptance step may create only the approved `roadmaps/<objective>-roadmap.md` and necessary project-owned support material, then record observed facts in the active change.

This separation makes it possible to verify that the roadmap is an output of real skill use.

### 7. Shared standards retain proven principles without copying local rules

The standards transfer the Dagster rules' `DECIDE / PLACE / STYLE / MAINTAIN`
documentation model, progressive disclosure, explicit assumptions, competing
interpretations, scoped edits, observable evidence, and separation of reusable
from project-local rules.

They also incorporate the useful core of Andrej Karpathy's published coding
advice—think before coding, prefer simplicity, make surgical changes, and
verify against the goal—together with the same principles in OpenAI Codex's
default instructions. These are principles rather than absolutes: a
single-consumer abstraction can be justified by a stable security, volatility,
or external-system boundary; low-risk reversible ambiguity need not always
stop work; tests are selected by risk rather than mandated first; and necessary
documentation, evidence, and cleanup count as part of a focused change.

Documentation uses explicit progressive disclosure and soft cohesion review
triggers for kit-owned files. Approximate lengths are prompts to review
structure, not compliance limits and not rules for a consumer's complete root
documentation. Research begins with the real project and adds proportional
external investigation when current tools, standards, security, integrations,
unfamiliar domains, disputed practice, or an owner request to explore ideas can
materially change the decision.

Evidence sources:

- Dagster standards at
  `C:\Users\jonat\AppData\Roaming\DataSync\dagster-etl\.agents\standards\`
  inspected on 2026-07-24.
- Andrej Karpathy's coding-agent guidance:
  `https://x.com/karpathy/status/2015883857489522876`, cross-checked through
  the attributed community transcription at
  `https://github.com/multica-ai/andrej-karpathy-skills/blob/main/skills/karpathy-guidelines/SKILL.md`.
- OpenAI Codex default instructions:
  `https://github.com/openai/codex/blob/main/codex-rs/protocol/src/prompts/base_instructions/default.md`.

**Alternative rejected:** Copying project-specific Dagster rules, treating a
community summary as an infallible standard, or converting writing guidance
into line-count validation would recreate the rigidity this kit excludes.

## Risks / Trade-offs

- **[Concise guidance becomes vague]** → Use normative, scenario-backed requirements and concrete examples while defining each rule once.
- **[Root `AGENTS.md` integration conflicts with bootstrap authority]** → Preserve the current bootstrap instructions and make the added marked block route only within the still-controlling bootstrap rules until archive.
- **[The skill appears to work but is not discoverable in a fresh session]** → Make fresh-session discovery and invocation an explicit human acceptance gate.
- **[Roadmap scope expands into later toolkit design]** → Require minimum viable sequencing, record uncertain extras as future ideas, and stop before change initiation.
- **[Automated checks drift into testing for its own sake, prose validation, or
  fixture theatre]** → Require each test to name the risk or contract it
  protects and justify its maintenance cost; use focused inspection, the real
  repository, and human observations when they provide stronger proof.
- **[One change becomes too large]** → Treat inability to complete and prove the approved scope in one governed execution as a planning failure requiring reduction or split, not additional machinery.

## Migration Plan

There is no consumer migration in this change. Apply the artifacts in the
source repository under upstream OpenSpec, run focused risk-driven validation,
prepare the real use scenario, and stop for owner acceptance. After the
owner-approved roadmap is created and evidence is recorded, re-run
verification. Archive and self-hosting activation are later upstream-governed
actions and are not part of implementation.

Rollback before archive is limited to reverting this change's explicit files and the separately identifiable managed root `AGENTS.md` block; no external repository or runtime state is involved.

## Open Questions

None. Exact wording and support-document count may be minimized during implementation, but the required ownership, behavior, acceptance, and stop boundaries are settled.
