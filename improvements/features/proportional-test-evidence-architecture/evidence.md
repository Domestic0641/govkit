# Proportional test and evidence architecture evidence

## Scope and method

This record preserves current direct evidence from the canonical
`Domestic0641/openspec-governance-kit` main commit
`bac69d15b62e34b65db5b3d55c03e94e89042a0c` and the canonical
`Domestic0641/dagster-etl` master commit
`65ee553cf6fdebd06f8d9b9dc71640382fce7c46`.

Measurements were collected from clean detached or dedicated worktrees. The
Dagster Python environment was an existing editable development environment;
that limitation affects interpretation of failures as described below. Counts
and runtime locate portfolio questions. They do not establish test value by
themselves.

## Current OSGK inventory and runtime

`scripts/test-inventory.mjs` declares 26 test files:

- 22 fast files; and
- 4 integration files:
  `openspec-archive-transaction.test.mjs`, `osgk-bootstrap.test.mjs`,
  `release-command.test.mjs`, and `toolkit-sync.test.mjs`.

The exact declared fast invocation completed in approximately 19.9 seconds of
wall time. It reported 165 passing checks and one file-level failure before the
Pi adapter cases loaded. The failure was:

```text
Cannot find module 'pi-web-access/openai-search.ts'
```

This is dependency-sensitive execution evidence, not proof of a changed OSGK
product defect. Recent Pi qualification records independently state that the Pi
test family requires its prepared runtime dependency.

The exact four-file integration invocation passed 41 of 41 in approximately
146.4 seconds, consuming about 90.6 seconds user CPU and 42.6 seconds system
CPU. Approximate observed concentrations were:

- archive transaction: about 5 seconds;
- bootstrap: roughly 109 seconds, including clean bootstrap near 30 seconds
  and upgrade preservation near 72 seconds;
- release command: roughly 5 seconds; and
- Toolkit Sync: roughly 25 seconds, including install and upgrade paths of
  several seconds each.

These families create temporary Git repositories and remotes, invoke Git and
OpenSpec subprocesses, install or synchronize packages, exercise bootstrap and
upgrade behavior, and clean up process/repository state. They protect real
distribution, recovery, archive, and release contracts. The evidence supports
intentional invocation and overlap analysis, not presumed removal.

## OSGK broad-suite and fixture evidence

Recent governed changes record broad failures unrelated to the focused delta:

- `2026-09-01-close-plan-review-obligation-and-terminal-evidence-gaps`
  initially encountered the unavailable Pi dependency and concurrent
  assertion/inventory failures while focused checks remained valid. A later
  prepared-dependency run passed 215 of 215.
- `2026-09-01-route-kit-owned-improvements-to-canonical-source` recorded a
  199-of-201 broad result with an unavailable Pi dependency and a concurrent
  Plan Review wording expectation; the affected focused rerun passed.
- `2026-08-31-prevent-proof-system-overbuild` encountered an unrelated
  improvement-organization expectation during broad validation. Its affected
  proof remained valid, while a separate release-inventory omission received a
  bounded correction.

Earlier improvement-organization maintenance showed that a fast structural
test enumerated unrelated active and archive packet identities. Valid proposal
creation or disposition could therefore fail the fixture without falsifying
the protected topology contract. That case was corrected by dynamic discovery
and retention of only the specific historical regression identity.

Together these records support classifying broad failures by changed claim,
shared risk, environment limitation, or fixture coupling. They do not support
ignoring broad failures or never running the full suite.

## Experiment-readiness harness

This evidence was transferred from the archived
[`isolate-controlled-experiment-infrastructure`](../../archive/2026-09-01-isolate-controlled-experiment-infrastructure/improvement.md)
packet after its method-architecture outcome was verified as delivered. The
transfer preserves the remaining maintenance concern without reopening the
controlled-experiment method.

`tests/experiment-readiness.test.mjs` currently executes 15 inexpensive cases
against `tests/experiment-readiness-fixtures.json`. Runtime is only
milliseconds, but the harness models a substantial synthetic system:

- response schema and malformed-response rejection;
- scorer and aggregation authority;
- raw-to-derived provenance;
- requested, selected, and independently observed runtime truth;
- pre-build and pre-score timing;
- assignment before dispatch;
- mutually exclusive terminal generation state;
- privacy-safe diagnostics and redaction;
- control/treatment aggregation;
- exact-format recovery; and
- finite successor recovery.

The harness was introduced by
`2026-08-23-establish-experiment-readiness-and-resilient-recovery` as
maintenance-only proof apparatus for the experiment-readiness method. It is not
a shipped general experiment runtime.

The retained concerns divide provisionally:

- accepted method contracts plausibly worth regression protection include
  malformed-result rejection, provenance, runtime-truth distinctions, terminal
  exclusivity, privacy/redaction, assignment timing, and finite recovery;
- static source and projection checks directly protect the durable standards,
  lifecycle links, and distributed guidance;
- the fake generation object, generic scorer, control/treatment aggregation,
  adapters, and recovery simulation are synthetic implementations of a system
  OSGK does not ship; and
- some accepted contracts may be protected more cheaply by focused source or
  structural checks rather than the complete synthetic model.

This classification is not a deletion decision. A bounded family assessment
must determine credible recurrence, unique value, cheapest faithful check, and
promotion status for each retained concern.

## Current Dagster inventory

At canonical master, pytest collected 948 cases across 70 test modules: 62
modules under `tests/` and 8 stewardship transform modules under
`config/pipelines/stewardship/tests/`.

Marker selection produced:

- 806 cases selected by `unit`;
- 9 selected by `integration`;
- 6 selected by `functional`; and
- 133 selected by neither `unit` nor `integration`.

The project rule says all tests are marked unit or integration, while
`pyproject.toml` also defines a separate functional marker. Functional cases
overlap integration in current collection. The 133-case remainder shows that
the written marker policy and present portfolio are not aligned.

The rule also targets more than 80 percent component coverage, a unit suite
under 30 seconds, unit testing of every component on every PR, and mocking all
external dependencies. These are project guardrails, not Governance Kit
policy. They can create an expectation of permanent test additions unless
planning also asks about incremental regression protection and retirement.
The evidence does not establish that coverage motivated any particular test.

## Dagster measured unit execution

The `unit` selection completed in approximately 137.8 seconds of pytest time
and 139.8 seconds wall time. It reported:

- 792 passed;
- 5 skipped;
- 9 failed; and
- 142 deselected.

This materially exceeds the written target below 30 seconds. However, the
existing virtual environment used an editable install whose imports sometimes
resolved to `/home/ubuntu/Dev/dagster-etl` rather than the detached canonical
worktree. Two configuration-root failures explicitly compared those paths, and
other failures involved recently changed OneDrive, model-parity, logging, and
sync behavior. Therefore the run does not reliably establish nine defects at
canonical master. It does establish current execution burden in the available
development environment and exposes environment coupling as part of practical
verification cost.

## Dagster family and fixture indicators

Read-only source counts found:

- 45 test modules referring to `tmp_path` or temporary-directory fixtures;
- 48 referring to mocks, patching, or monkeypatching;
- 17 referring to subprocess or process execution; and
- 886 declared test functions before parametrization expanded collection to
  948 cases.

Representative large modules contain:

- 68 declared tests in `test_pbi_migrate_cli_controller.py`;
- 68 in `test_host_auth_admin.py`;
- 62 in `test_pbi_bootstrap.py`;
- 57 in `test_bootstrap.py`;
- 46 in `test_managed_runtime.py`;
- 35 in `test_network_prerequisites.py`;
- 33 in `test_run_logger.py`;
- 30 in `test_host_auth_desktop.py`; and
- 22 in `test_reporting_model_release.py`.

These families concern consequential authentication, bootstrap, managed
runtime, reporting-model, and network behavior. Their size, mocking, and
fixtures are candidate indicators for claim-overlap and maintenance review,
not evidence that their protection is incidental or wasteful. Historical
project records also show real live-operation and integration failures that
unit mocks could not expose.

## Dagster RDP verification trace

The archived `2026-08-31-evaluate-vps-controlled-rdp-etl-refresh` change grew a
change-local RDP experiment runner and dedicated known-answer suite while many
generations stopped before the decision-bearing Windows launcher action.
Focused apparatus cases grew from 24 to 66.

The record reports the approximately 749-case unit suite passing repeatedly as
apparatus corrections accumulated. A later full-suite run was stopped at owner
direction after 268 passes, 5 skips, and no failures because another broad run
was disproportionate to the final configuration-binding correction. At
terminal reconciliation, only evidence and task records changed. The change
explicitly omitted the full Dagster suite because no production, shared
runtime, definition, integration, or test-infrastructure surface changed.

This trace supports named broad-suite invalidation and reuse of still-relevant
evidence. It does not prove the earlier broad runs were unnecessary: the
apparatus initially touched Python and test infrastructure, and some privacy,
cleanup, binding, and terminal-state risks were material.

## Counterevidence and limits

- OSGK bootstrap, Toolkit Sync, release, archive, and preflight families protect
  supported installation and lifecycle behavior that cheap static checks may
  not prove.
- Dagster's large portfolio protects numerous real ETL, authentication,
  migration, reporting-model, and Windows operating contracts.
- Mocks and deterministic fixtures can be the cheapest safe way to exercise
  destructive, private, rare, or platform-specific failures.
- Integration and release checks may be necessary despite recurring cost.
- Test count, file size, runtime, mocking, fixture use, or one unrelated failure
  cannot independently establish duplication or low marginal value.
- Current research did not produce an exact claim-to-family overlap inventory,
  reliable isolated timings for every family, coverage provenance, invocation
  frequency from CI records, or historical cause for every test addition.
- Dagster was inspected read-only as cross-project evidence. No Dagster
  portfolio decision is authorized by this packet.

These limits make the bounded OSGK family inventory necessary before exact
test retirement, consolidation, or tiering rules can safely enter Change
Initiate.
