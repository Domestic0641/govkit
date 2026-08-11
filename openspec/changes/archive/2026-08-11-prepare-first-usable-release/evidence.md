# Execution evidence — prepare-first-usable-release

## Execution frame and baseline

- **Run:** `execute-prepare-first-usable-release-2026-08-10`.
- **Immutable reviewed-plan base:** `e147a3a`.
- **Mode and roadmap:** Roadmap-driven, item 11 “Prepare the first usable
  release.”
- **OpenSpec runtime:** exact `@fission-ai/openspec@1.8.0`; structured preflight
  passed with healthy Doctor, repo-local root, `spec-driven` schema, matching
  package templates, and Apply state `ready` at 0/39 on entry.
- **Overlap:** the earlier getting-started edit is inherited in the trusted
  base, was reconciled with the `0.3.0` identity, and receives proof only from
  this execution's checks. No unrelated working-tree path was present.

## Automated Evidence 1: strict OpenSpec baseline

- **Command:** `openspec validate --all --strict --json`.
- **Result:** Passed 15/15 targets: 14 accepted specifications and the one
  supported active change. Informational long-text notes are nonblocking.
- **Obsolete-plan check:** `openspec/changes/strengthen-project-exploration`
  is absent.
- **Limitation:** This proves only the recorded repository state.

## Automated Evidence 2–7: focused behavior and complete source suite

- **Focused fixture:** `tests/first-usable-release.test.mjs` proves the
  minimum-sufficiency hierarchy and distinct roadmap/initiation/review
  decisions; complete-pass/nonpromotion rules; BUILD/CHANGE versus OPERATE
  classification; privacy-bounded improvement capture; and consistent
  distribution/package identity.
- **Roadmap history:** the former 1,693-line active record is preserved as
  `roadmaps/reviews/archive/2026-08-10-v1-roadmap-review-through-item-11-activation.md`;
  `roadmaps/reviews/README.md` directly indexes it and the active record keeps
  the current item-11 baseline and checkpoint.
- **Bootstrap admission:** Toolkit Sync now uses absent read-only
  `osgk-bootstrap-admission-probe` with `--bootstrap --schema spec-driven` and
  never scaffolds it or depends on an archived maintenance change.
- **Complete command:** `node --test tests/*.test.mjs`.
- **Result:** Passed 77/77 tests, including OpenSpec bootstrap collision and
  unhealthy/error/runtime diagnostics, archive transaction safety,
  distribution, documentation, package construction, install, upgrade,
  already-current, cancellation, hostile Git state, and cleanup behavior.
- **Documentation and whitespace:** `git diff --check` passed. The
  `skill-creator` `quick_validate.py` check passed for
  `osgk-improvement-capture`.
- **Limitations:** The focused tests are deterministic structural/behavioral
  fixtures. They do not perform Human Acceptance or write GitHub issues.

## Prior Finance evidence mapping

- **Installation claim reused:**
  `openspec/changes/archive/2026-08-08-add-toolkit-installation/evidence.md`
  records Finance installation checkpoint `1339eda`, stable plan `e3b8cdc`,
  accepted reviewed delivery `9a501e9`, and final record correction `65964a1`.
  The current change does not alter clean-target classification, install
  mutation semantics, review authority, or those target results.
- **Recognized-current upgrade claim reused:**
  `openspec/changes/archive/2026-08-10-add-toolkit-upgrade/evidence.md` records
  the accepted Finance recognized-current upgrade and Human Acceptance 1–4.
  The current bootstrap-admission correction changes only source runtime
  admission and is covered by the source and disposable-package tests; it does
  not invalidate the accepted target upgrade result.
- **Repeated proof:** distribution inventory, delivered skill count,
  package/bootstrap admission, documentation, and disposable-package behavior
  are repeated because the new skill and probe invalidate those assumptions.
  No real Finance repository is accessed or mutated.

## Documentation Fresh-Reader Check 1

- **Profile/configuration:** `fresh-reader`; Codex harness; selected and
  requested `gpt-5.6-terra` with low reasoning from Producer
  `gpt-5.6-sol`/low. Actual model/reasoning was not exposed and remains
  unknown. Read-only restricted packet; no lifecycle review or acceptance.
- **FR-1 — moderate, accepted:** The project-local improvement stop lacked a
  concrete next route. The skill now links Governance's lifecycle-owner map.
- **FR-2 — low, accepted:** The release checklist could appear self-authorizing
  in isolation. Its opening now says it applies only within qualified Change
  Execute and grants no authority.
- **FR-3 — low, no change:** The packet intentionally omitted the referenced
  roadmap/action procedures, so it could establish only the broad
  BUILD/CHANGE route. Exact routing remains canonical in those directly linked
  owners; duplicating it in getting-started guidance would broaden that guide.
- **Result:** Purpose, authority, route, stop, next action, and non-goals were
  otherwise discoverable for compatible capture, unauthorized GitHub write,
  ordinary operation, contract-changing work, overbroad proposals, and release
  verification.
- **Limitations:** The reader did not inspect omitted action skills, OpenSpec
  artifacts, Git state, or execution/review records. Editorial evidence grants
  no approval and performs no Human Acceptance.

## Human Acceptance preparation

Human Acceptance remains pending until independent Change Review passes.

- **Human Acceptance 1:** In a separately authorized disposable Git project,
  the owner acts as decision-maker. Record the authority source and checkpoints;
  exercise Roadmap Develop over an overbroad proposal, Change Initiate's
  roadmap/standalone comparison, Plan Review's simpler alternative, and one
  informed standalone choice covering relationship, sequence, dependencies,
  overlap, divergence, risks, and omitted lifecycle effects. Expect required
  closure to remain and optional scope to be removed with one consolidated
  response. Safe alternatives: scripted read-only walkthrough, decline the
  bypass, retain the project for diagnosis, or reject acceptance. Cleanup is
  owned by the separately authorized disposable-project operator.
- **Human Acceptance 2:** Read and exercise accepted API/data/notification/output
  OPERATE cases and one contract-changing BUILD/CHANGE case under separately
  confirmed project authority. Expect classification to be clear and grant no
  authority. Safe alternative: stop for clarification or reject acceptance.
- **Human Acceptance 3:** Invoke the reviewed improvement skill with sanitized
  representative evidence and inspect its packet and handoff. Expect useful,
  copyable, correctly owned output with no file or issue write. Safe
  alternatives: redact more, omit unshareable evidence, retain locally, use
  manual copy, or decline submission.
- **Human Acceptance 4:** Locate the current baseline and one archived episode
  through the active record and archive index. Expect direct navigation and
  intact checkpoint meaning. Safe alternative: reject until navigation is
  corrected.
- **Human Acceptance 5:** Follow `docs/release-readiness.md` and getting-started
  commands against the exact reviewed identity. Expect one
  `@domestic0641/osgk@0.3.0` identity and no implied release effect. Safe
  alternative: stop and require corrected documentation or a rebuilt package.

## Publication and acceptance boundary

No Human Acceptance, GitHub write, tag, push, publication, deployment, release
automation, accepted-spec synchronization, archive, completion, or roadmap
transition occurred during execution. A later authorized release must rebuild
and revalidate from the final accepted/taggable commit; it must not publish the
source-ready test package.

## Automated Evidence 8: immutable package identity

- **Source-ready checkpoint:** `bec9952cda82f8134e502a108c02a32ecc26d82c`,
  tree `3a111506d99d273cc6c83d45e1fa0aab06fb5d48`.
- **Command:** `node .openspec-kit/bin/pack-osgk.mjs . <owned-output>`.
- **Package:** `@domestic0641/osgk@0.3.0`; tarball SHA-256
  `abbb67045a4f15dff20c17810ae7476b1ef4e4adbbfad235658182880579ac45`;
  size 3,916,491 bytes; compatibility revision `openspec-1.8-v1`; bundle
  SHA-256 `1644c9649c054d29516175573e66f4d1f6cdb8c63b13bad92c8dab402b10c41e`.
- **Verified refs:** `refs/osgk/source` at `bec9952c...` and predecessor
  `refs/osgk/predecessors/a893484a8bb4a88b427b722dde9ab64fd0b5aa12`.
- **Inventory/modes:** exact four package entries verified: package metadata,
  executable launcher, manifest, and source bundle. No source ref changed and
  no tag, push, publication, or deployment occurred.

## Automated Evidence 9: exact-package disposable installation

- **Tarball:** the exact Automated Evidence 8 artifact above.
- **Disposable baseline:** clean local Git project at checkpoint
  `b7222df80ecdb504394d36d1d34a6ab96da4bf91`, no remote.
- **Result:** the packaged command selected `install`, disclosed the exact
  routing structure and ten custom skills, required an explicit fixture
  approval, installed successfully, and produced clean checkpoint
  `7150b19da2e250c4f49cd3f7c808e96ce5d02781`.
- **Representative behavior:** the installed payload contains BUILD/CHANGE
  versus OPERATE classification, the distributed
  `osgk-improvement-capture` skill, official
  `Domestic0641/openspec-governance-kit` handoff, and explicit stop before
  disk or GitHub writes. The deterministic check inspected those returned
  packet/handoff contracts without GitHub access and made no owner lifecycle
  decision.
- **Cleanup:** the package output and disposable project were created under
  uniquely owned `/tmp/osgk-release-proof.*` and
  `/tmp/osgk-disposable-proof.*` roots. They were identity-checked and removed
  after proof; the real source and every external project remained unchanged.
- **Limitation:** deterministic package proof does not perform Human
  Acceptance 1–5 and does not authorize release effects.

## Final execution recheck and handoff packet

- Product-facing package metadata, getting-started guidance, kit README,
  distribution inventory, delivered skill inventory, release checklist, pack
  result, and disposable install agree on `@domestic0641/osgk@0.3.0` and source
  checkpoint `bec9952c...`.
- The package remains bound to `bec9952c...`, not to this post-package evidence
  successor. No tag, push, publication, or deployment occurred.
- Human Acceptance occurs only after independent Change Review and before
  explicit acceptance. Any separately authorized release action must rebuild
  and revalidate from the final accepted/taggable commit rather than publish
  the source-ready test package.

## Initial Change Review return

- **Preflight:** Automatic first-delivery entry; `new` coverage over the whole
  target; isolated read-only Stage 1.
- **Verification:** OpenSpec reports 39/39 and strict validation passes. Delta
  archive applicability is coherent: 16 ADDED requirements and 34 scenarios,
  no MODIFIED, REMOVED, or RENAMED operation, and `skip_specs` unset/false.
- **Result:** Corrections required. Review Findings 1, 2, 4, and 5 are exact
  within-plan delivery/proof corrections covered by existing execution
  authority and route as one consolidated Change Execute return. Review
  Finding 3 remains a separable roadmap-layer owner decision after that return.
- **Invalidated proof:** The `bec9952` green-suite claim and its package
  candidate are stale. OpenSpec validation, normative delta structure, prior
  Finance results, permission/nonpublication boundaries, and unaffected
  focused checks remain preserved.
- **Acceptance:** Human Acceptance remains closed; no result is inferred.

## Consolidated Execute correction after Change Review

- **Predecessor:** Review checkpoint `dcb78fe`.
- **Changed delivery surfaces:** conditional improvement-report destination;
  Toolkit Sync direct help; Toolkit Sync fixture inputs; representative release
  fixtures/data; mechanically corrected archive links; findings/evidence.
- **Automated Evidence 2–5:** Eleven versioned representative cases now produce
  observable roadmap/no-roadmap/bypass/stop, OPERATE/BUILD/CHANGE/authority,
  review nonpromotion, ownership, sanitization, conditional destination,
  limitation, and empty-side-effect results.
- **Automated Evidence 6:** Normalized full archived text, all headings,
  checkpoint examples, fixed archive links, index target, and current baseline
  are compared with immutable pre-migration checkpoint `e147a3a`.
- **Bootstrap:** The retired `sourceChange` caller/help surface is absent; the
  reserved probe remains the only source admission identity.
- **Newly exposed fixture timing:** One existing packaged recovery test needed
  a 30-second approval delay after payload growth. The test-only correction
  preserves the explicit interactive approval contract and closes the single
  allowed follow-up batch.
- **Commands/results:** Focused correction suite passed 20/20; packaged
  bootstrap suite passed 11/11; final complete source suite passed 80/80;
  `git diff --check` passed.
- **Invalidation:** Candidate/package identity at `bec9952` remains stale and
  must not be published. A replacement clean source-ready commit and exact
  package/disposable proof are required.
- **Preserved claims:** Strict OpenSpec validation, ADDED-only archive
  applicability, prior Finance evidence, no-write/privacy/permission
  boundaries, and pending Human Acceptance remain reliable.

## Replacement candidate and disposable proof

- **Replacement source-ready checkpoint:**
  `6f152f7cc2f54951a361677aa878e9055a2f7172`, tree
  `af6ababce2b11cc19e807be5fadb8dc66a7fbc76`.
- **Complete source gate:** 80/80 tests pass; strict OpenSpec validation and
  `git diff --check` pass. This supersedes the failed `bec9952` candidate.
- **Replacement package:** `@domestic0641/osgk@0.3.0`; tarball SHA-256
  `ea3dc36bc33a7cff2918b165c00a820173a36953adf8a6d4430852c856532d31`;
  size 3,924,702 bytes; compatibility revision `openspec-1.8-v1`; bundle
  SHA-256 `4b98f9b2d70ae4e97e362fb04373587860509d791049e769d271fc49c9bbc935`;
  exact source and predecessor refs/modes/inventory verified.
- **Replacement disposable proof:** Clean local baseline
  `b860e6a44135c4d98cd341564112c64fd2339e2c` installed successfully from that
  exact tarball at checkpoint `711e1b6540161f70b1a9a6a974a016f8bc1a165a`.
  The installed template conditions the official destination on supported Kit
  ownership, the installed skill retains its disk/GitHub stop, the target is
  clean, and no GitHub access or owner lifecycle decision occurred.
- **Cleanup:** Both uniquely owned replacement proof roots were type- and
  identity-checked and removed. No real target changed.
- **Binding:** The replacement package is bound only to `6f152f7...`; this
  post-package evidence successor does not relabel it. No tag, push,
  publication, or deployment occurred.

## Bounded Change Review verification

- **Target:** `6f152f7` plus post-package successor `97fddd8`.
- **Commands/results:** Fresh exact-version preflight passed; CLI progress is
  39/39; strict validation passes all 15 supported targets; ADDED-only delta
  applicability and unset/false `skip_specs` remain coherent; focused
  correction/package/bootstrap tests pass; `git diff --check` passes.
- **Resolution:** Review Findings 1, 2, 4, and 5 and the permitted newly exposed
  fixture-timing follow-up are resolved. Replacement package/disposable proof
  is internally consistent and bound to `6f152f7`.
- **Publication:** No local tag or remote-tracking ref contains the replacement
  candidate. This local check cannot prove every external system or unfetched
  ref, but no external action was authorized or performed in this run.
- **Remaining gate:** Review Finding 3 requires the owner's roadmap-layer
  `update now` or `defer/skip` decision before Change Review can become stable
  and present Human Acceptance 1–5.

## Mechanical lifecycle synchronization correction

- **Authority and plan:** The owner's 2026-08-10 `update now` and explicit
  phase-owned synchronization direction were recorded through roadmap
  checkpoint `5db4384`, Change Update checkpoint `ec253bd`, and stable bounded
  Plan Review checkpoint `ed88ee2`.
- **Implementation:** The roadmap standard now assigns unambiguous Initiate
  activation and Execute-to-Review pointer advancement to the causing phase.
  `osgk-change-execute` applies the roadmap-linked effect in the same delivery
  checkpoint, gives standalone changes no roadmap effect, and stops strategic
  or ambiguous transitions for Roadmap Develop.
- **Representative proof:** `node --test tests/first-usable-release.test.mjs`
  passed 9/9, including Initiate activation, Execute review-pointer
  advancement, standalone no-op, and ambiguous-transition stop fixtures.
- **Fresh-reader check:** An independent `fresh-reader` documentation pass
  found one high-confidence ambiguity in “only the selected item Active” and
  one low-severity preexisting-pointer ambiguity. Both were corrected to leave
  the selected item Active without changing any other item and to verify the
  target pointer. The reader then found ownership, same-checkpoint behavior,
  standalone exclusion, ambiguity routing, and prohibited effects clear. The
  check was documentation-only and did not substitute for behavioral proof or
  Change Review.
- **Broad proof:** OpenSpec 1.8.0 strict accepted-spec and active-change
  validation passed; the complete `node --test tests/*.test.mjs` source suite
  passed 81/81; `git diff --check` passed. Package and disposable-install
  replacement evidence follows from the immutable source-ready checkpoint.
- **Immutable replacement package:** Source-ready commit
  `bd2807e69ed564d5a33559f5f767229c63b2e14d`, tree
  `8042d6f9e24fc0cb2f97c0f5d87c38bcc1e8446e`; package
  `@domestic0641/osgk@0.3.0`, 3,934,595 bytes, tarball SHA-256
  `e1d81503cc6ee1f3bfa9e5a73698b6b6db525bc28163bdc34a7bbf6a9f0b9fb3`,
  bundle SHA-256
  `618cd9b64d82c416b15dd43b4afbb7fbaacf62d5a044ee95c32fa3da4e1402ce`,
  compatibility revision `openspec-1.8-v1`. The manifest's source and
  predecessor refs, inventory, limits, modes, and hashes verified during pack.
- **Exact-package disposable proof:** A clean local-only baseline
  `16fa980f9684c46ac097d13cb89aa2bfa4a106aa` installed successfully from that
  exact tarball at checkpoint `62f1eb023b4997d41188edc251793e38c43e2bee`.
  The result had exactly two commits, no remote, a clean worktree, and installed
  copies of the same-checkpoint, other-item-preservation, standalone no-op, and
  ambiguity-stop rules. No GitHub access or owner lifecycle decision occurred.
- **Cleanup and binding:** The two uniquely named package/target proof roots
  were checked as real directories, removed, and verified absent. The package
  remains bound only to `bd2807e`; this post-package evidence successor does
  not relabel it. This workflow performed no push, tag, publication,
  deployment, Human Acceptance, or completion; the concurrent remote fact
  observed during final review is recorded below.

## Final bounded Change Review verification

- **Target/result:** `bd2807e` plus `658e1b1`; Finding 3 is resolved and the
  reviewed delivery is stable with Human Acceptance 1–5 still pending.
- **Coverage:** Context-integrated bounded review inspected all six changed
  delivery surfaces and their roadmap, plan, package, and evidence
  dependencies. Focused 9/9 and complete 81/81 tests, strict validation, 42/42
  task completion, exact package identity, and disposable installation agree.
- **Concurrent remote fact:** At final review, `origin/main` contained
  `bd2807e` although this workflow performed no push; the evidence successor
  remained one local commit ahead. Local Git cannot attribute that remote
  update. No tag contained the candidate, and no tarball publication or
  deployment was performed or observed.

## Phase 1 documentation hardening execution

- **Authority and reviewed plan:** The owner's 2026-08-10 review feedback and
  attached “Phase 1 Handoff — V0.1 Documentation Release Hardening” were
  assessed in `3e26a1e`, incorporated through Change Update `7702a43`, and
  approved by bounded Plan Review at `fb1b03a`.
- **Governance and workflow placement:** Action classification now precedes
  governed-frame reconstruction and gives OPERATE an explicit exit. Roadmap
  qualification precedes Change Initiate's authority declaration; Plan Review
  sufficiency is a Stage 1 inspection; roadmap sufficiency and episode closure
  occur in their authoring and review-close steps; Execute chooses the minimum
  sufficient faithful implementation without re-scoping the reviewed plan;
  and Stage 2 distinguishes inactive deferral from separately authorized
  preservation without repeating convergence rules.
- **Improvement reporting:** The human guide now owns only trigger, result,
  privacy, no-write, and next-authorization orientation. The skill owns the
  procedure, the template owns the Kit packet shape, and qualification is
  Governance Kit-owned or project-owned with an unresolved stop. Project-owned
  or unresolved observations create no official Kit packet, future idea,
  roadmap item, change, file, or external write.
- **Installed documentation:** The kit README is an owner-action front door;
  Getting Started covers first installation, existing-roadmap work, and
  standalone change work; maintainer packaging remains in release readiness.
  Workflow inventory is structural rather than manually counted. The OpenSpec
  integration guide describes current generated-skill projection and omits
  future-installer and historical C01/C02 material. Reusable planning guidance
  no longer names the retired change.
- **Focused verification:** The affected behavior, documentation, integration,
  distribution, and review-selection set passes 24/24; strict validation of
  `prepare-first-usable-release` passes; managed `AGENTS.md` content is
  byte-identical to its template; and `git diff --check` passes.

### Documentation Fresh-Reader Check 2

- **Profile/configuration:** `fresh-reader`; internal Codex subagent. The
  actual model and reasoning settings were not independently exposed.
  Read-only whole-document review over the materially changed human and agent
  passages; no lifecycle review, implementation, testing, or acceptance.
- **FR2-1 — high confidence, accepted:** BUILD/CHANGE versus OPERATE was still
  classified after governed-frame reconstruction in full Governance. The
  classification and OPERATE exit now occur before frame discovery, and the
  managed kernel presents classification before frame preservation.
- **FR2-2 — medium confidence, accepted:** Shared boundary prose implied Plan
  Review owned objective-to-sequence judgment although Roadmap Develop Review
  owns that decision. The ownership statement now distinguishes roadmap
  objective-to-sequence review from Plan Review's parent-to-outcome,
  outcome-to-plan, roadmap-alignment, and simpler-alternative checks.
- **FR2-3 — medium confidence, accepted:** The improvement template still
  offered project-owned and unresolved classifications despite the narrowed
  Kit-packet route. The template is now Kit-only; project-owned and unresolved
  outcomes stop in the skill without producing the template.
- **FR2-4 — low confidence, accepted:** One OpenSpec integration paragraph had
  a sentence fragment caused by wrapping. The paragraph was repaired without
  changing its current-state meaning.
- **Result:** Representative OPERATE, multi-roadmap, Plan Review, Execute,
  project-owned improvement, unresolved improvement, and first-installation
  requests were otherwise understandable and correctly routed. No advisory
  comment remains undisposed.
- **Limitations:** The reader did not run commands, inspect package output,
  decide lifecycle acceptance, or prove external-state absence. Those claims
  require the execution and package gates below.

### Replacement source gate

- **Runtime:** Node `v22.22.2` and exact OpenSpec `1.8.0`.
- **Strict validation:** `openspec validate --specs --strict --json` passes all
  accepted specifications; `openspec validate --changes --strict --json`
  passes the one supported active change. Long-requirement notices are
  informational only.
- **Complete source suite:** `node --test tests/*.test.mjs` passes 82/82 in
  220,210 ms after the final fresh-reader corrections.
- **Other gates:** The retired `strengthen-project-exploration` change is
  absent and `git diff --check` passes. This invalidates all earlier package
  identities for release-candidate use and requires a replacement immutable
  source-ready checkpoint and exact-package disposable proof.

### Phase 1 replacement package and disposable proof

- **Immutable source-ready checkpoint:**
  `c06844ae578fef2366364979ca98a2911522735a`, tree
  `238b23ec714a69c69f278da72ee44da77ae5ea23`.
- **Package:** `@domestic0641/osgk@0.3.0`; 3,962,352 bytes; tarball SHA-256
  `99de2c5f2808398af564b6549b148c66fc1f9f647db18ea94019623efd3eaf3f`;
  bundle SHA-256
  `31f6cf278dcbb826852ca739cb9554ca19ed520606a4a879769a69dd8d61c014`;
  compatibility revision `openspec-1.8-v1`. Manifest source and predecessor
  refs, inventory, size limits, hashes, and modes verified during pack.
- **Exact-package disposable proof:** A clean local-only baseline
  `128c45ef6f071fbc57476c2bd17e8833874181ba` installed successfully from that
  exact tarball at checkpoint
  `739b8e90d37556be266a55012c609949f38cbf76`. The result has exactly two
  commits, no remote, a clean worktree, and installed copies of the early
  OPERATE exit, minimum-sufficient faithful Execute rule, binary improvement
  ownership gate, and three-path Getting Started guide.
- **Invalidated/preserved evidence:** Every earlier candidate package is stale
  for release use because distributed documentation and skills changed.
  Accepted OpenSpec behavior outside the bounded correction, prior Finance
  results, roadmap item identity/status/next action, permission and no-write
  boundaries, and pending Human Acceptance remain reliable. This replacement
  package is bound only to `c06844a`; the evidence successor does not relabel
  it.
- **Effects and limitations:** The proof used no GitHub access and made no
  roadmap decision, Human Acceptance decision, push, tag, publication, or
  deployment. The owned package and disposable target roots were verified and
  removed after evidence capture; no real target changed.

### Phase 1 bounded Change Review verification

- **Preflight:** Exact-version preflight passed with OpenSpec 1.8.0, healthy
  Doctor, repo-local `spec-driven` schema and package templates, and supported
  status/apply/archive diagnostics. Provenance is `automatic`; coverage is
  `bounded`; Stage 1 is context-integrated.
- **Completeness/correctness/coherence:** CLI progress is 48/48. The change has
  18 ADDED requirements and 41 scenarios across nine delta files, no MODIFIED,
  REMOVED, or RENAMED operation, and `skip_specs` remains unset/false. Every
  corrected requirement maps to the delivered governance, skill, standard,
  guide, template, or test surface; no design contradiction or pattern
  deviation was found.
- **Scoped commands/results:** The documentation, distribution, representative
  behavior, and review-selection set passes 24/24. Strict validation passes
  14/14 accepted specifications and 1/1 active change. `git diff --check`
  passes and the worktree was clean on review entry.
- **Roadmap alignment:** The canonical roadmap keeps item 11 Active and names
  completed execution, Change Review, and then Human Acceptance as the next
  route. The correction changes no objective, item identity, outcome,
  sequence, dependency, boundary, status, or lifecycle consequence.
- **Identity/effects:** Review covers source-ready `c06844a` and evidence
  successor `84ab032`; the package remains bound only to `c06844a`. No local
  tag contains that candidate. `origin/main` remained at `b3594fc` while the
  local branch was five commits ahead; this workflow performed no push,
  publication, or deployment and cannot prove unseen external state.
- **Result:** Feedback Items 1–10 are resolved with no new material finding or
  separately preservable opportunity. The delivery is stable and ready for
  Human Acceptance 1–5; review does not infer any acceptance result.

## Human correction routing after Phase 1 review

- **Entry/provenance:** Human Change Review feedback at reviewed checkpoint
  `fb909e6`. Exact OpenSpec 1.8.0 preflight passed with healthy Doctor,
  repo-local `spec-driven` schema/templates, and supported status/apply/archive
  diagnostics. CLI progress remains 48/48 and the worktree was clean.
- **Confirmed correction:** The owner approved routing the consolidated
  protected-meaning proposal and directed the dated improvement intake to
  deprecate the complete Future Ideas infrastructure. The retained
  multi-roadmap interpretation is supported-but-exceptional with ambiguity
  stopping for owner/Roadmap Develop resolution.
- **GitHub feasibility evidence:** GitHub supports repository content commits,
  topic branches, pull requests, fork-based pull requests, and protected-branch
  review. The planned Kit route is an exactly authorized branch/commit/push/
  draft-PR that adds a sanitized improvement folder; it excludes direct-main
  writes, issues, merge, roadmap activation, publication, and deployment.
- **Classification/route:** Strategic roadmap-and-plan correction. The exact
  authorized sequence is `Roadmap Develop -> Change Update -> Plan Review`,
  followed by owner review of the corrected-plan summary. Change Execute is
  explicitly unauthorized at this gate.
- **Invalidated evidence:** Improvement-capture behavior, Future Ideas
  distribution and roadmap references, protected-meaning authority routing,
  package acquisition/setup documentation, and affected terminology/proof are
  stale until corrected and revalidated. Unaffected installation/upgrade
  mechanics, package version, accepted Finance results, roadmap item status,
  and no-write/no-publication boundaries remain preserved.

## Owner-confirmed correction execution — prepackage evidence

- **Run/base:** `execute-prepare-first-usable-release-task12-2026-08-10` from
  stable Plan-Reviewed checkpoint
  `cf52db0a91bf0d8cbaa0653a7123d67dbbff9af2`; clean `main` on entry.
  OpenSpec 1.8.0 compatibility admission and Doctor health passed. Apply
  reported 48/56 complete before tasks 12.1–12.8.
- **Protected planning:** One canonical pre-write summary rule now owns the
  proposed/preserved meaning, governing objective, affected artifacts and
  consequences, and authorized sequence. Roadmap Develop, Change Initiate,
  and Change Update link it at their phase-specific write boundaries. Shared
  review protects broad feedback; feedback-derived Plan Review stops before
  Execute without exact sequence authority. Focused fixtures cover complete,
  incomplete, newly confirmed, and exact-prior-approval cases and prove that
  planning approval grants no implementation authority.
- **Improvement lifecycle:** Project and Kit opportunities now use dated
  `improvements/YYYY-MM-DD-<short-description>/` packets with required
  proposal/evidence, optional support brief/references, type and ownership,
  exact local-write approval, unresolved stop, intact archive/disposition, and
  nonpromotion. Kit transfer is separately previewed and authorized for an
  exact branch/commit/push/draft-PR, with fork fallback; GitHub Issues,
  direct-default-branch writes, merge, and real remote effects were not used.
- **Lossless migration:** Ten active idea packets map every former catalog
  entry. The complete former `roadmaps/future-ideas.md` and
  `roadmaps/future-ideas-brief.md` bytes are preserved under the dated
  migration packet, including its session-audit disposition and full research
  sections. Deterministic comparison with `cf52db0` passes before the active
  files and distributable template are removed. Accurate archived historical
  references remain unchanged.
- **Human setup and routing:** Guidance states that the agent classifies
  BUILD/CHANGE versus OPERATE, OPERATE creates no governed frame, and one
  change selects one exact roadmap/item even when independent objectives have
  independent active roadmaps. Getting Started gives a direct clean-source
  pack/verify path and copyable agent prompts for new-project, existing-project,
  and recognized-current upgrade routes. OpenSpec's human opening gives the
  exact prerequisite and actionable stop before maintainer mechanics.
- **Checkpoint integrity:** Operations owns the only checkpoint decision
  table. It distinguishes first creation, safe amendment, provisional narrated
  hashes, one consolidated unsafe successor, unsafe-successor stop, and the
  manual record-only exception. Change Update, Plan Review, and Change Review
  use thin local references; automatic Change Review amends review records into
  safe `execute:` work. No helper, wrapper, hook, controller, or executable
  enforcement was added. Structural checks prove instruction ownership and do
  not certify universal agent behavior.
- **Documentation Fresh-Reader Check 1:** Requested semantic profile
  `fresh-reader`, Codex harness, `gpt-5.6-terra` low, read-only and with no
  inherited conversation. Actual model/reasoning was not exposed and remains
  unknown. The reader reconstructed all compatible and incompatible routes
  correctly and found no authority or routing defect. Four low editorial
  comments were accepted: explicit later owner decision, advisory template
  preambles, condition-first exact-prior-Direction wording, and clearer
  V0.1/package-0.3.0 pairing. The reader inspected only the restricted packet,
  not lifecycle records or command behavior; this is advisory documentation
  evidence, not review or Human Acceptance.
- **Checks:** The focused documentation/distribution/behavior suite passes
  24/24; all six changed skill folders pass `quick_validate.py`; the complete
  supported `node --test tests/*.test.mjs` command passes; strict accepted-spec
  and active-change validation passes; the obsolete exploration change is
  absent; and `git diff --check` passes.
- **Invalidated/preserved claims:** Distributed skills, templates, guidance,
  and all earlier package identities are invalidated and require a replacement
  immutable package proof. The accepted Finance install/recognized-current
  results, package name/version, OpenSpec 1.8.0 contract, roadmap item 11
  identity/status, no-release/no-publication boundaries, and Human Acceptance
  1–5 pending state remain reliable.

## Owner-confirmed correction replacement package proof

- **Immutable source-ready checkpoint:**
  `c0852791b8bb3f7a8510714b300b4bab2b4979d0`, tree
  `607999ff643706f927f561a8d498692327a0a698`. This commit is not amended after
  the package depends on it.
- **Package command/result:** `node .openspec-kit/bin/pack-osgk.mjs .
  /tmp/osgk-task12-package.WMVOmq` produced and verified
  `@domestic0641/osgk@0.3.0`, 4,028,430 bytes, tarball SHA-256
  `a58604faa4b49d8881d570abfc1c6a317c2b0416faacd7c048573b0a6cd9a29c`,
  bundle SHA-256
  `b8a476b9b6f8da252a8d80f250cff5b81f1a03aa9ec0c86c5de722b2314feb41`,
  compatibility revision `openspec-1.8-v1`, exact four-file npm package
  inventory, source ref at `c085279`, and predecessor ref at `a893484`.
- **Interactive limitation:** A pseudo-terminal pipeline stopped before project
  creation with `ERR_USE_AFTER_CLOSE` because pre-supplied input closed before
  the interactive prompt. The target remained absent; no partial mutation
  occurred. This failed method is not credited as proof.
- **Exact-package disposable proof:** The exact tarball was extracted and its
  exported bootstrap engine ran with a deterministic interaction that returned
  `approve` separately at both required gates. The `create-and-install` route
  produced baseline `dd04ec76cea5c0e8a20ec38bb8497dcb3f9e5c98` and clean
  installation checkpoint `023122a67e1d950634d37d73ef4d206c57b413b2`, with
  no remote. Installed payload inspection confirmed the dated packet path,
  no-GitHub-Issue boundary, agent-owned classification, and canonical
  checkpoint table. Existing packaged CLI tests preserve the interactive
  launcher contract; this deterministic proof uses the same package verifier
  and mutation engine without a real remote or owner decision.
- **Cleanup:** The exact package and disposable proof roots were identity- and
  state-checked, then moved to the system trash with `gio trash`; their former
  `/tmp` paths are absent and the operation is recoverable until trash is
  emptied. No real project was touched.
- **Final effects:** No real GitHub branch, commit, push, draft PR, Issue,
  merge, Human Acceptance, tag, publication, deployment, accepted-spec sync,
  archive, completion, or release effect occurred. Human Acceptance 1–5 remain
  pending after independent Change Review. Any later authorized release must
  rebuild and revalidate from the final accepted/taggable commit rather than
  publish this source-ready test package.

## Final bounded Change Review verification for the owner-confirmed correction

- **Preflight:** The automatic review handoff was admitted as a bounded,
  context-integrated review. OpenSpec `1.8.0` Doctor, status, apply
  instructions, and archive instructions were healthy and compatible.
- **Checkpoint chain:** Plan-Reviewed base `cf52db0`; immutable package source
  `c085279`; safe, unpublished evidence/review successor. The source checkpoint
  remains immutable because the verified package manifest depends on it.
- **Plan and specification coverage:** All 56/56 tasks are complete. The
  applicable deltas contain 25 operations (24 `ADDED`, one `MODIFIED`) and 68
  scenarios. The five accepted governed-review scenarios remain present;
  `skip_specs` is unset, as required for this behavioral correction.
- **Automated verification:** The focused behavior/documentation/distribution
  suite passes 24/24; `node --test tests/*.test.mjs` passes; strict OpenSpec
  validation passes 15/15; all six changed skills pass `quick_validate.py`;
  and `git diff --check` passes.
- **Package and fresh-reader evidence:** The exact `@domestic0641/osgk@0.3.0`
  package hashes, four-file inventory, clean disposable installation, and
  cleanup remain as recorded above. The constrained fresh reader reconstructed
  every compatible and incompatible route without an authority or routing
  defect; its four low editorial comments were incorporated and revalidated.
- **Roadmap alignment:** V1 item 11 remains Active. The correction changes no
  strategic outcome, dependency, sequence, or acceptance boundary and creates
  no authority for another roadmap item.
- **External-effect audit:** No real remote write, GitHub Issue, branch, push,
  draft pull request, merge, accepted-spec sync, archive, tag, publication,
  deployment, release, completion, or Human Acceptance occurred.
- **Review conclusion:** No material or nonblocking finding remains. The
  delivery is stable and ready for Human Acceptance 1–5; those checks remain
  pending and acceptance must not be inferred.

## Qualified plan correction for flexible improvement proposals

- **Source/authority:** Human Change Review Feedback Items 18–24 followed by
  the owner's exact `approved` response to the canonical protected-meaning
  summary and `Change Update -> Plan Review -> return` sequence.
- **Admission:** OpenSpec `1.8.0` compatibility preflight passed with healthy
  Doctor, repository-local `spec-driven` status, complete schema-reported
  proposal/specs/design/tasks, and compatible Apply and Archive contracts.
- **Starting checkpoint:** Stable reviewed delivery
  `1b70629119ca90fedd0a8c112c7d329f334da2a0`, clean and unpublished. The
  preceding package remains bound only to immutable source `c085279`; this plan
  update does not relabel or reuse it as proof of the corrected delivery.
- **Qualified effect:** Correct the complete plan for inline-by-default
  evidence, optional split evidence, open-ended support, proportional ideation
  and recommendation, read-only Explore composition, duplicate enhancement,
  active-roadmap fit advice without promotion, bounded proposal-portfolio
  review, Change Initiate support reuse, migrated-packet enrichment, and
  checkpoint-table placement with an explicit package-dependency example.
- **Roadmap classification:** `no roadmap change`. V1 item 11 remains Active;
  objective, sequence, dependencies, boundaries, status, and acceptance remain
  unchanged.
- **Proof impact:** Improvement Capture, templates, migrated packets,
  Roadmap/Initiate proposal use, checkpoint placement, focused fixtures,
  package identity, disposable installation, documentation fresh-reader
  evidence, and Human Acceptance 3 are invalidated for the corrected delivery.
  Human Acceptance 1–5 remain pending. Unaffected accepted installation and
  upgrade claims may be reused only after execution maps their unchanged
  assumptions explicitly.
- **External effects:** This correction authorizes planning and review records
  only. It grants no implementation, GitHub write, acceptance, completion,
  archive, tag, publication, deployment, or release authority.
- **Update validation:** The corrected plan remains schema-complete with 56/64
  tasks complete and eight new execution tasks pending. OpenSpec `show
  --deltas-only` reports 25 operations (24 `ADDED`, one `MODIFIED`) and 76
  scenarios. Direct archive-applicability comparison confirms the sole
  `MODIFIED` governed-review requirement retains all five accepted scenarios
  and adds four coherent clarification scenarios. Strict validation passes
  15/15, the current focused regression suite passes 16/16, and `git diff
  --check` passes.
- **Correction packet:** Nine existing plan/review paths changed: proposal,
  design, tasks, four delta specifications, findings, and evidence. The plan
  preserves all other capabilities and proof obligations; it adds no new
  artifact path and leaves `skip_specs` unset because behavior changes remain
  specified by schema-reported deltas.
- **Bounded Plan Review correction:** Focused challenge found that the guide
  rename and multiple-roadmap-fit stop were implicit. The same safe Update run
  now names `.openspec-kit/docs/improvement-proposals.md`, requires direct-link
  correction, preserves the internal capability path, and stops ambiguous fit
  for owner/Roadmap Develop selection without promotion. This adds no roadmap
  or external effect and invalidates no additional proof class beyond those
  already listed.
- **Final Plan Review verification:** Automatic bounded, context-integrated
  Focused review compared the roadmap/owner objective-to-change-outcome and
  change-outcome-to-plan decisions with credible simpler complete alternatives.
  It rejected template-only correction as incomplete and preserved the simpler
  one-template, one-skill, no-automatic-promotion architecture. The plan is
  Apply-ready with 56/64 tasks complete and eight correction tasks pending.
  Delta inventory is 25 operations (24 `ADDED`, one `MODIFIED`) across 77
  scenarios; direct comparison confirms the sole modified requirement retains
  all five accepted scenarios. Strict OpenSpec validation passes 15/15, the
  current focused suite passes 16/16, and `git diff --check` passes. Human
  Acceptance 1–5 remain pending, with Human Acceptance 3 revised for the
  flexible proposal experience. No execution or external authority exists.

## Flexible improvement proposal execution — source-ready evidence

- **Admission and scope:** Owner direction `execute` admitted the stable
  Plan-Reviewed checkpoint `906aa7c9b6496eb95f97baae69171d2ab02ffeb8`
  for tasks 13.1–13.8. OpenSpec `1.8.0` preflight and Doctor passed. The
  delivery changed only the reviewed proposal, planning-reuse, migrated-packet,
  checkpoint-guidance, documentation, and focused-test surfaces.
- **Proposal experience:** The human guide is now
  `.openspec-kit/docs/improvement-proposals.md`. One flexible proposal keeps
  evidence inline by default, permits optional detailed evidence and an
  open-ended support brief, and scales from concise defect diagnosis to deeper
  research, brainstorming, architecture, and phasing. Improvement Capture may
  compose read-only Explore, enhances likely duplicates, assesses active-roadmap
  fit without promotion, and stops when several objectives credibly fit.
- **Planning reuse:** Roadmap Develop supports owner-bounded portfolio
  comparison before protected roadmap mutation. Change Initiate revalidates and
  reuses linked active or adopted archived proposal support while treating it
  as advisory rather than authority.
- **Migration preservation:** All ten migrated proposals now contain their short
  evidence directly. Five packet-local support briefs preserve the useful
  extended material for evaluated writing quality, enhanced project exploration,
  isolated workers, CLI assistance, and fast workflow. The two original
  migration reference files remain byte-identical to source checkpoint
  `cf52db0a91bf0d8cbaa0653a7123d67dbbff9af2`.
- **Checkpoint rule:** Operations selects its canonical decision-table action
  before the numbered procedure. The steps consume that selection, automatic
  review remains in the safe mutation commit, and a package manifest embedding
  its source hash is the explicit genuine dependency that permits one linked
  evidence/review successor. No helper, wrapper, hook, controller, or executable
  enforcement was added.
- **Fresh reader:** One read-only fresh reader was requested as
  `gpt-5.6-terra`, low reasoning; the harness did not expose a separate actual
  configuration value. It correctly reconstructed all seven requested routes
  and boundaries and found no material contradiction. Three nonblocking guide
  edits—visible read-only Explore limits, “handoff sequence” wording, and paragraph
  reflow—were incorporated before final validation.
- **Validation:** Focused behavior coverage passes 17/17; all three changed
  skills pass `quick_validate.py`; the complete source suite passes 89/89;
  strict OpenSpec validation passes 15/15; fresh Apply preflight is healthy;
  and `git diff --check` passes. Existing validator INFO notices about long
  accepted requirement text are unchanged and nonblocking.
- **Roadmap and external effects:** V1 item 11 remains Active with the existing
  `change-review prepare-first-usable-release` pointer; no strategic roadmap
  meaning changed. No GitHub write, Human Acceptance, completion, accepted-spec
  sync, archive, tag, publication, deployment, or release effect occurred.
- **Immutable source and package:** Source-ready commit
  `6ec45aa403f64f4e07c199a744b966936227e97c` has tree
  `6e7327a01f60aff31af5950f16d863b49c44de70`. The rebuilt
  `@domestic0641/osgk@0.3.0` tarball is 4,063,403 bytes with SHA-256
  `414019d2ca64b4e529dfc29244c0fe26a04018f73d4fce5fc61467d8ded6bc6e`;
  its source bundle SHA-256 is
  `4f2851c198593eff564825c8c5fb359a8995a408555a54e4136fcf42d60a4c25`.
  The four-file package and manifest bind that immutable source commit/tree and
  predecessor `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`.
- **Exact-package disposable proof:** The extracted package's exported bootstrap
  engine received separate `approve` responses at the create-project and
  apply-toolkit gates. The `create-and-install` route produced clean baseline
  `24c93f156e819a620d3c6e083c3cb8765bd803cc` and clean installation checkpoint
  `d73bfd38e582d072069701b884ef7683fce9ef02`, with no remote. Installed payload
  inspection confirmed the renamed guide, read-only Explore boundary, inline
  evidence default, handoff-sequence wording, and absence of the retired guide.
  The package and proof roots were identity-scoped and moved to system trash;
  their former paths are absent and recoverable until trash is emptied.
- **Evidence disposition:** Prior package hashes, installed-payload proof, and
  fresh-reader evidence invalidated by the correction are superseded by the
  records above. Existing unrelated installer/upgrade tests, privacy and effect
  gates, exact-version admission, and original migration-source bytes remain
  applicable and were revalidated by the complete suite. Any later authorized
  release must rebuild from the final accepted/taggable commit; this source-ready
  package is proof only and was not published.

## Final bounded Change Review — flexible improvement proposals

- **Preflight and checkpoint safety:** Exact OpenSpec `1.8.0` Review preflight,
  Doctor, Status, Apply instructions, and Archive instructions passed. Immutable
  source `6ec45aa` remains preserved because its package manifest depends on it.
  The unpublished dependency-free `HEAD` successor `16dc359` is scope-clean and
  safe for this automatic review amendment; no publishing ref contains either
  execution commit.
- **Independent verification:** Apply reports 64/64 tasks complete. Strict
  validation passes 15/15. The focused suite passes 17/17, all three changed
  skills pass structural validation, the complete suite passes 89/89, and
  `git diff --check` passes. The package hashes, clean disposable installation,
  fresh-reader result, migration-byte preservation, and external-effect audit
  remain reliable as recorded above.
- **Archive applicability:** `show --deltas-only` reports 25 operations—24
  `ADDED` and one `MODIFIED`—and 77 scenarios. Direct comparison of the sole
  modified governed-review requirement confirms all five accepted scenarios
  remain present; the additions express the reviewed checkpoint clarifications.
- **Review conclusion:** Context-integrated bounded Verification found no
  unresolved material or nonblocking item. Delivery is stable and ready only
  for Human Acceptance 1–5. No Human Acceptance, completion, accepted-spec sync,
  archive, GitHub write, tag, publication, deployment, or release occurred.

## Human Acceptance 1 — passed

- **Owner result:** The owner explicitly replied `pass` after reviewing the
  completed Human Acceptance 1 walkthrough and the agent's evidence-based pass
  recommendation. Acceptance was not inferred from automated proof.
- **Reviewed identity:** Governance Kit package source
  `6ec45aa403f64f4e07c199a744b966936227e97c`; accepted delivery/review
  successor based on `81bb996`; disposable project rooted at
  `/tmp/osgk-ha1.bokbh5/project` with no remote.
- **Disposable checkpoints:** Baseline
  `b6b5996e2ad8d1482963c0d29107ff9aef3635cb`; package installation
  `c7666ae7a5671a2c0faf4edfe1d5286f597cf481`; stable roadmap
  `0ac303fb53c82228afd0b3635dbea1710a227185`; stable consolidated
  Initiate/Plan Review/Change Update result
  `4a73a44d08ff205abd9ab536d0f4ce9e3f4c8324`.
- **Observed result:** The overbroad household-finance request became one
  minimum-sufficient three-item roadmap. Required dependency closure,
  validation, documentation, transparency, and proof remained; unsupported
  optional features did not self-promote. The owner confirmed protected roadmap
  and change meaning separately, received and approved one informed standalone
  bypass disclosure, and the Ready roadmap item received no activation, pointer,
  completion, or successor effect.
- **Review and correction behavior:** Isolated Plan Review returned one
  consolidated three-warning batch. After the owner approved the exact protected
  correction, Change Update and bounded recheck amended the same `initiate:`
  checkpoint through stability. The final plan has five added requirements,
  twelve scenarios, nine pending implementation tasks, strict validation success,
  a clean worktree, and no implementation or remote effect.
- **Limitations and cleanup:** This acceptance proves scope discipline and
  decision usability for the exercised disposable workflow; it does not accept
  product implementation or Human Acceptance 2–5. The project, failed
  fail-closed source-copy attempt, exact package, and detached source worktree
  remain under `/tmp/osgk-ha1.bokbh5` for owner inspection. Cleanup remains
  separately owner-controlled and has not occurred.

## Human Acceptance 2 — passed

- **Owner result:** The owner explicitly replied `pass` after classifying and
  discussing three representative requests. Acceptance was not inferred.
- **Observed classifications:** Using an accepted CSV-summary command with an
  authorized local file was correctly classified `OPERATE`. Extending the
  accepted contract to OFX and direct bank synchronization was correctly
  classified `BUILD/CHANGE`. Sending through an accepted notification
  capability was clarified as `OPERATE`, followed by a stop because recipient
  and sending authority were missing.
- **Owner-visible result:** The walkthrough established the two independent
  decisions: work classification determines whether governance applies, while
  project authority and safety determine whether an operational action may
  proceed. OPERATE creates no governed phase and grants no permission.
- **Limitation:** The initial Case C answer choices compressed classification
  and authority into one list, which made the combined result unnecessarily
  ambiguous. The distinction was restated explicitly and the owner then passed
  the acceptance check; no underlying documentation or behavior correction was
  requested.
- **Effects:** No API call, data mutation, notification, contract change,
  implementation, roadmap mutation, or external effect occurred. Human
  Acceptance 3–5 remain pending.

## Human Acceptance 3 — passed

- **Owner result:** The owner explicitly replied `pass` after exercising the
  flexible Improvement Capture experience for project- and Governance
  Kit-owned opportunities. Acceptance was not inferred from packet creation,
  roadmap handling, GitHub state, or automated proof.
- **Project-owned defect:** The disposable project captured a concise README
  orientation defect as an active proposal after duplicate and roadmap-fit
  assessment. It remains active and uncommitted at
  `improvements/2026-08-11-project-readme-orientation/improvement.md` in the
  retained no-remote project.
- **Project-owned capability:** A deeper explainable-merchant-rules proposal
  preserved open-ended research and design thinking in a support brief. After
  separate exact roadmap authority, Roadmap Develop adopted the opportunity,
  kept the packet intact under `improvements/archive/`, added its disposition,
  refined roadmap item 2 without activating it, ran the automatic roadmap
  review, and checkpointed the result at `551aa0d`.
- **Governance Kit route:** The owner supplied and approved a post-launch
  documentation-architecture handoff. Duplicate assessment distinguished it
  from existing writing-quality, review-context, and capture-mechanics
  proposals. The exact local packet was approved before writing; the proposal
  explicitly prevents Fresh Reader from demanding duplicated definitions of
  upstream-owned concepts when sufficient local orientation and a canonical
  route exist. A second exact remote preview and authorization produced only
  draft PR `Domestic0641/openspec-governance-kit#2` on branch
  `agent/documentation-architecture-management` at packet-only commit
  `0a6d67a12073d96231dd7e81c8ac9e1392985ae6`. The support brief matches the
  approved handoff at SHA-256
  `a42c6373ec84bc55a3a6f0e51bb32eab43a643df75713114a3756a09ed13686a`.
- **Permission and cleanup:** Local write, roadmap adoption, branch, commit,
  push, draft PR, and recoverable cleanup each followed their applicable exact
  approval boundary. No GitHub Issue, default-branch push, merge, change
  initiation, implementation, publication, deployment, or release occurred.
  The untracked local Kit packet was moved to system trash only after separate
  approval; draft PR 2 retains both files. Human Acceptance 4–5 remain pending.

## Human Acceptance 4 — passed

- **Owner result:** The owner explicitly replied `pass` after locating the
  archived items and considering the current Human Acceptance 4 navigation
  test. Acceptance was not inferred from the records or links.
- **Observation:** The owner questioned whether a human would ordinarily read
  a complete roadmap review record. The agent assessed that such records are
  primarily durable agent context and optional human audit material, and
  proposed—but did not apply—a more progressively disclosed agent-summary
  version of the test.
- **Disposition:** The owner chose to pass the existing acceptance check rather
  than authorize a protected-meaning correction. The current acceptance
  criterion and reviewed delivery therefore remain unchanged.
- **Effects:** No documentation, roadmap, review record, archive, proposal,
  remote, or lifecycle mutation resulted from the observation. Human
  Acceptance 5 remains pending.

## Human Acceptance 5 — waived

- **Owner override:** On 2026-08-11 the Governance owner stated, `i will waive
  teh final human acceptance . want to wrap up this change and coniser a future
  change for streamlined packaging an install process.` This exact override
  waives Human Acceptance 5 for `prepare-first-usable-release` so the reviewed
  delivery may proceed to completion; it does not waive automated validation,
  completion guards, or any release permission.
- **Known limitation and risk:** No final human walkthrough confirms that a Kit
  maintainer can follow the current release-readiness and Getting Started
  package-build instructions against the reviewed identity. Automated package,
  documentation, installation, and identity evidence remains available, but
  it cannot establish that final owner-visible usability claim. This result is
  `waived`, not `passed`.
- **Future opportunity:** Streamlined single-command packaging and installation
  remains possible future work. It is not part of this accepted change and has
  no proposal, roadmap, planning, implementation, tag, publication, or release
  authority from this waiver.

## Explicit post-review acceptance

- **Owner decision:** The same instruction to `wrap up this change`, after
  Human Acceptance 1–4 passed and Human Acceptance 5 was explicitly waived,
  accepts the reviewed delivery for Change Complete.
- **Boundary:** Acceptance authorizes guarded specification synchronization,
  change archive, exact roadmap lifecycle effects, completion evidence, and a
  local completion checkpoint only. It does not authorize a successor change,
  packaging automation, tag, push, GitHub Release, registry publication,
  deployment, or release.

## Change Complete — synchronized and archived

- **Authority and guard:** The owner explicitly waived Human Acceptance 5,
  accepted the reviewed delivery, and directed the agent to `wrap up this
  change`. The waiver risk is recorded above and was not treated as a pass.
  Exact OpenSpec 1.8.0 compatibility preflight returned `ready`; Status reported
  complete planning; Apply instructions reported 64/64 tasks complete; all
  Automated Evidence labels and Human Acceptance 1–5 have honest terminal
  results; and the worktree entered completion clean at accepted checkpoint
  `f615481febffc3ee1f68ef4e7d45a6ff2ede79cb`.
- **Delta applicability:** OpenSpec Show reported 25 operations: 24 `ADDED`, one
  `MODIFIED`, no removals, and no renames. Direct comparison of the sole
  modified `One governed workflow run finalizes one durable commit`
  requirement confirmed that all five accepted scenarios remain and the delta
  adds the reviewed checkpoint cases without scenario loss.
- **Archive transaction:** One
  `openspec archive prepare-first-usable-release --json --yes` invocation
  succeeded without warnings. It synchronized 24 added and one modified
  requirement and moved the active change intact to
  `openspec/changes/archive/2026-08-11-prepare-first-usable-release/`. The active
  path is absent.
- **Accepted capabilities:** Synchronization updated `change-execution`,
  `change-initiation`, `distribution-boundary`, `governed-review`,
  `governed-work`, `improvement-reporting`, `plan-review`,
  `release-readiness`, and `roadmap-development`. Strict validation passes all
  16 accepted specifications; there are zero active changes.
- **Roadmap effect:** V1 item 11 is Done and the final objective is recorded as
  realized. With no successor inferred or started, the roadmap, support brief,
  flowchart, and final review record moved together under
  `roadmaps/archive/2026-08-11-openspec-governance-kit-v1/`. Project-owned
  indexes and inbound links now route to the archived final sources. Historical
  review prose remains preserved; only actual destinations and the
  completion-aware validation locator changed.
- **Validation:** The focused documentation, distribution, release, and
  preservation suite passes 25/25. The complete supported
  `node --test tests/*.test.mjs` command exits successfully. Strict accepted-spec
  and active-change validation passes, active/archive absence and presence
  checks pass, and `git diff --check` passes.
- **Effects and limitations:** Completion creates one local `complete:`
  checkpoint. It creates no successor proposal or change, packaging or install
  automation, tag, push, merge, GitHub Release, registry publication,
  deployment, or product release. Draft PR 2 remains a separate unmerged
  advisory improvement proposal. The waived HA5 maintainer-usability limitation
  remains; future streamlined packaging and installation requires separately
  qualified scope and authority.
