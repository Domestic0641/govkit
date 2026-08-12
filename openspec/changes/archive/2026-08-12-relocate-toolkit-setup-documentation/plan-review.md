# Plan Review

## Preflight

- **Entry:** automatic handoff from Change Initiate at `e5c224f`.
- **Coverage:** new; no prior review baseline exists.
- **Rigor:** Focused challenge. The plan is reversible and documentation-led,
  but crosses canonical source and distributable-kit ownership, accepted path
  contracts, release validation, and installed-reader navigation.
- **Mode:** isolated read-only Stage 1. Producer resolved as Codex
  `gpt-5.6-sol` low; selected/requested reviewer was `gpt-5.6-sol` medium.
  Actual reviewer configuration was not exposed; no fallback or override was
  used.

## Stage 1 and Stage 2

### Review Finding 1: `skip_specs` conflicts with the accepted quickstart path contract

- **Disposition:** accept; plan correction. The accepted toolkit-installation
  requirement explicitly assigns the complete command-first journey to the
  distributable quickstart, so relocation changes accepted documentation
  behavior even though runtime behavior remains stable.
- **Correction:** remove `skip_specs`, modify the accepted path contract through
  a complete delta, and require the thin page to retain canonical clone,
  stable-tag resolution, safe stops, and the exact checked-out root guide path.

### Review Finding 2: Moving `main` is not a stable installed-guide destination

- **Disposition:** accept; plan correction. A GitHub `main` link contradicts
  the stable-tag contract and can expose unreleased guidance.
- **Correction:** installed pages acquire a normal canonical clone, resolve its
  highest stable annotated tag, and route to the guides inside that checkout.
  They retain enough local information to stop safely when source is absent.

### Review Finding 3: Release validation is an omitted direct consumer

- **Disposition:** accept; plan correction. `scripts/release.mjs` currently
  asserts automatic-selector prose at both distributable guide paths.
- **Correction:** explicitly move those ownership assertions to the new root
  canonical guides and update focused release tests without changing version
  selection behavior.

## Correction authority and return

The owner approved the exact relocation batch and instructed uninterrupted
progress through routine correction gates. Findings 1–3 refine that same
outcome, introduce no new external effect, preserve setup runtime behavior and
distribution membership, and return through Change Update to bounded Plan
Review. The broader operational-documentation-architecture improvement remains
unadopted.

## Change Update return evidence

- OpenSpec 1.8.0 reports two complete `MODIFIED` requirements at their exact
  accepted capability paths.
- Direct archive-applicability comparison preserves all six accepted
  toolkit-installation quickstart scenarios and both accepted
  release-readiness owner-guidance scenarios, while adding only the installed-
  reader stable-source cases required by the relocation.
- `skip_specs` is removed; proposal, design, tasks, both deltas, proof, risks,
  and consumer inventory are coherent. Strict selected-change validation and
  diff integrity pass.

## Bounded Plan Review result

- **Coverage:** bounded, context-integrated Stage 1. Only Findings 1–3 and
  their directly affected planning surfaces changed; the one-shot isolated
  reviewer was not redispatched.
- **Finding 1:** resolved. Two complete deltas now own the documentation path
  contract, and `skip_specs` is absent.
- **Finding 2:** resolved. The plan rejects hosted `main` as normative and
  requires canonical clone plus automatic stable annotated-tag resolution
  before opening the checked-out root guides.
- **Finding 3:** resolved. Release-selector validation and its focused tests
  are explicit implementation consumers and move their ownership assertions
  to root docs.
- Independent archive-applicability comparison again preserves all six prior
  toolkit-installation scenarios and both prior release-readiness scenarios;
  the added installed-reader scenarios express the accepted relocation.
- Strict OpenSpec validation and diff integrity pass. No blocking finding,
  unresolved choice, roadmap effect, or execution ambiguity remains.

## Acceptance preview

- Automated Evidence 1 will prove canonical ownership and every affected link.
- Automated Evidence 2 will prove setup runtime and distribution behavior stay
  stable while documentation-path contracts change as planned.
- Human Acceptance 1 remains an explicit post-delivery decision after the
  Fresh Reader exercises both source and installed-kit journeys.
- **Result:** stable and Apply-ready. Execution authority remains separate.

## Owner correction after first delivery

- **Direction:** the owner rejected separate distributable Getting Started and
  Toolkit Setup pages and rejected repeated setup instructions. They directed
  one focused install/upgrade page that refers to the canonical GitHub
  repository for instructions.
- **Stage 2 disposition:** accept as a plan correction within the same
  relocation outcome. Root ownership, setup behavior, authority, and
  no-roadmap result remain stable; installed topology and its accepted path
  contract change materially.
- **Correction:** retain one concise
  `.openspec-kit/docs/getting-started.md` GitHub repository pointer, remove
  `.openspec-kit/docs/toolkit-setup.md`, redirect consumers, prohibit repeated
  setup procedures in the installed page, update both deltas and focused
  tests, repeat the materially changed Fresh Reader journey, then return
  through bounded Plan Review and Change Execute to this Change Review.

## Owner-correction Plan Review result

- **Coverage:** bounded, context-integrated. The correction changes only the
  installed-document topology and directly dependent links, deltas, tests,
  evidence, and acceptance journey; root guide ownership and runtime contracts
  remain unchanged.
- Both `MODIFIED` requirements remain complete. Direct comparison preserves all
  prior runtime/pathway scenarios and replaces only the installed-reader
  routing result with the owner-selected one-page GitHub-repository pointer.
- The simpler alternative is now selected: one short installed page instead of
  two landing pages or duplicated acquisition instructions.
- Strict OpenSpec validation and diff integrity pass. No unresolved choice,
  roadmap effect, permission expansion, external write, or recovery change
  remains.
- **Result:** corrected plan is stable. The owner's correction authorizes the
  bounded execution and return to the originating Change Review.
