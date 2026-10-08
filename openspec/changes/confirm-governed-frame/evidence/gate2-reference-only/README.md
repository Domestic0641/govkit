# Gate 2 reference-only fixtures

Owner approved the agent journey at `c1304d6b218ef64f912bc09377b15875ef203074`
and authorized the next test phase. These are local, non-model fixtures using
synthetic Pi SDK/native inputs, not live host/model observations or owner approval
inside the simulated sessions. The source worktree path is replaced with
`<source-worktree>` in the retained TAP, and trailing horizontal whitespace is removed to meet
repository diff checks. Assertions, results and diagnostic content are retained.

Command for all three runs:

```sh
node --test tests/agent-action-runtime.test.mjs tests/governance-fact-catalog.test.mjs tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs
```

Baseline: 50/56 passed, six failures. Intermediate migration: 55/56 passed; the
remaining negative-anchor edit hit the action ID before the anchor. Restricting
that fixture edit to its anchor field restored the intended missing-anchor refusal.
Final: 57/57 passed, zero failures/skips/cancellations; 36.92 seconds reported.
The additional test reuses the existing disposable fixture and checks managed
policy ownership/parity, nine reference-only renders and anchor resolution, and
ambiguous-marker, entry-drift and symlink refusal. No new harness or test tier.

Six baseline failure migrations, preserving each parent risk:

| Test | Obsolete expectation | Replacement/protection |
| --- | --- | --- |
| Minimal definitions | Empty post-validation rules | One matching-mode reference; no common reference |
| Rule rendering/anchor refusal | Source-relative locators and inline Governance rules | Root AGENTS references, exact deduplication, generic include support, missing-anchor refusal |
| Canonical procedure ownership | Unchanged source-relative link bytes | Complete procedure after root-link normalization; exact clarification marker retained |
| First-request context | Inline typed Submission text | Canonical Submission reference; existing origin/native/private-context assertions retained |
| Manual/injected parity | Inline typed flags | Canonical Submission reference; full exact native-baseline parity comparison retained |
| Single-frame selectors | Inline common rules and mode bodies | No inserted policy, correct common/matching references, shared procedure; independent catalog/target qualification retained |

The fixture now includes AGENTS so reference and generation checks evaluate the
actual managed entry. This does not prove that every real host session has loaded
it. No runtime product code or owner-approved journey changed in this test phase.
Existing source drift, question/consumption, native recording/privacy, parser,
retirement, delivered batches and failure/manual-recovery cases remain in the
selected suite. Historical 29-row migration records remain historical; these
six failures are this checkpoint's executable baseline, not relabeled old failures.

No live/model requests, activation, comparison, publication or acceptance occurred.
Source fixture results do not establish authentic permission, real agent judgment,
Paseo UI behavior, unsupported platforms or token/cache/billing benefits. Later
Gate 3/4 runs need their own readiness and explicit authorization. Delivery task
closure and independent Change Review are not established by this selected run.

## Retained file hashes

- `baseline.tap`: SHA-256 `e0e1f37506915fbb2ad4e92fa3efc0f4e0bde7fc95f5e44535026d2c01ca4324`.
- `migration-intermediate.tap`: SHA-256 `ea855fb1bb17d0867dc8bce1ccba877a824b28777eae7f9a897078c2e3c39f5f`.
- `final.tap`: SHA-256 `5f35bf7e94e86675cc454c25f1cb9a9241157dcd640835a4e6d591026011750b`.
