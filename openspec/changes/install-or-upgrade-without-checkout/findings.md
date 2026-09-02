# Change Review findings

## Review frame

- **Entry:** Automatic handoff from Change Execute checkpoint `e24e26b`.
- **Coverage:** First delivery; effectively new whole-target review.
- **Reviewer selection:** Current owner Direction selected `gpt-5.6-sol`,
  reasoning `medium`; the isolated harness requested that pair. Actual runtime
  identity was unavailable from an independent source.
- **Stage 1:** One-shot, fresh-context, read-only review of delivery tree
  `0403b1a52079e0089207aaec0cbe0ed3fe0eb342` against controlling plan
  `41de1dcceafd6346a0e98b394dad00b14c6c32c9`.

## Stage 2 disposition

1. **Review Finding 1 — accepted, implementation correction.** External
   bootstrap resolved an annotated tag name but downloaded independently
   through that mutable name. Correction must freeze the tag object, peeled
   commit, tree, canonical host, and account; download by immutable commit;
   verify fetched launcher bytes against frozen Git tree identities; and test
   tag movement, mixed content, wrong host, lightweight tags, and binding
   refusal.
2. **Review Finding 2 — accepted, implementation correction.** The explicit
   target was lexically resolved before acquisition but not leased across the
   handoff. Correction must bind the existing Git root or absent target and
   parent identities before acquisition, revalidate before target inspection
   and mutation, and test existing, absent-parent, symlink, and installed-root
   drift.
3. **Review Finding 3 — accepted, implementation correction.** Required
   predecessor commits were present, but fetched predecessor tag objects and
   peeled commits were not compared with their advertisement. Correction must
   freeze, verify, record, and requalify those identities and test ref drift.
4. **Review Finding 4 — accepted, evidence correction.** Accepted direct-source
   installer evidence did not prove every new composed entry path. Correction
   must add faithful public-route coverage for absent creation, install,
   installed upgrade and `already-current`, unsupported, cancellation,
   post-write failure, and cleanup uncertainty.
5. **Review Finding 5 — accepted, implementation and evidence correction.**
   Outer launchers exposed raw subprocess failures and inner public diagnostics
   discarded sanitized remediation. Correction must capture and map outer
   failures to allowlisted codes/guidance, suppress raw output, and test
   sentinel-bearing failures through both adapters.

All five findings stay within the confirmed outcome and Roadmap Item 2. They
change no protected plan or roadmap meaning and require no publication,
private download, authentication change, or non-disposable installation.
Existing execution authority covers the exact same-result correction batch,
which returns through Change Execute and then bounded Change Review.

## Preserved results and gates

- The bounded Git feasibility premise, Item 1 authentication dependency,
  incoming-installer ownership, no-artifact choice, and all 16 delta
  operations remain valid.
- Archive applicability passes structurally for all 16 deltas; this does not
  establish implementation correctness or acceptance readiness.
- Human Acceptance tasks 6.1–6.4 remain pending by design. They block final
  acceptance and archive but are not execution omissions to mark complete
  before stable Change Review presents them.
- Item 2 remains Active. No source-free release support, acceptance,
  completion, archive, push, or publication effect is authorized or claimed.

## Bounded correction recheck

- **Review Finding 1 — resolved.** Both external adapters now resolve the
  annotated tag object, peeled commit, and tree through canonical
  `github.com`, fetch every launcher file by immutable commit, compare its Git
  blob identity with the frozen tree entry, pass the same frozen release into
  acquisition, suppress raw read failures, and refuse binding mismatch.
- **Review Finding 2 — resolved.** Source-free setup creates a filesystem
  target lease only after authentication and release discovery but before
  content fetch. The incoming installer revalidates that lease before target
  inspection and immediately before existing-target mutation; direct-source
  source-first refusal ordering remains unchanged.
- **Review Finding 3 — resolved.** Every fetched predecessor annotated tag now
  carries its advertised tag-object and peeled-commit identity into the bounded
  marker, is compared after fetch, and is requalified before assessment.
- **Review Finding 4 — resolved within automated conditions.** The composed
  bounded-source test now enters through source-free coordination for absent
  create-and-install, clean install, upgrade, `already-current`, unsupported,
  cancellation, and cleanup uncertainty. Existing integration tests continue
  to prove unchanged incoming post-write failure and replay behavior.
- **Review Finding 5 — resolved within supported platform conditions.** Outer
  adapters suppress raw GitHub CLI error output and use stable safe errors;
  inner diagnostics retain only bounded single-line guidance. Sentinel-bearing
  POSIX failure and content-binding refusal are exercised. PowerShell remains
  text-emulated and is retained as a Human Acceptance limitation.

The correction changes no protected plan or roadmap meaning. Focused tests,
the full 195-test fast suite, all 50 integration tests, strict OpenSpec
validation, launcher syntax/module checks, and `git diff --check` pass. The
five-item batch is stable for acceptance presentation, subject to the recorded
native-platform and real-private-access limitations.
