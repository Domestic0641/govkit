## Context

See [proposal.md](proposal.md) for the filing problem and the approved standalone outcome. The current roadmap standard creates loose `roadmaps/<objective>-roadmap.md` files, keeps active review beside them, and sends references and closed review episodes to shared directories. Existing archived roadmaps are already mostly folder-shaped, but some owned history remains outside those folders.

OpenSpec changes and improvement packets demonstrate the desired containment pattern, but their identity, authority, and archive mechanics differ. The owner therefore rejected a shared artifact-collection rule: roadmap topology and archival procedure remain fully owned by the roadmap standard and its lifecycle consumers.

## Goals / Non-Goals

**Goals:**

- Make one folder the predictable active and archived unit for each roadmap.
- Keep canonical strategy, current review context, and roadmap-owned support discoverable together.
- Make realization, abandonment, and supersession move the same prequalified folder intact.
- Migrate current repository material without losing historical meaning or unrelated records.
- Keep the implementation limited to roadmap-owned rules, consumers, documentation, migration, and proof.

**Non-Goals:**

- A generic artifact lifecycle, registry, manager, schema, or shared collection procedure.
- Changes to OpenSpec change archival or improvement-packet disposition behavior.
- Rewriting historical record content merely to normalize names or prose.
- Moving externally owned sources into a roadmap because the roadmap links them.
- Reworking roadmap strategy, item status, sequence, or acceptance meaning.

## Decisions

### 1. One date-free active directory is the roadmap identity

New active roadmaps use:

```text
roadmaps/<roadmap-name>/
  roadmap.md
  review.md
  references/        # only when needed
  review-history/    # only when a closed episode exists
```

`<roadmap-name>` is the stable date-free identity. `roadmap.md` remains the only canonical strategy source, while `review.md` remains the current review record. Optional directories are created only when they have content.

This fixed inner naming keeps consumers from reconstructing filenames from the folder name. Keeping the present loose names was considered, but it would preserve two identities and make whole-folder operations less predictable.

### 2. The roadmap standard owns the complete rule

The complete topology, ownership test, intact-move procedure, collision stop, link repair, and residual-state verification belong in `.openspec-kit/standards/roadmaps.md`. Roadmap Develop and Change Complete retain only the local prerequisites and consequences they need and link the standard for the complete operation.

A shared artifact rule was considered and rejected. Change and improvement archives have different authority, metadata, and transaction semantics, and a common rule would require each consumer to restate its application. The existing artifact systems remain comparison evidence rather than consumers.

### 3. Folder membership follows ownership, not mere relevance

Material belongs inside a roadmap folder when the roadmap lifecycle creates it, maintains it as roadmap support, or requires it to reconstruct roadmap review. A document canonically owned by an improvement packet, OpenSpec change, accepted specification, or project documentation stays there and is linked.

Before any move, implementation inventories the selected folder and loose candidates, records why each candidate is owned or external, and stops on ambiguity. This prevents an intact move from becoming an accidental content grab.

### 4. Archival is an exact move with fail-closed verification

The owning workflow precomputes:

- the exact active source `roadmaps/<roadmap-name>/`;
- the dated destination `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/`;
- the source inventory and ownership decision;
- inbound and outbound repository-local links; and
- unrelated roadmap collections that must remain untouched.

It stops if the source is ambiguous, the destination exists, ownership is unresolved, or link effects cannot be determined. After the move it verifies destination contents, rewritten links, exact source absence, and preservation of unrelated collections. It never merges directories, overwrites a destination, assembles an archive from loose files, or deletes a nonempty residual source.

### 5. Migrate the repository by roadmap ownership

Implementation first creates the active `roadmaps/archive/2026-09-12-deterministic-governance-action-packets/` collection, moves its canonical roadmap and current review to `roadmap.md` and `review.md`, and moves its owned brief and references into collection-local locations.

It then classifies material currently under shared `roadmaps/references/` and `roadmaps/reviews/archive/`. Unambiguously owned material moves into the corresponding active or archived roadmap collection without semantic rewriting. Existing archived canonical files keep their current filenames; they need not be renamed to `roadmap.md`. Shared indexes are replaced by direct collection-local navigation or removed when no longer needed. Ambiguous or genuinely cross-roadmap material blocks removal of its shared directory and must be reported rather than guessed.

This bounded migration was selected over leaving compatibility shims because a permanent shared holding directory would preserve the stale-file failure the change is meant to remove.

## Risks / Trade-offs

- **Large link-repair surface** → Inventory repository-local Markdown targets before moves, apply mechanical rewrites only to affected links, and validate from final locations.
- **Historical ownership can be ambiguous** → Require an explicit ownership classification and stop on unresolved files; do not force shared-directory removal through guessing.
- **Historical paths change** → Preserve file contents and checkpoint identities, update active indexes and inbound links, and rely on Git for former paths.
- **Two roadmap archive layouts remain valid** → Existing archive filenames remain compatible, while all future active roadmaps and intact archive moves use the new inner layout. This avoids needless historical churn.
- **Workflow consumers may duplicate the standard** → Keep the full procedure in the roadmap standard and make skill/spec consumers state only their entry-specific duties and link to the owner.

## Migration Plan

1. Add the roadmap-owned topology and archive procedure, then update thin Roadmap Develop and Change Complete consumers plus the documentation map and installed-user entry points.
2. Add focused tests for active topology, ownership, collision stops, intact moves, link repair, source absence, and unrelated-collection preservation.
3. Inventory and move the current active roadmap and every unambiguously owned loose reference and review-history record into its owning collection.
4. Update all affected repository-local links and remove only shared directories proven empty and obsolete.
5. Run focused tests, repository link checks, distribution checks, strict OpenSpec validation, and `git diff --check`.

Rollback before acceptance is ordinary Git restoration of this change's reviewed implementation commit. No migration script or compatibility symlink remains as permanent product behavior.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Roadmap topology, ownership, and intact archival | Governance Kit agents need one complete procedure for creating, maintaining, and archiving roadmap collections safely | `.openspec-kit/standards/roadmaps.md` | UPDATE | Roadmap Develop and Change Complete skills | Focused assertions establish one canonical procedure and thin consumers; the in-context writing evaluation passes and Fresh Reader runs or records a justified skip after stabilization |
| Roadmap lifecycle entry duties | Agents performing roadmap authoring, review, or final-item completion need their exact local prerequisites and consequences | `.agents/skills/osgk-roadmap-develop/SKILL.md`; `.agents/skills/osgk-change-complete/SKILL.md` | UPDATE | Governance routing and standard links remain stable | Distribution and focused behavior tests pass without duplicated procedure; route, permission, and stop language passes the in-context writing evaluation |
| Default artifact locations | Maintainers and agents need to predict active and archived roadmap paths | `.openspec-kit/standards/documentation-map.md` | UPDATE | `docs/README.md` and any root orientation that names old shared indexes | Link and topology checks pass |
| Blank roadmap guidance | Projects starting a roadmap need the folder-relative canonical filename and optional support locations | `.openspec-kit/templates/roadmap.md` and directly affected installed guidance | UPDATE | Template consumers and examples | Distribution tests and inspection confirm no live roadmap content is shipped |
| Existing roadmap records | Repository maintainers need current strategy and historical review/support to remain discoverable after migration | `roadmaps/<roadmap-name>/`; applicable `roadmaps/archive/<dated-roadmap>/` collections | MOVE | All affected repository-local links and indexes | Final inventory has no unowned or stale loose roadmap support and all links resolve |
