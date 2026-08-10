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
