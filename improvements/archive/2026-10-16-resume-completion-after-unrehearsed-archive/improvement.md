# Resume completion after an unrehearsed archive result

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, release, publication, or other lifecycle authority.

- **Title:** Resume completion after an unrehearsed archive result
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Priority:** medium
- **Status:** `active`

## Observation and desired outcome

Change Complete stopped after the real OpenSpec archive because its output
differed from the archive rehearsal. Governance then refused to reframe the
archived change (`archived-target-requires-owning-route`), so no governed
route could finish completion; the owner had to approve DIRECT recovery.

The earlier fix, `recover-interrupted-change-completion` (adopting
`improvements/archive/2026-10-14-recover-completion-after-archive-whitespace-failure/`),
kept the archived-target refusal and moved failable checks before the real
archive. That design assumes the rehearsal predicts the real archive exactly.
This incident shows the assumption can fail.

Desired outcome: the real archive cannot silently diverge from its
rehearsal, a divergence is named as such, and a narrow governed route can
finish an archived-but-unintegrated completion with meaning-preserving
corrections only.

## Current understanding and evidence

Change `report-governance-reset-on-kit-source-change`, accepted A `5990f6bd`,
target T `920d3ce6` (2026-10-16):

- Rehearsal (`openspec-archive-rehearsal.mjs`) resolves the pinned runtime
  (1.14.1) directly and passed with clean whitespace.
- The Completion skill (step 6) invokes bare `openspec archive`. It ran in a
  Codex session, which lacks the Pi Bash runtime guard (`BASH_ENV` /
  `bash-init.sh`), so bare `openspec` resolved to global 1.8.0.
- Disposable reproductions from A: 1.8.0 matched the committed spec byte for
  byte (two blank lines removed near the top, one surplus at EOF); 1.14.1
  matched the clean rehearsal.
- The final whitespace guard stopped correctly. Recovery was owner-approved
  DIRECT: commit `3d0cd918`, merged as `7400df17`.

Codex is not a supported harness for this repository; the trigger was
incidental, but the missing recovery route and unchecked rehearsal/real
equivalence are general.

## Recommendations (advisory)

1. Invoke the real archive through the same pinned entry as rehearsal
   (`node .openspec-kit/bin/openspec-native.mjs archive ...`).
2. After the real archive, compare synchronized spec bytes with the
   rehearsal's and report a mismatch as an archive divergence, not a
   whitespace failure.
3. Provide a narrow governed resumption for an archived, accepted,
   unintegrated change, limited to meaning-preserving corrections and
   integration, without reopening acceptance or re-archiving.

## Boundaries

Codex runtime routing, global OpenSpec installation and generated
`openspec-*` skills are out of scope.
