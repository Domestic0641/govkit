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

## Bounded OSGK family-level forensic inventory

A follow-up read-only inventory used canonical main commit
`ab36ab7d906ef00d387a317ea2c87c01a21b133d`. It executed each file declared by
`scripts/test-inventory.mjs` separately so one costly family could not obscure
another. Timings are approximate observations from one Linux environment, not
universal budgets.

Most policy, documentation, and structural families completed in approximately
0.11 to 0.66 seconds each. The materially slower observations were:

| Family | Approximate wall time | Direct evidence |
| --- | ---: | --- |
| `openspec-feature-policy` | 3.3 seconds | generated OpenSpec feature policy and lifecycle projection |
| `release-command` | 4.6 seconds | version selection, preparation, publication containment, and partial-success reconciliation |
| `openspec-archive-transaction` | 5.2 seconds | archive success, blocking, rollback, collision, and cross-device recovery |
| `openspec-preflight` | 13.5 seconds | executable identity, version and command contracts, Windows launch resolution, and diagnostics |
| `toolkit-sync` | 25.8 seconds | install and upgrade engine, managed content, state, drift, worktree, and failure containment |
| `osgk-bootstrap` | 84.1 seconds | source qualification, operator disclosure, checkpointing, and complete install/upgrade journeys |

The Pi isolated-review file did not reach its 16 cases because the detached
worktree lacked `pi-web-access/openai-search.ts`. The failure is a prepared-
dependency limitation, not evidence that the accepted Pi behavior regressed.
The experiment-readiness family passed all 15 cases in approximately 0.16
seconds.

### Family claims, costs, and overlap

- Bootstrap and Toolkit Sync both protect supported installation and upgrade
  behavior. Toolkit Sync exercises the underlying engine, state classifier,
  managed-content preservation, drift rejection, recovery, and worktree
  boundary. Bootstrap adds canonical-source qualification, public disclosure,
  checkpoint behavior, the actual root command, and complete user-facing
  journeys. Their layers have credible unique value, while repeated AGENTS
  preservation and install/upgrade paths remain candidates for bounded overlap
  comparison rather than wholesale removal.
- OpenSpec preflight protects a real mutation-admission and supported-Windows
  contract. Its subprocess and temporary-executable cost makes an affected-
  surface or intentional-integration trigger worth assessing; the current
  `fast` label alone does not establish that it should run for every focused
  documentation or packet edit.
- Archive transaction protects destructive accepted-spec synchronization and
  rollback. Release command protects publication selection, containment,
  diagnostics, and immutable partial-success reconciliation. Their costs are
  proportionate candidates for intentional integration or release execution,
  not evidence of redundancy.
- The Pi family protects a supported package/runtime route but requires its
  declared dependency to be prepared. Its appropriate trigger should name
  Pi/package changes or release qualification rather than assume an
  environment-independent default.
- Cheap policy and documentation families protect distinct lifecycle rules,
  but some use repeated phrases or broad topology fixtures. Prior unrelated
  failures justify preferring ownership, link, and observable-behavior checks
  over duplicated wording when a separately authorized correction touches
  them.

The repository currently exposes only `fast` and `integration` invocations.
The release process installs runtime dependencies and then intentionally runs
all 26 declared files. That is credible release qualification, but it does not
make the same breadth necessary after every local correction. A future plan
may consider fast default, affected-surface, intentional integration, and
release qualification as project-owned triggers; this inventory does not fix
their names or membership.

### Experiment-readiness promotion assessment

The 15-case family combines three concerns:

- direct source and projection checks for one canonical experiment method,
  thin lifecycle consumers, proportional guidance, distribution, and bounded
  authority;
- plausible durable contracts including malformed-response rejection,
  checked-scorer authority, raw-to-derived provenance, requested/selected/
  observed runtime truth, terminal exclusivity, privacy and redaction,
  assignment timing, and finite immutable recovery; and
- synthetic decision apparatus including fake control/treatment execution,
  generic aggregation, the `Generation` state machine, adapters, scoring, and
  recovery simulation for a runtime experiment product OSGK does not ship.

The source and projection checks have a direct durable owner. The accepted
contracts may justify narrower retained protection when their credible
recurrence and cheapest faithful check are established. Construction effort
and low execution time do not by themselves promote the synthetic runtime
model into permanent product verification. Exact retain, simplify,
consolidate, remove, or re-tier decisions remain open.

### Inventory conclusion and remaining uncertainty

The inventory supports a narrow future planning responsibility for materially
significant verification families and explicit decision-apparatus promotion.
It also supports project-local assessment of the family candidates above. It
does not prove an exact duplicate test, authorize deletion, or establish a
universal tier model.

No additional broad inventory is necessary before a bounded Change Initiate.
Targeted history or source inspection remains necessary during planning or
delivery for any family proposed for consolidation, retirement, or tier
movement. Invocation frequency from hosted CI, reliable cross-platform timing,
and exact maintenance cost remain unmeasured.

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
