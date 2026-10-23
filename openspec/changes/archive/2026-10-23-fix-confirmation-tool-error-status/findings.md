# Findings

## Change Review round 1

### Preflight

- **Entry:** automatic, from Change Execute. Baseline: Plan Review stable
  checkpoint `4d9b7a6e`. Delivery checkpoint: `50710e22`.
- **Coverage:** new (no prior delivery review). **Provenance:** automatic.
  **Round:** 1.
- **Scope packet:** `index.ts` (helper, D1/D2/D3/D4, test seam), the test
  harness and four new test groups, `tasks.md` 1.1–3.2, `evidence.md`.
- **Stage 1 mode:** isolated, read-only. `paseo-session: contained
  (pi-reviewer)`, requested and observed `claude-bridge/claude-opus-5-5`, low;
  collected, archived, repository post-check completed (cannot detect pushes or
  external writes).

### Stage 1 result and Stage 2 dispositions

| ID | Finding | Verified | Disposition | Class | Route |
|----|---------|----------|-------------|-------|-------|
| RF1 | D4 branch (`invocation === null`) had no test; task 1.4's check rested on the checkbox | Yes: no case reached the branch | accept | local correction | Execute |
| RF2 | Case 4 could not detect a change to `details`/`structuredContent`: the wrapper set `details: undefined` itself | Yes | accept | local correction | Execute |
| RF3 | `evidence.md` cited `4d9b7a6e` where the plan names `e09c164b` | Yes. `git diff e09c164b 4d9b7a6e` shows the extension and test files are identical, so the base run is equivalent | accept | local correction (record) | Execute |
| RF4 | Live Check 1 was not reproduced in five sessions; it gives no evidence on D3's text | Yes | accept as not reproduced (owner decision, see below) | no change | none |
| RF5 | New constant and helper separated the "Public Pi delivery…" comment from `registerActionBash` | Yes | accept | local correction | Execute |

- RF1–RF3 and RF5 preserve protected meaning and add no effect, so they ran as
  one Execute correction in this session (see `evidence.md`, "Round 1
  corrections").
- RF4 is not a defect to fix. The result is correctly recorded as **not
  reproduced**. The three honest options are to accept the mechanical proof
  alone, to rerun with a different prompt or fixture, or to waive. A rerun is
  outside Live Check 1's 5-session envelope, and accepting or waiving needs
  the owner. The two `osgk-native-bash-overlap-unsupported` hits in the runs
  are an existing, separate path and not part of this change.
- The reviewer's Limitations (no tests run, partial reads) are covered by
  Stage 2's own re-run of the suites and direct inspection of the diff.

## Change Review round 2

### Preflight

- **Entry:** automatic, from the Execute correction `1c73288b`. **Coverage:**
  bounded. Every changed surface is known: one test group added, the case 4
  wrapper and assertions, a comment move in `index.ts`, and records. Protected
  meaning is unchanged. **Stage 1 mode:** context-integrated; no reviewer is
  dispatched.

### Stage 1 and Stage 2

- The diff from `50710e22` touches no production logic: the only `index.ts`
  change is moving the comment above `registerActionBash`.
- RF1: the new oversize case fails with D4 disabled and passes with it (see
  `evidence.md`). RF2: the case 4 assertions now compare non-empty `details` and
  `structuredContent`. RF3, RF5: confirmed in the record and the source.
- Re-run: 124/124 and 92/92; strict validation valid; `git diff --check` clean.
- No new findings. Round 1 items RF1–RF3 and RF5 are resolved.

### Result

Delivery is stable. **RF4 owner decision:** the owner accepted the mechanical
proof in place of a reproduced Live Check 1, because the original incident
already records the failure and the fix is proven to prevent it. Live Check 1
stays recorded as **not reproduced**, neither passed nor waived. Limitation:
the Pi 1.x returned-failure behaviour is proven through a wrapper that
converts 0.84.4's thrown error into the returned shape, not on Pi 1.x itself.
Human Acceptance 1 is still pending.
