# Bootstrap `openspec-kit2/`

## Why

Every later item on the action-framework conversion roadmap and the runtime
roadmap works on the frozen design workspace's text inside the kit. That text
still lives in a separate local repository, `~/Dev/osgk-design`, which has no
remote. The framework front end also runs from there. No later item can start
until the material is in the kit, with a clear structure.

## What Changes

- **Migrate, sorted.** Every one of the 220 tracked files at tag
  `osgk-design-final` (`88b464a`) gets exactly one destination:
  - **`openspec-kit2/`** gets the canonical items only: the design source, the
    schema, the settled design docs, the templates and the front-end scripts.
    It is a clear, documented layout.
  - **`roadmaps/action-framework-conversion/workspace/`** gets the active
    conversion working files: ledgers, drafts, the mapping method, status and
    handoffs. Later roadmap items edit these.
  - **`openspec/changes/bootstrap-openspec-kit2/imported/`** gets superseded
    history: the earlier sketch stage, the first draft, the inbound packet and
    provenance. It is archived with this change.
  - **Not copied:** the generated `out/` files. They are recorded in the
    manifest as rebuilt by `bin/render.mjs` from imported sources.
- **Read-only front end.** `framework-server.mjs` no longer saves. The save
  route is disabled, and the page cannot edit. The front end is for reading.
- **Pointers.**
  - New `openspec-kit2/README.md`.
  - Entries in root `AGENTS.md` (project-owned section), `docs/README.md` and
    `docs/documentation-map.md`.
  - The roadmap references to `openspec-kit2/…` paths are corrected to the new
    locations.
- **History kept, off `main`.**
  - The 259 commits are rewritten so that their files sit under
    `openspec-kit2/`, which keeps them mergeable later.
  - They are kept as the branch `archive/osgk-design`.
  - The original tag `osgk-design-final` is kept for existing citations.
  - Both are pushed to `origin` (private) after a secret scan and a large-file
    scan.
- **Migration check.** `imported/migration-manifest.tsv` maps every source path
  to its destination, or to "generated, not copied". A script checks each row
  by byte comparison. `osgk-design` is deleted only after every row passes.
- **Service switch, without continuity.**
  - **During Execute:** the owner checks a temporary read-only instance served
    from the change worktree.
  - **After Change Complete,** one separate host operation under the owner's
    pre-authorization:
    - stop the old service, then point it at
      `~/Dev/openspec-governance-kit/openspec-kit2` and start it;
    - re-register it in vps-infra as `openspec-governance-kit/framework` (same
      URL);
    - delete `~/Dev/osgk-design`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The moved material is maintenance and roadmap
support content outside `.openspec-kit/distribution.txt`. That keeps the
accepted `distribution-boundary` requirements, including "Maintenance content
remains outside distribution". The design workspace governs nothing, so no
workflow, runtime or installation behaviour changes. The read-only front end
is a tool in that non-normative folder, not a kit capability.

## Impact

- **Repository:**
  - `openspec-kit2/` (canonical subset);
  - `roadmaps/action-framework-conversion/workspace/`;
  - `imported/` in this change;
  - the pointer entries;
  - the roadmap reference fixes;
  - the remote branch `archive/osgk-design` and the tag `osgk-design-final`.
- **Release payload:** unchanged.
- **Host:**
  - the systemd user unit `osgk-framework.service`;
  - `~/Dev/vps-infra/services.json` through `./vps`;
  - deletion of `~/Dev/osgk-design`.

  The URL `https://framework.donorinsight.org/` is unavailable between the
  stop and the start. The owner accepted this.
- **Owner workflow:** the front end becomes read-only. Edits to the design go
  through governed changes.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework-conversion/roadmap.md`, item **A5.
  Bootstrap `openspec-kit2/`** (status Proposed). The roadmap was confirmed,
  reviewed and published on 2026-10-28 (`review.md`), and was read at
  checkpoint `e6a6fea9`. Its dependencies: none.
- **Divergences from A5, by owner direction:**
  - **Removal instead of archiving.** A5 says `osgk-design` is "archived
    read-only". The owner said, in Pi session `01a17fa6` on 2026-10-28: "We're
    going to get rid of OSGK design at the end of this change."
  - **Sorted import instead of a whole-workspace import.** A5 imports the
    whole workspace. The owner directed during Plan Review round 1 on
    2026-10-28: "ensure… a clear structure and organization in the new
    location and that only canonical items are saved. Working files and things
    like that need to be in the roadmap or the change folder", and "a step at
    the end that all information has been mapped and migrated… we're not
    losing anything."
  - **Read-only front end without continuity.** The owner said: "we can just
    decommission the current front end… we don't need to have continuity of
    service… just make it read-only for now."
  - **Roadmap reference fixes.** The owner said: "You're authorized to fix the
    roadmap links. That doesn't need to be a separate action. Everything else
    is also approved." Execute corrects the path references in the roadmaps.
    Change Complete's roadmap reconciliation handles A5's own status and
    wording as usual.
- **History decision:** A5 left the choice open. The owner chose a squashed
  import ("we can quash the git history"), then added "Or u could make it a
  branch of the main repo and then merge it if the [git] history is needed."
  The amended plan stated that the branch and tag are "pushed to `origin`",
  and the owner answered "Okay, I accept that." (Pi session `01a17fa6`,
  2026-10-28.)
- **Authorized sequence:**
  1. Plan here.
  2. Plan Review.
  3. Change Execute: migration, read-only server, pointers, roadmap
     references, archive branch, temporary-instance acceptance, migration
     check.
  4. Change Review.
  5. Change Complete.
  6. The post-completion host operation: service switch, re-registration and
     deletion.
- **Improvement packet scan** (`improvements/features/`, 2026-10-28):
  - `domain-packs`: unrelated. It cites `osgk-design-final` / `88b464a`. The
    tag stays resolvable on `origin`, so the packet is unchanged.
  - `cross-platform-line-endings`: unrelated. The imported files are already
    LF. Unchanged.
  - `add-bounded-cheap-classifier` and `optimize-harness-context-compaction`:
    unrelated. Unchanged.
  - No packet is used, so there are no dispositions.

## Smallest sufficient change

- **Baseline:** move each file once, by a stated rule. Check that nothing is
  lost. Switch the service. Delete the source.
- **Retained, with reasons:**
  - **The three-way split:** the owner directed a canonical-only
    `openspec-kit2/`.
  - **The manifest and its check:** the owner directed that nothing be lost.
  - **The read-only server change:** the owner directed it. It also keeps the
    canonical checkout clean.
  - **The history rewrite:** it makes the branch mergeable, as the owner
    intended.
  - **The vps-infra re-registration:** without it, the gateway would name a
    deleted project.
- **Left out:**
  - content edits to moved files, apart from the README and the read-only
    switch;
  - new kit tests;
  - specification changes;
  - a separate service checkout. Read-only mode makes it unnecessary.

## Non-goals

- Rewriting or restructuring the content of the moved files.
- Any normative effect of `openspec-kit2/` on the kit.
- Starting A2, A3, B1 or any other roadmap item.
