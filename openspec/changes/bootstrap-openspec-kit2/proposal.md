# Bootstrap `openspec-kit2/`

## Why

Every later item on the action-framework conversion roadmap and the runtime
roadmap works on the frozen design workspace's text inside the kit. That text
still lives in a separate local repository, `~/Dev/osgk-design`, which has no
remote. The framework front end also runs from there. Until the workspace is in
the kit, no later item can start.

## What Changes

- Import the tree at tag `osgk-design-final` (`88b464a`) into
  `openspec-kit2/` as one squashed commit. Every file stays byte-identical
  except `openspec-kit2/README.md`.
- Rewrite the opening of `openspec-kit2/README.md`. It states the import
  source (`osgk-design-final` / `88b464a`), that the folder governs nothing in
  the kit (HANDOFF item 37), that it is outside the release payload, and that
  the front end is exposed through vps-infra as
  `openspec-governance-kit/framework`.
- Add a short pointer to `openspec-kit2/` from the project-owned section of
  root `AGENTS.md` and from `docs/README.md`.
- Keep the workspace's history without putting it on `main`. Fetch its 259
  commits into the kit repository as the unmerged branch
  `archive/osgk-design` and the tag `osgk-design-final`, and push both to
  `origin`.
- After `main` contains the import, run these host actions, which the owner
  pre-authorized:
  - repoint `~/.config/systemd/user/osgk-framework.service` from
    `~/Dev/osgk-design` to `~/Dev/openspec-governance-kit/openspec-kit2` and
    restart it;
  - re-register it in vps-infra as `openspec-governance-kit/framework`,
    replacing `osgk-design/framework`, with the same address `framework` and
    port 8765.
- Delete `~/Dev/osgk-design` last, after the archive branch and tag are pushed
  and verified, and after the owner has confirmed the front end.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The folder is maintenance content outside
`.openspec-kit/distribution.txt`. That keeps the accepted
`distribution-boundary` requirements, including "Maintenance content remains
outside distribution". The folder governs nothing, so no workflow, runtime or
installation behaviour changes.

## Impact

- **Repository:** a new `openspec-kit2/` folder (220 files, 6.4 MB, all LF),
  two pointer lines, a new remote branch `archive/osgk-design` and the tag
  `osgk-design-final` on `origin`.
- **Release payload:** unchanged.
- **Host:** the systemd user unit `osgk-framework.service`, and
  `~/Dev/vps-infra/services.json` through `./vps`. The URL
  `https://framework.donorinsight.org/` does not change.
- **Owner workflow:** the service now runs from the main checkout, so edits
  saved in the front end appear as uncommitted changes to
  `openspec-kit2/framework.md` on `main` and need committing. The owner
  accepted this (question 2).
- **Removed:** `~/Dev/osgk-design`, after its history is preserved.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework-conversion/roadmap.md`, item **A5.
  Bootstrap `openspec-kit2/`** (status Proposed). The roadmap was confirmed,
  reviewed and published on 2026-10-28 (`review.md`), and was read at
  checkpoint `e6a6fea9`. Its dependencies: none.
- **Divergence from the roadmap, by owner direction:** A5 says `osgk-design`
  is "archived read-only" after acceptance. The owner directed that it be
  removed instead: "We're going to get rid of OSGK design at the end of this
  change." Its history survives as `archive/osgk-design` and
  `osgk-design-final` on `origin`. This change writes nothing to the roadmap.
- **History decision:** A5 left the choice open. The owner chose a squashed
  import, then added that the full history should be kept as a branch of the
  main repository so that it can be merged later if needed.
- **Confirmation source:** Pi session `01a17fa6`, 2026-10-28.
  - The owner said: "Please, I pre-authorize changing the framework service to
    the new. Location and we can quash the git history, begin change
    initiate…"
  - Then: "Or u could make it a branch of the main repo and then merge it if
    the fit history is needed."
  - Then, accepting the amended plan and question 2: "Okay, I accept that."
- **Authorized sequence:** plan here; Plan Review; Change Execute (import,
  README, pointers, archive branch push, checks); Change Review; Change
  Complete (integrate, then the post-merge host actions, owner front-end check
  and deletion of `osgk-design`).
- **Improvement packet scan** (`improvements/features/`, 2026-10-28):
  - `domain-packs`: unrelated. It cites `osgk-design-final` / `88b464a`. That
    citation keeps resolving, through the tag on `origin` and the new README,
    so the packet is unchanged.
  - `cross-platform-line-endings`: unrelated. The imported files are already
    LF, so the kit's `.gitattributes` changes nothing. Unchanged.
  - `add-bounded-cheap-classifier` and `optimize-harness-context-compaction`:
    unrelated. Unchanged.
  - No packet is used, so there are no dispositions.

## Smallest sufficient change

- **Baseline outcome:** copy, README and pointers, repoint the service, delete
  the source.
- **Added:**
  - the vps-infra re-registration, because otherwise the gateway would keep
    naming a deleted project;
  - the archive branch and tag, because the owner directed it and it keeps
    the tag citations in roadmaps and packets resolvable.
- **Left out:**
  - history on `main`;
  - new tests, because the existing checks cover the risk;
  - specification changes;
  - roadmap edits;
  - a separate checkout for the service.

## Non-goals

- Any edit to `openspec-kit2/` content other than the README opening.
- Any normative effect of `openspec-kit2/` on the kit.
- Starting A2, A3, B1 or any other roadmap item.
