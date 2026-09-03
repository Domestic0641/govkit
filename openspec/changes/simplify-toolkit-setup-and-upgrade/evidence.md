# Change Review Evidence

## Preflight

- **Entry:** Automatic handoff from completed Change Execute.
- **Target:** Standalone change `simplify-toolkit-setup-and-upgrade`.
- **Review baseline:** Published execution checkpoint `5c9e81c` and its stable
  reviewed plan.
- **Delivery checkpoint:** `c108ae3`, an unpublished consolidated successor.
- **Coverage:** Bounded. The four changed paths and their direct effects are
  known; protected plan meaning, release authority, and earlier Linux evidence
  are unchanged.
- **Stage 1 mode:** Context-integrated. The return contains only Windows-driven
  implementation corrections and dependent proof.
- **Evidence dependencies:** Native Windows runtime versions, the 13 focused
  tests, two deterministic candidate builds, the unchanged plan and deltas,
  and the clean checkpoint diff.
- **Limitations:** No release, remote branch, pull request, repository setting,
  immutable publication, or external target was changed. Human Acceptance 1–3
  remains unperformed.

## Verification report

| Dimension | Result |
| --- | --- |
| Completeness | Pass — OpenSpec reports 47 of 47 nested tasks complete. |
| Correctness | Pass — the Windows corrections satisfy deterministic packaging, contained Git, exact staging, compatibility, and platform-journey requirements. |
| Coherence | Pass — the small Node updater and bundle builder remain the single reviewed architecture; no retired history or credential machinery returned. |

Stage 1 found no critical issue, warning, or suggestion. The exact focused
command passed 13 of 13 tests without skips in 20.58 seconds after the first
bounded correction, and in 17.12 seconds after final archive correction.
Recognition completed in about 17 milliseconds. The platform journey completed
in about 6.75 seconds and exercised committed-base worktree preparation,
project-owned dirt preservation, managed-state refusal, and exact staging.

Two clean-source builds produced the same 31-manifest archive, bundle SHA-256
`e86d197fdbefca5547f22a72a943721054d580411e6af957d39642ae50fd283c`,
and manifest SHA-256
`e71cfb1d5f2fb6e05202702879aa8a944a51d3f5e7a978c4dae46d37f7642f09`.
This supports deterministic native Windows construction within the tested Node
24.20.0, Git for Windows 2.55.0, bsdtar 3.8.4, and Windows 11 Pro build 26100
conditions. It does not establish immutable release publication.

## Delta archive applicability

OpenSpec 1.8.0 reported 61 changed requirements across the five delta
capabilities: 20 explicit additions and 41 explicit removals, with no partial
`MODIFIED` operation. Direct comparison with the accepted specifications
confirms that each displaced source-checkout, historical-state, active-branch,
or old release requirement has an explicit removal reason and migration to the
new bundle, state, transformation, or proportional evidence contract. The
Windows correction changed no delta, accepted requirement, or scenario. Strict
validation passed, so the prior applicability result remains supported.

## Stage 2 disposition and acceptance status

Stage 2 accepts the bounded delivery with no correction. The initial native
failures were resolved at their owning boundaries without changing the stable
plan: tag availability was repaired by read-only fetch, contained Git now owns
an explicit platform line-ending policy, exact staging uses normalized staged
paths, compatibility generation avoids redundant Git startup, and deterministic
tar content is compressed through Node with a zero timestamp.

The delivery is implementation-complete and technically review-stable. It is
not acceptance-ready for Change Complete until the owner explicitly performs
or accepts Human Acceptance 1–3 from `implementation-evidence.md`. Publication
and repository-setting effects remain separately governed.
