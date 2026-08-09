## Why

Bounded review can still be routed to isolated contexts, and isolated-review
model selection and dispatch are duplicated across workflows. This creates
avoidable repeated independent reviews, harness leakage, and inconsistent
review cost. The exact-version preflight also cannot admit a brand-new change
because it requires change Status before the initial scaffold exists.

## What Changes

- Make bounded Stage 1 context-integrated without exception in Roadmap
  Develop, Plan Review, and Change Review. A user who wants independent review
  may open a fresh session and invoke the eligible review workflow there.
- Require automatic isolated Stage 1 to use the active harness's internal
  subagent facility. Forbid launching another harness or CLI process as the
  reviewer. When internal subagents are unavailable, stop and provide the
  frozen reviewer packet for manual use in a fresh session.
- Resolve the presiding workflow's current harness/model/reasoning only after
  automatic Review Preflight selects isolated Stage 1, and use that value as
  the producer row for reviewer selection. Human and context-integrated review
  do not resolve a producer for this purpose.
- Add a Codex-specific read-only helper that reports the active thread's
  current effective model/reasoning for that conditional Preflight lookup,
  without exposing prompt, reasoning, credential, path, or unrelated session
  content. Earlier transitions remain diagnostic and do not replace the
  authoritative current selection value.
- Replace duplicated model-selection prose and hard-to-follow selector data
  with one authoritative, human-readable producer/reviewer/reader table.
  Codex review increases reasoning within the producer model through `xhigh`,
  never uses `max`, and keeps the same model at `xhigh`; the documentation
  reader remains fixed at Terra/low.
- Preserve semantic profiles and truthful selected/requested/actual records,
  while allowing a future harness such as Pi to add its own complete table.
- Remedy new-change preflight admission so exact-version and structured
  contract checks can run before the initial scaffold without requiring
  Status for a change that does not yet exist, then require the ordinary
  change-specific preflight before later artifact mutation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Make bounded Stage 1 unconditionally context-integrated
  and centralize harness-native isolated-review dispatch and model selection.
- `roadmap-development`: Apply the bounded-review and manual fresh-session
  rules to Roadmap Develop Review.
- `plan-review`: Prevent isolated dispatch for bounded Plan Review and consume
  the shared reviewer mapping.
- `change-review`: Prevent isolated dispatch for bounded Change Review and
  consume the shared reviewer mapping.
- `documentation-management`: Use the centralized fixed Terra/low
  fresh-reader mapping without producer-relative downgrading.
- `change-initiation`: Admit a new change through a bootstrap-safe preflight
  before scaffolding, followed by ordinary change-specific admission.
- `openspec-runtime-integration`: Define and validate the bootstrap-safe
  exact-version preflight contract for a not-yet-created change.

## Impact

The change affects the shared review and isolated-agent standards, the
delivered Governance declaration and handoff guidance, Roadmap Develop, Plan
Review, Change Review, Change Initiate,
documentation workflows, the preflight utility and compatibility contract,
distributable skills and guides, accepted specifications, and focused
behavioral and preflight tests. It changes no implementation, roadmap
strategy, acceptance authority, or Stage 2 disposition ownership during
planning.

## Evidence and Acceptance Plan

The primary real-use scenario is one complete Change Initiate plan that uses
automatic isolated review once, receives an exact correction, and completes
its bounded recheck in the same presiding context without a second isolated
review. The paired bootstrap scenario starts a valid not-yet-created change,
runs bootstrap admission, creates only its scaffold, and then passes ordinary
change-specific admission before artifact mutation.

### Automated Evidence

#### Automated Evidence 1: Bounded routing never dispatches an isolated reviewer

- **Check:** Run relationship-aware Roadmap Develop, Plan Review, and Change
  Review scenarios for direct human entry and automatic bounded corrections,
  plus representative automatic complete-pass controls.
- **Expected result:** Every bounded or human-entry path is context-integrated;
  only qualifying automatic `new` or `effectively new` paths dispatch once.

#### Automated Evidence 2: Automatic independent review stays inside the active harness

- **Check:** Exercise internal-subagent success, unavailable-subagent manual
  packet fallback, returned-packet validation, and a cross-harness/agent-CLI
  launch canary.
- **Expected result:** One internal subagent receives the frozen packet when
  available; otherwise the workflow stops with the packet, and no external
  agent process is launched.

#### Automated Evidence 3: Codex reviewer and reader selection is deterministic

- **Check:** Resolve every row in the authoritative producer/reviewer/reader
  table and inspect the resulting configuration records.
- **Expected result:** All twelve rows match exactly, no row requests `max` or
  crosses model families, all `xhigh` reviewers remain in-family, and every
  fresh reader is Terra/low.

#### Automated Evidence 4: Isolated Preflight resolves configuration truthfully

- **Check:** Exercise automatic isolated and context-integrated Preflight with
  known current configuration, selected-only configuration, and
  selected/requested/actual mismatch fixtures; exercise the Codex helper with
  current, switched, missing, ambiguous, malformed, and privacy-canary rollout
  fixtures.
- **Expected result:** Only automatic isolated Preflight performs the lookup;
  it uses the presiding workflow's current configuration to select and freeze
  the reviewer packet. Earlier transitions remain diagnostic, non-isolated
  paths do not resolve a producer, and the helper fails closed without leaking
  unrelated content. When no supported current Producer can be identified,
  the workflow asks the owner for an exact supported model/reasoning row,
  records the answer as selected-only and non-actual, and resumes only after
  that answer is supplied.

#### Automated Evidence 5: New-change admission is bootstrap-safe and exact

- **Check:** Run the preflight against nonexistent, already-used, malformed,
  wrong-version, and malformed-contract fixtures, then exercise a valid
  upstream scaffold followed by ordinary admission.
- **Expected result:** Bootstrap makes no change-dependent Status/Instructions
  calls or filesystem mutations, collision and contract failures stop, invalid
  syntax is rejected only by the upstream scaffold with no artifact writes,
  and ordinary admission passes before substantive mutation.

#### Automated Evidence 6: The distributable kit remains coherent

- **Check:** Run strict OpenSpec validation, delta archive-applicability
  comparison, focused behavioral and preflight suites, distribution and
  managed-block parity, documentation/link checks, strict UTF-8 checks, and
  scoped `git diff --check`.
- **Expected result:** Every check passes for this change and any unrelated
  all-item diagnostic failure is identified without attribution or mutation.

### Human Acceptance

#### Human Acceptance 1: Review policy and selection table are understandable and match owner intent

- **Observation or decision:** Inspect the final three-column table and the
  representative complete-pass, bounded-correction, manual fresh-session, and
  unavailable-subagent workflow descriptions, informed by the primary
  real-use evidence.
- **Expected result:** The owner confirms the rules are easy to follow, avoid
  repeated independent reviews, and provide a functional manual fallback.
- **Timing:** After independent Change Review and any remediation.

The plan relies on harness-reported actual configuration where available and
cannot prove future Pi mappings until Pi defines a supported ladder. Formal
human acceptance remains pending until delivery review; planning agreement is
not recorded as acceptance.
