# CGF delivery reconciliation on Windows

Implementation and documentation can be reconciled without another benchmark.
Delivery is not yet ready for the completed-implementation review handoff: the
writing-output failure, owner evidence review and final proof freeze remain open.

## Source and observations

- Branch: `change/confirm-governed-frame`; reviewed base `d78bc153`.
- Runtime source identity: `083db8bcc186e7a7d53c08a589eba8505dc4c7d71bd0cd98b3ebf575228b65f6`.
- OpenSpec 1.8.0 preflight/Doctor and actual Paseo cwd placement pass.
- Native SDK full run: **48 passed, 9 failed, 57 total**. Preserve that result.
  The nine failures exposed fixture/host assumptions, not nine established product defects.
- Follow-up of the nine cases: five passed, four checks skipped, one failure
  remained in the local-worktree case (ten tests including a nested check).
  That case subsequently passed after its owned hidden `.git` file was opened
  for existing-file writes, preserving attributes and permissions.
- Focused platform, catalog, documentation and distribution run: **15/15 pass**.
- Generated-source check passes after correcting CRLF-only comparison and
  regenerating only the genuinely stale HTML source view.
- No final whole-SDK rerun is claimed. The runtime code basis is unchanged across
  these captures; earlier passing cases remain source-bound observations, not a
  fabricated combined clean run.

Compressed logs preserve the initial timeout, diagnostic failures, full run,
selected rechecks and consumer checks. The initial full-run command timed out at
240 seconds; the later completed full run took about 472.5 seconds. Its raw result
is not overwritten. Temporary test repositories were owned by the existing fixture;
no model, benchmark, credential bridge, new daemon or unrelated agent restart occurred.

## Smallest sufficient corrections

Reuse the existing SDK fixture: resolve dependencies from this checkout, canonicalize
temporary roots, use Windows directory junctions and the Node CLI entry point for
direct probes. Native Bash round trips still use the SDK. Use the existing
CRLF-only instruction comparison for loaded-kernel assertions and normalize only
fixture YAML edits. Allow 30 seconds per Windows fixture command rather than 10;
this is not a live-test budget or a platform-safeguard waiver.

Keep generated text checks strict about content, ignoring only LF/CRLF. Actual
source hashing remains byte-sensitive. Do not rewrite all generated files or
renormalize existing dirt. The catalog test checks both endings and rejects real
drift. Only the HTML projection needed content regeneration for the current schema
and runtime source identity.

Four unsupported Windows observations remain explicit skips: two oversized native
shell cases exceed Windows's process command-line limit, POSIX PID absence is not
Windows child-termination proof, and file-symlink creation lacks privileges. Directory
junction rejection passes. No privilege setting or machine policy was changed.
Historical Linux results may support unchanged safeguards; they do not prove those
four Windows observations. Object-level bounds and ordinary native uncertainty
checks remain independently exercised.

## Task disposition

The implementation/source parents 65.1–65.7, 66.1–66.4 and 67.1–67.3 are supported
by the completed subordinate inventory, current source inspection and affected
rechecks. Their closure does not close proof/acceptance parents.

| Parents | Source and verification | Disposition |
| --- | --- | --- |
| 65.1–65.4 | `governed-routing.md`, canonical three procedures, generated AGENTS/template; current generation and native retain/change/retirement cases | Implemented. Approved later DIRECT/default consolidation remains controlling; older draft snapshots are not reintroduced. |
| 65.5 | `targets.mjs`, pure facts catalog/presenter; fetched/archive/uncommitted/foreign/junction coverage rechecks | Implemented with no new collector or network effects. |
| 65.6 | Pi extension and runtime; ordinary replies, batches, receipts, compaction, missing state, source drift, native/refusal continuity | Implemented; no repeated packet, new question-consumption writes or new controller. |
| 65.7 | Canonical sources and generated consumers; current generation, link and distribution checks | Implemented; historical captures preserved. |
| 66.1–66.3 | `command.mjs`, `targets.mjs`, schemas, Submission/help and existing consumer audit | Finite typed interface retained; strict object API retained; no restored `--state` interface. |
| 66.4 | Existing typed/native safeguards, current ordinary SDK cases and focused correlated-refusal regressions | Applicable proof supported; oversized Windows shell observations explicitly unavailable, not passed. |
| 67.1–67.3 | Managed source/template, generator/journey, kernel qualification and bounded recovery; current generation and SDK context/recovery rechecks | Implemented; no mutable kernel frame, hot reload or blind replay. |
| 67.4 | Existing 29-row migration index plus current source-bound results | Keep open: finish final proof reconciliation/freeze and its declared host limitations before whole-delivery handoff. |
| 65.8 / L10 / L12 / C05 | Historical G3.1 writing failure, owner review dependency and final return | Keep open. Generic wrap-up direction is not a successful retest, actual owner review or accepted delivery. |

## Parent-relative proof reset

The remaining decision is whether the observed writing failure is corrected or
explicitly waived/deferred, followed by owner evidence disposition and review
admission. More blanket SDK runs, privilege changes or a new Windows proof framework
would not resolve that decision. Stop enlarging this apparatus. Reuse unchanged
passing observations; keep unsupported host cases explicit. No new paid dispatch,
benchmark, retry, acceptance or publication follows from this record.
