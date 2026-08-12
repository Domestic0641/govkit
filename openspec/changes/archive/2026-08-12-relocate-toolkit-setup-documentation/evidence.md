# Delivery evidence: relocate toolkit setup documentation

## Delivery boundary

- Stable reviewed-plan checkpoint: `4512704`.
- Standalone change; no roadmap effect. Concurrent improvement and change work
  is outside this delivery's paths and evidence.
- Root `docs/getting-started.md` and `docs/toolkit-setup.md` now own the
  complete procedures. The two distributable paths remain thin stable-release
  acquisition and safe-stop entry points.
- Setup runtime, permissions, distribution membership, release arithmetic,
  and recovery behavior are unchanged. Only documentation ownership, links,
  accepted path contracts, and release documentation-owner validation change.

## Automated Evidence 1: Canonical ownership and links are coherent — passed

- **Content-preservation command:** a read-only Node script loaded each old
  guide from `git show 4512704:<old-path>`, loaded its new root file, and
  compared every level 1–3 heading and fenced `sh` block exactly.
- Exact comparison with checkpoint `4512704` proves the moved Getting Started
  guide retains all 7 headings and 6 shell blocks; Toolkit Setup retains all 8
  headings and its shell block.
- **Relative-link command:** a read-only Node script extracted Markdown links
  from `README.md`, `docs/README.md`, both root guides, Kit README, both thin
  installed pages, OpenSpec integration, and Toolkit Sync; it resolved every
  non-fragment, non-external destination from its containing directory.
- **Relative-link result:** all relative Markdown links in the nine affected
  documents resolve.
- Root README and `docs/README.md` link to the complete root guides. Kit README,
  OpenSpec integration, and Toolkit Sync route installed readers through the
  thin local entry points to an exact stable source checkout.
- **Focused command:**
  `node --test tests/toolkit-documentation.test.mjs tests/openspec-documentation.test.mjs tests/distribution-boundary.test.mjs`.
- Focused documentation, OpenSpec-documentation, and distribution-boundary
  tests pass 9/9 in 212 ms. They enforce one complete root owner, thin
  installed pages, stable-tag acquisition, no normative hosted `main` link,
  and the intended consumer relationships.

## Automated Evidence 2: Setup contracts remain unchanged — passed

- **Release-selector command:**
  `node --test --test-name-pattern='source-facing setup documents retain automatic release selection|documented selector chooses the highest stable annotated tag automatically' tests/release-command.test.mjs`.
- Focused release-selector cases pass 2/2 in 162 ms. Release validation now
  reads the automatic selector from the two root canonical guides; its
  stable-tag selection behavior is unchanged.
- **Toolkit Sync command:** `node --test tests/toolkit-sync.test.mjs`.
- Toolkit Sync passes 8/8 in 7.15 seconds, covering canonical identity,
  classifier behavior, public plans, containment, install/upgrade/current,
  worktree, predecessor evidence, drift, callbacks, and partial failure.
- **Validation commands:**
  `openspec validate relocate-toolkit-setup-documentation --strict`,
  `git diff --check`, and review readback
  `git diff --check 41c7773^ 41c7773`.
- **Validation result:** strict selected-change validation and both working-
  tree and delivery-commit diff integrity pass.
- **Limitations:** hosted Markdown rendering and live canonical network cloning
  were not exercised. The broad suite was not run because affected behavior is
  covered by the focused tests and the owner previously required proportional
  fast proof.

## Writing evaluation and Fresh Reader

- In-context editorial pass kept the full root procedures byte-equivalent in
  headings and shell blocks, reduced installed copies to pre-action context,
  and kept each actor, action, stop, destination, and next step explicit.
- **Dispatch reason and stable basis:** the stable delivery at `41c7773`
  materially rewrites owner guidance and creates a bounded journey across
  source and installed entry points, triggering one Fresh Reader after the
  in-context pass and focused checks were green.
- **Audience and tasks:** (1) a source-repository reader wants to create,
  install, upgrade, or troubleshoot; (2) an installed-project reader wants to
  install elsewhere, upgrade, or troubleshoot without a source checkout.
- **Restricted packet:** `README.md`, `docs/README.md`,
  `docs/getting-started.md`, `docs/toolkit-setup.md`,
  `.openspec-kit/README.md`, `.openspec-kit/docs/getting-started.md`, and
  `.openspec-kit/docs/toolkit-setup.md`.
- **Risk-specific questions:** where each reader starts; the exact stable-
  source steps; which complete guide owns each task; whether moving `main` is
  ever normative; the safe action when canonical source is unavailable; and
  whether any link is dead-ended, confusing, or needlessly duplicates the
  complete procedure.
- Fresh Reader profile: producer Codex `gpt-5.6-sol` low; selected/requested
  reader `gpt-5.6-terra` low; harness Codex internal subagent; actual
  configuration was not exposed. One context-isolated read-only reader
  inspected only the seven named documents; no fallback or override was used.
- Result: no material findings. The reader correctly located both root owners,
  followed installed guidance through canonical clone and stable-tag
  resolution, confirmed `main` is never normative, identified the safe stop,
  and found the repeated acquisition commands necessary rather than duplicate
  complete guidance.
- **Disposition and resulting action:** no comment required an edit; all
  observations support the delivered organization. The reader did not overlap
  concurrent work because its packet was read-only and restricted to delivery
  paths.
- **Rerun decision:** not rerun; no post-reader document mutation changed its
  passages, journey, risks, or conclusions.
- **Limitations:** elapsed effort and actual model configuration were not
  exposed. The reader did not validate commands, hosted rendering, network
  access, or runtime; focused tests and direct comparison provide separate
  local evidence.

## Independent Change Review

- Profile: `stage-1-reviewer`; automatic new-coverage Focused review of
  delivery `41c7773`. Producer Codex `gpt-5.6-sol` low; selected/requested
  reviewer `gpt-5.6-sol` medium; actual configuration was not exposed.
- The reviewer independently reproduced 9/9 documentation checks, 2/2 release-
  selector checks, 8/8 Toolkit Sync checks, strict validation, commit-scoped
  diff integrity, preserved headings/shell blocks, and zero broken relative
  links across the nine documentation surfaces.
- No content, delta-applicability, scope, stable-tag, ownership, Toolkit Sync,
  release-validation, or simpler-alternative defect was found. Review Findings
  1–2 concern only missing durable evidence detail and are corrected in this
  record without changing delivery.
- Review limitations: hosted rendering, live canonical network behavior, and
  Human Acceptance 1 remain unobserved.

## Human Acceptance 1: Readers can find the right setup instructions — passed

- **Owner decision:** `pass`, supplied after stable bounded Change Review.
- **Accepted observation:** source-repository readers reach the complete root
  guides, while installed-project readers reach one concise local page that
  points to the canonical GitHub repository without repeating the procedure.
- **Result:** ownership is clear, required local context is retained, and the
  accepted journey has no unnecessary distributable duplication.

## Owner-directed installed-document simplification

- The owner rejected two distributable landing pages and repeated clone/tag
  instructions. The corrected delivery keeps only
  `.openspec-kit/docs/getting-started.md`, a short install/upgrade page linking
  to `https://github.com/Domestic0641/openspec-governance-kit`, and removes
  `.openspec-kit/docs/toolkit-setup.md`.
- The remaining installed page contains no `git clone`, `git checkout`,
  `for-each-ref`, pathway, qualification, or recovery procedure. Kit README,
  OpenSpec integration, and Toolkit Sync route through that one page; direct
  search finds no consumer of the removed path.
- Focused documentation/OpenSpec/distribution command passes 9/9 in 212 ms;
  focused release-selector command passes 2/2 in 161 ms; Toolkit Sync passes
  8/8 in 6.73 seconds. Strict selected-change validation and diff integrity
  pass.
- The root guides are unchanged by this correction, so their previously proven
  15 headings and 7 shell blocks remain valid.

### Repeated Fresh Reader

- **Reason:** the installed journey and restricted packet changed materially,
  requiring a repeat under the documentation standard.
- **Packet:** `README.md`, `docs/README.md`, `docs/getting-started.md`,
  `docs/toolkit-setup.md`, `.openspec-kit/README.md`, and
  `.openspec-kit/docs/getting-started.md`; the removed installed Toolkit Setup
  path was explicitly disclosed as absent.
- **Questions:** can source readers find both complete root guides; do installed
  readers see exactly one focused page and understand that the canonical
  GitHub repository owns current instructions; is any procedure duplicated or
  local second reference implied?
- **Profile:** producer Codex `gpt-5.6-sol` low; selected/requested reader
  `gpt-5.6-terra` low through the Codex internal subagent harness; actual
  configuration was not exposed; no fallback or override.
- **Result/disposition:** no material findings. The reader followed root README
  to complete setup and troubleshooting, found exactly one installed pointer,
  and confirmed it contains no duplicated commands or second local reference.
  No edit resulted.
- **Overlap/rerun:** read-only restricted packet did not overlap concurrent
  work. No rerun is needed unless these six passages or their journey changes
  again.
- **Limitation:** the reader did not validate the external GitHub destination
  or inspect other linked documents; deterministic tests and direct inspection
  cover the local repository relationships.

## Bounded correction Change Review

- **Preflight:** automatic return from Execute checkpoint `cac059c`; bounded
  coverage of the installed install/upgrade page, its direct consumers, the
  removed second page, focused documentation proof, and delivery records.
- **Automated Evidence:** documentation, OpenSpec-integration, and distribution
  checks pass 9/9 in 220 ms; root release-selector checks pass 2/2 in 171 ms;
  Toolkit Sync checks pass 8/8 in 6.84 seconds. Strict selected-change
  validation, direct removed-link search, and diff integrity pass.
- **Archive applicability:** both modified delta requirements preserve their
  full runtime scenarios and change only the installed-reader topology. The
  delivery exactly implements the new single-page/no-duplication scenarios;
  no accepted scenario is lost or weakened.
- **Stage 1 and Stage 2:** context-integrated inspection found no delivery,
  scope, evidence, specification, or roadmap defect. Feedback Item 1 is fully
  resolved. The correction is stable and Human Acceptance 1 remains pending.
- **Limitations:** hosted GitHub rendering and external network availability
  were not exercised. The canonical link is asserted exactly and the repeated
  Fresh Reader independently found no local navigation ambiguity.

## Completion

- Human Acceptance 1 passed through the owner's exact `pass` response after
  stable bounded Change Review.
- `openspec archive relocate-toolkit-setup-documentation --json --yes`
  succeeded on its first and only invocation with no warnings. It modified the
  accepted `toolkit-installation` and `release-readiness` capabilities and
  archived the change as
  `2026-08-12-relocate-toolkit-setup-documentation`.
- No capability was added, removed, renamed, or retired. No roadmap or archive-
  link effect applies.
