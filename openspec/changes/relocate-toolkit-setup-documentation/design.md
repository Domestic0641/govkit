## Context

The complete setup journey is currently owned by
`.openspec-kit/docs/getting-started.md` and the detailed reference by
`.openspec-kit/docs/toolkit-setup.md`. Both are distributed into installed
projects even though cloning the canonical source precedes installation and a
future upgrade must begin from that source repository. Root entry points link
into those distributable copies, several kit documents and the Toolkit Sync
skill link to them locally, and `scripts/release.mjs` validates selector prose
at those old owner paths.

See `proposal.md` for the approved relocation outcome and behavior-preserving
boundary.

## Goals / Non-Goals

**Goals:**

- Establish `docs/getting-started.md` and `docs/toolkit-setup.md` as the only
  complete source-repository owners of setup and upgrade procedures.
- Keep installed-kit orientation useful without preserving duplicate complete
  procedures.
- Repair every directly affected link and keep prerequisites or stop rules
  visible where readers need them before leaving an installed project.
- Preserve the current command, version resolution, qualification, approval,
  checkpoint, and recovery semantics exactly.

**Non-Goals:**

- Change `osgk`, Toolkit Sync, release, installation, or upgrade behavior.
- Change the distribution boundary merely to remove the existing document
  paths; thin installed-kit orientation remains part of the payload.
- Adopt or implement the broader operational-documentation-architecture
  improvement.
- Rewrite unrelated Governance, standards, skills, or setup specifications.

## Decisions

### Move complete guides and keep thin distributable landing pages

The implementation will move the full text to `docs/getting-started.md` and
`docs/toolkit-setup.md`. The existing `.openspec-kit/docs/` paths remain as
short landing pages because installed READMEs, skills, and existing projects
already use those stable local paths. Each landing page will preserve the
stable-tag source-acquisition command and safe stop needed before navigation,
then direct the reader to the corresponding guide inside that exact checked-
out source release.

Deleting the distributable paths was rejected because it would break stable
installed links. Keeping complete synchronized copies was rejected because it
would preserve the ownership and drift problem.

### Use repository-relative links only where both documents coexist

Root documentation will use repository-relative links so local and hosted
source browsing work normally. Distributable pages cannot assume a neighboring
source checkout, so they will name the canonical repository, show how to clone
it and resolve its highest stable annotated tag, and name the guide path to
open in that checked-out release. Moving GitHub `main` links were rejected
because they can expose unreleased guidance and contradict the stable-release
contract. Minimum local guidance remains sufficient to stop safely when the
canonical source is unavailable.

### Preserve content before editing organization

The move will begin from exact copies of the current guides. Editorial changes
will be limited to path ownership, audience framing, and links. Focused review
will compare every operational section and command to ensure no accepted setup
meaning disappears.

### Update consumers by task

- Root README and `docs/README.md` link directly to the new canonical guides.
- `.openspec-kit/README.md` routes install/upgrade readers to the canonical
  repository guides while retaining ordinary installed-kit orientation.
- `.openspec-kit/docs/openspec-integration.md` and
  `.agents/skills/osgk-toolkit-sync/SKILL.md` use the thin local landing page
  only when local pre-action context is needed; otherwise they link to the
  canonical guide that owns the full procedure.
- Documentation tests assert ownership and link relationships rather than
  duplicating release-specific prose.
- `scripts/release.mjs` and its focused tests validate automatic stable-tag
  selection at the two root canonical guide paths rather than treating the
  thin distributable pages as complete owners.

## Documentation Plan

- **Scope element:** complete Getting Started procedure. **Audience:** owners
  before installation and maintainers linking setup. **Document/location:**
  `docs/getting-started.md`. **Action:** MOVE complete content; replace the old
  distributable path with a thin landing page. **References:** root README,
  docs index, kit README, Toolkit Sync skill, Toolkit Setup guide. **Proof:**
  content-section comparison, link resolution, focused documentation tests,
  and Fresh Reader source/installed journeys.
- **Scope element:** detailed setup and recovery reference. **Audience:** owners
  diagnosing install or upgrade and agents supporting them.
  **Document/location:** `docs/toolkit-setup.md`. **Action:** MOVE complete
  content; replace the old distributable path with a thin landing page.
  **References:** docs index, kit README, Getting Started, OpenSpec integration,
  Toolkit Sync skill. **Proof:** section/command preservation, link resolution,
  focused documentation and distribution tests.
- **Scope element:** entry-point ownership. **Audience:** source-repository and
  installed-kit readers. **Documents:** `README.md`, `docs/README.md`,
  `.openspec-kit/README.md`, the two thin landing pages, and directly affected
  references. **Action:** UPDATE links and local context. **Proof:** inbound
  link inventory plus Fresh Reader comprehension.
- **Scope element:** release-selector documentation validation. **Audience:**
  release maintainers. **Documents/code:** `scripts/release.mjs` and
  `tests/release-command.test.mjs`. **Action:** UPDATE the asserted owner paths
  to root guides without changing version-selection behavior. **Proof:**
  focused positive and stale/missing-selector cases.

## Risks / Trade-offs

- **Installed readers need canonical source access for complete setup guidance**
  → Retain the prerequisites, clone and stable-tag resolution command, guide
  paths, task description, and safe stop locally; never route to moving
  `main`.
- **A move silently drops an operational rule** → Start from exact copies and
  compare headings, commands, and normative statements before editorial work.
- **Relative links break when content moves two directory levels** → Inventory
  every inbound/outbound link and run focused Markdown-link checks.
- **Tests enforce prose rather than ownership** → Prefer structural assertions
  for canonical paths and consumer links; retain exact wording checks only for
  commands or prompts that are actual contracts.
- **The broader improvement packet appears implicitly adopted** → Record it as
  related advisory context only and make no changes to its status or scope.

## Migration Plan

1. Copy both complete guides to their root `docs/` destinations and repair
   relative links.
2. Reduce the distributable originals to thin installed-kit landing pages
   that acquire the exact stable source and route to its local root guides.
3. Update direct consumers, release-selector ownership validation, and focused
   structural tests.
4. Verify content preservation, links, distribution boundaries, strict
   OpenSpec state, diff integrity, and two Fresh Reader journeys.

Rollback is the inverse documentation-only move before acceptance. No runtime,
data, remote, installation, or deployment migration applies.
