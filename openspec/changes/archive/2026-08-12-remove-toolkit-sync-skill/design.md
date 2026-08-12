## Context

The repository-root `osgk` command already owns source qualification, route
selection, interaction, exact approval, and completion reporting. It imports
`.openspec-kit/bin/toolkit-sync.mjs` as its internal assessment and mutation
engine. The separately distributed `osgk-toolkit-sync` skill restates that
engine contract and remains discoverable as another callable workflow even
though its own guidance says ordinary owners must use `osgk`.

See `proposal.md` for the confirmed outcome and the three delta specifications
for the changed behavior contracts.

## Goals / Non-Goals

**Goals:**

- Leave exactly one supported setup entry point: the repository-root `osgk`
  command.
- Remove the custom skill from canonical source, installed projections,
  governance orientation, inventories, and current tests.
- Preserve the internal engine and all CLI-visible safety behavior.
- Make removal explicit in accepted specifications rather than relying on a
  deleted directory alone.

**Non-Goals:**

- Rename or refactor `toolkit-sync.mjs` merely because its agent skill is gone.
- Change target classification, plans, approval prompts, staging, checkpoints,
  recovery, installed state, or release acquisition.
- Rewrite archived planning and evidence records that truthfully describe the
  earlier architecture.
- Accept, complete, archive, push, or publish either this change or the
  predecessor documentation change.

## Decisions

### Remove the interface, retain the engine

Delete `.agents/skills/osgk-toolkit-sync/` and remove live instructions that
invite direct skill use. Keep `toolkit-sync.mjs` and its tests because the
public coordinator still delegates assessment and apply mechanics to it. This
avoids coupling an interface cleanup to a risky runtime rewrite.

Removing both skill and engine was rejected because it would duplicate complex
install/upgrade logic inside the coordinator or materially redesign setup.
Keeping the skill but marking it “internal” was rejected because discoverable
skills are user-invocable interfaces and continue the ambiguity being removed.

### Express setup authority through the root command

Replace accepted references to “Toolkit Sync invocation” with
repository-root utility invocation. Use “internal engine” only where the
implementation boundary matters. Preserve every existing read, approval,
privacy, mutation, checkpoint, and recovery constraint.

### Preserve the namespace distribution pattern

Keep `.agents/skills/osgk-*/` as the include-only distribution rule. Deleting
the canonical directory naturally removes it from future payloads and
projections; contracts and tests change from ten skills to nine. No exclusion
list or compatibility tombstone is added.

### Treat the completed prior delivery as a dependency, not mutable evidence

The immutable implementation baseline is `9257f27`; the predecessor then passed
Human Acceptance and completed/archive-applied at `fd9adbf` before this plan was
committed. Its planning, review, acceptance, completion, and archive records
remain unchanged. This change supplies new proof for every live surface it
changes and does not reuse predecessor evidence as proof of the new result.

## Documentation Plan

- **Scope element:** governance orientation. **Audience:** agents maintaining
  or using the kit. **Documents:** `AGENTS.md` and
  `.openspec-kit/templates/agents-block.md`. **Action:** REMOVE the direct
  skill route while retaining command-first setup ownership. **Proof:** exact
  live-reference inventory and managed-block synchronization tests.
- **Scope element:** supported workflow inventory. **Audience:** source and
  installed-kit readers. **Documents:** current README/index surfaces only
  where they enumerate or characterize skills. **Action:** UPDATE nine-skill
  counts and remove direct-skill descriptions. **Proof:** documentation and
  link tests.
- **Scope element:** historical rationale. **Audience:** maintainers auditing
  prior decisions. **Documents:** archived OpenSpec changes. **Action:**
  PRESERVE. **Proof:** implementation diff excludes archive rewrites.

## Risks / Trade-offs

- **A stale direct-skill reference survives** → Inventory live tracked content
  outside archived evidence and make focused tests reject it.
- **Removing the directory accidentally removes the runtime engine** → Keep
  engine and CLI files outside deletion scope and run their focused suites.
- **Installed upgrades see one fewer managed skill** → Let the existing
  distribution diff plan and checkpoint machinery remove the formerly managed
  path; prove the deletion through upgrade fixtures.
- **Prior documentation evidence is conflated with this delivery** → Distinguish
  immutable baseline `9257f27` from completed predecessor `fd9adbf` and record
  fresh evidence without modifying its archived records.

## Migration Plan

1. Remove live direct-skill routing and the canonical skill directory.
2. Update the accepted contracts and every current count or inventory from the
   stale nine-skill contract to the actual nine-skill post-removal inventory,
   explicitly including `osgk-improvement-capture`.
3. Update focused fixtures and assertions so clean install and recognized
   upgrade remove or omit the former projected skill through normal managed
   distribution behavior.
4. Run narrow distribution/documentation checks, full CLI and engine checks,
   strict OpenSpec validation, and repository-wide regression tests.

Before release, rollback is the inverse source change. Installed projects
upgrade through the unchanged recognized-current path; no separate migration
command is introduced.
