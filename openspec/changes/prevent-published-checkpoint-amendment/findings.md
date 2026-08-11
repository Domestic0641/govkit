# Change review findings

## Review Finding 1: Publication topologies were modeled instead of exercised

- **Source/checkpoint:** isolated Stage 1 at `ebd1996`.
- **Concern:** Automated Evidence 1 used boolean topology inputs for most cases;
  only the race used a disposable repository and bare remote.
- **Assessment:** Valid blocking proof gap. The reviewed plan explicitly
  requires real Git fixtures for remote precedence, endpoints, refspecs,
  containment, unavailable state, and former publication.
- **Disposition:** `accept`; bounded local correction under existing execution
  authority.
- **Route:** Add the promised disposable Git/bare-remote cases, revise evidence,
  and return to bounded Change Review.
- **Status:** corrected; passed bounded recheck.

## Review Finding 2: Improvement checkpoint failure stops lacked fixtures

- **Source/checkpoint:** isolated Stage 1 at `ebd1996`.
- **Concern:** Automated Evidence 5 proved successful create/enhance checkpoints
  but not mismatch, validation, identity/commit, or inseparable-overlap stops.
- **Assessment:** Valid blocking proof gap. These paths must preserve exact
  uncommitted state and create no checkpoint.
- **Disposition:** `accept`; same bounded local correction.
- **Route:** Add representative no-commit failure fixtures, revise evidence,
  and return to bounded Change Review.
- **Status:** corrected; passed bounded recheck.

## Stage 1 configuration and limitations

- **Coverage/mode:** `new`; isolated read-only Stage 1.
- **Profile:** `stage-1-reviewer`; Producer `gpt-5.6-sol` low;
  selected/requested/actual `gpt-5.6-sol` medium.
- **Limitation:** Agent-instruction compliance cannot be universally certified;
  the plan's promised observable Git cases can be exercised directly.

## Bounded correction recheck

- **Coverage/mode:** `bounded`, context-integrated; no second isolated reviewer.
- **Review Finding 1:** passed. Disposable Git repositories and bare remotes
  now exercise local-only state, common mapping, containment, differing
  endpoints, restricted refspec, multiple remotes, failed fetch, and former
  publication followed by ref deletion, in addition to the publication race.
- **Review Finding 2:** passed. Five disposable stop fixtures preserve exact
  uncommitted packet state, an empty index, and zero commits for mismatch,
  failed validation, unavailable identity, failed commit, and inseparable
  overlap.
- **Validation:** focused 24-test suite and complete source suite passed; strict
  change and repository validation and `git diff --check` passed.
- **Result:** Stable and acceptance-ready. Human Acceptance 1 remains pending
  and is not inferred.
