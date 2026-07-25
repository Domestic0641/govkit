## Context

The repository is in its one-change bootstrap phase. Upstream OpenSpec governs this planning and the later apply, verify, and archive actions. The two old repositories are read-only evidence: their useful concepts may inform requirements, but their two-repository split, package-manager/controller, manifest, inventory, lock, compatibility, migration, fixture, and prose-validation systems are explicitly rejected.

This change must make the source repository capable of governing its later work without implementing that later work. The result crosses instructions, standards, templates, a repository-scoped skill, maintenance acceptance evidence, and a live project roadmap, so their ownership and timing must be unambiguous.

## Goals / Non-Goals

**Goals:**

- Establish one human-auditable, include-only distributable surface.
- Establish one concise governance contract and six non-duplicative working standards.
- Make `roadmap-develop` discoverable and sufficient to research, propose, obtain approval for, and write one strategic roadmap.
- Prove the workflow through a real owner-observed journey that creates the repository's initial live roadmap.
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

### 2. Canonical guidance is layered by purpose

- `.openspec-kit/GOVERNANCE.md` owns operating modes, approvals, action boundaries, continuation, safety, checkpoint procedure, and stop conditions.
- Six `.openspec-kit/standards/*.md` files own their named engineering concerns.
- `.openspec-kit/README.md` and focused `.openspec-kit/docs/` pages explain human use.
- `.openspec-kit/templates/agents-block.md` is a short routing hook, not another governance source.
- `.agents/skills/roadmap-develop/SKILL.md` applies only the relevant canonical rules.

The maintenance-owned root `AGENTS.md` receives the marked routing section for self-hosting while retaining its bootstrap instructions outside that section until archive activates self-hosting.

**Alternative rejected:** Repeating complete rules in every skill or root instruction file invites drift and makes the payload harder to audit.

### 3. Roadmap artifacts are blank until real use

The distributable templates define a live roadmap, optional future ideas, and an acceptance journey. No live `roadmaps/` file is shipped or pre-populated. During the planned acceptance journey, `roadmap-develop` uses the v4 brief, approved `BOOTSTRAP.md`, repository evidence, and owner decisions to create `roadmaps/<objective>-roadmap.md`.

The roadmap is strategic: it describes the minimum viable remaining sequence, one coherent outcome and primary acceptance journey per item, sequencing rationale, decisions, and revision triggers. It is not an implementation task list.

**Alternative rejected:** Pre-writing the roadmap in implementation would make the acceptance journey ceremonial and fail to prove the skill creates a useful project-owned strategy.

### 4. The acceptance journey is the integration proof

Automated checks will cover structural facts and focused content behavior where useful, but no exact-prose or broad fixture suite will be built. The decisive proof is the owner personally observing Codex discover and invoke the repository skill in this real source repository, produce an understandable recommendation, obtain approval, create only approved project-owned artifacts, expose exact checkpoint paths, and stop.

Acceptance observations are recorded in `tasks.md` under Execution Evidence and Review Findings. If acceptance exposes a material planning error, the exact proposed revisions are recorded under Approved Plan Updates and require owner approval before artifacts change.

**Alternative rejected:** Synthetic repositories or fixture volume cannot prove skill discovery, communication quality, owner control, or the usefulness of the resulting roadmap.

### 5. Git safety uses explicit paths and ordinary commands

The governance contract will define starting-state inspection, allowed paths, changed-file review, relevant checks, `git diff --check`, explicit staging, staged-name and staged-diff review, overlap handling, commit authority, and final reporting. The skill links to that procedure.

**Alternative rejected:** A phase controller, hidden session state, lifecycle mutex, or default managed worktree is unjustified for one bootstrap skill and reduces inspectability.

### 6. Implementation and acceptance have distinct write sets

Implementation may create the distributable governance, standards, documentation, templates, skill, focused checks if needed, and acceptance instructions/evidence structure. It must not create the live roadmap. The later real acceptance step may create only the approved `roadmaps/<objective>-roadmap.md` and necessary project-owned support material, then record observed facts in the active change.

This separation makes it possible to verify that the roadmap is an output of real skill use.

## Risks / Trade-offs

- **[Concise guidance becomes vague]** → Use normative, scenario-backed requirements and concrete examples while defining each rule once.
- **[Root `AGENTS.md` integration conflicts with bootstrap authority]** → Preserve the current bootstrap instructions and make the added marked block route only within the still-controlling bootstrap rules until archive.
- **[The skill appears to work but is not discoverable in a fresh session]** → Make fresh-session discovery and invocation an explicit human acceptance gate.
- **[Roadmap scope expands into later toolkit design]** → Require minimum viable sequencing, record uncertain extras as future ideas, and stop before change initiation.
- **[Automated checks drift into prose validation or fixture theatre]** → Limit them to high-value structural or behavioral invariants; use the real repository and human observations for workflow proof.
- **[One change becomes too large]** → Treat inability to complete and prove the approved scope in one governed execution as a planning failure requiring reduction or split, not additional machinery.

## Migration Plan

There is no consumer migration in this change. Apply the artifacts in the source repository under upstream OpenSpec, run focused validation, prepare the real journey, and stop for owner acceptance. After the owner-approved roadmap is created and evidence is recorded, re-run verification. Archive and self-hosting activation are later upstream-governed actions and are not part of implementation.

Rollback before archive is limited to reverting this change's explicit files and the separately identifiable managed root `AGENTS.md` block; no external repository or runtime state is involved.

## Open Questions

None. Exact wording and support-document count may be minimized during implementation, but the required ownership, behavior, acceptance, and stop boundaries are settled.
