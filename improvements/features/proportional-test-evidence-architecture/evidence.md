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

## Source-free wrapper correction trace

The `install-or-upgrade-without-checkout` change provides later direct evidence
for the wrapper/engine overlap identified by the family inventory. Its reviewed
plan required the source-free wrapper to reproduce absent-path creation, clean
installation, upgrade, `already-current`, unsupported state, cancellation,
noninteractive refusal, interruption, and incoming-installer failure in
disposable repositories. The plan called this the minimum acquisition route,
but did not separately justify that complete wrapper-level verification family
by protected claim, incremental risk, or cheapest faithful level.

At delivery commit `201b46f`, focused acquisition tests protected new release
identity, predecessor closure, read-operation containment, target leasing,
diagnostic redaction, adapter binding, interruption, and cleanup boundaries.
One composed bootstrap test also exercised multiple installer outcomes through
the source-free handoff. Existing incoming-installer integration tests already
covered the deeper unchanged classification, post-write failure, checkpoint,
replay, and recovery contracts. Initial Change Review nevertheless treated the
missing source-free terminal journeys as incomplete because the reviewed
Evidence Plan required exhaustive wrapper replay.

Owner review then classified that replay as broader than the cheapest faithful
proof of the two new public handoffs. The proportionality correction at
`225eb68` retained one complete external installation journey, one installed
upgrade followed by `already-current`, and focused acquisition and adapter
checks. It returned unchanged installer semantics to their engine-level family
and required a named changed shared, integration, platform, release, or test-
infrastructure boundary before broader execution. The change records are
available in
[`openspec/changes/install-or-upgrade-without-checkout/`](../../../openspec/changes/install-or-upgrade-without-checkout/).

This is direct corroboration, not a prevalence claim. It shows that an
internally coherent Evidence Plan can make exhaustive wrapper composition look
mandatory without a family-level unique-value decision, and that the proposed
account can guide a bounded correction without weakening product or security
claims. It does not establish that test count, fixture use, or integration
testing is wasteful. The focused security checks protect distinct new risks,
and native platform and Human Acceptance limitations remain open.

## Native Windows verification-cost trace

A later native Windows release and installation trace materially strengthens
the cost and trigger evidence for the same bootstrap and Toolkit Sync family.
Two release qualifications spent about 24 to 28 seconds preparing the Pi
runtime dependencies and about 107 to 113 seconds running the declared fast
tests. These timings describe one Windows environment and include dependency
and process cost; they are not cross-platform benchmarks.

The owner then exercised the released bootstrap against a clean, substantial
installed project. Target assessment remained behind one broad progress
message for several minutes before the approval prompt. The owner terminated
the process, and read-only verification confirmed that the target remained
clean and at its original commit. Diagnosis found that predecessor
verification could examine up to 10,000 commits while launching several Git
processes for each candidate, followed by separate Git comparisons for managed
files. This was a product-path defect discovered through Human Acceptance, not
proof that repository safety or predecessor validation should be removed.

The correction trace also exposes the verification trade-off. The composed
bootstrap install, upgrade, and `already-current` fixture ran twice at about
451 and 455 seconds. A clean-install bootstrap case took about 114 seconds; a
repeat measured about 14.2 seconds in target assessment alone and failed its
new timing expectation. By comparison, a focused structural regression check
for the 10,000-commit and per-file subprocess pattern completed in about 0.3
milliseconds. The focused result shows that the pathological mechanism can be
protected cheaply, while the complete journey retains separate value for the
real wrapper, installation, approval, and checkpoint contract.

This is exploratory correction evidence rather than final comparative proof.
The correction was still in progress when captured, so it does not establish
the final assessment or end-to-end runtime. It supports three narrower
conclusions: recurring cost must include setup and subprocess work; an
expensive complete journey needs an intentional integration or release
trigger; and a focused check should protect a localized regression when it can
do so without displacing the complete supported-path check.

## Bounded family decision pass

This follow-up used the merged inventory rather than recounting the suite. The
selected tests and implementation owners are unchanged between its `ab36ab7`
baseline and canonical main `d0425ba`, so its focused timings remain
decision-sufficient. Accepted specifications, source, operator documentation,
and targeted history were inspected only for the families below.

The principal accepted-contract traces are the Toolkit setup and release
guides, the OpenSpec runtime-integration and experiment-readiness
specifications, and the Change Complete archive procedure. Test source was
used to establish what each family actually executes; commit history was used
only where it distinguished demonstrated recurrence or prior consolidation
from an imaginable edge case.

| Family | Protected claim | Credible recurring risk | Unique value | Cheapest faithful level | Recurring-cost signal | Execution trigger | Reconsideration / retirement | Recommendation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bootstrap: qualification and clean install | The public root command accepts only a qualified canonical full source, obtains exact approval, installs the complete payload into a clean Git project, preserves project-owned `AGENTS.md`, and checkpoints the disclosed result. | Source identity/history, unsafe topology, prompt, payload, or checkpoint defects can make the supported journey unsafe; these boundaries have repeated corrective history. | Toolkit Sync does not prove root-command arguments, canonical-source qualification, disclosure/approval, or the final checkpointed journey. | Intentional integration; deterministic checks remain suitable for pure qualification and rendering helpers. | About 84 seconds for bootstrap overall; clones, Git object/history checks, subprocess/package setup, target repositories, and cleanup. | Changes to bootstrap, source qualification, approval/checkpoint wrappers, distribution payload, or the install engine; release qualification. | Narrow wrapper setup when one complete root-command install remains; retire only with this supported entry path. | **Retain but re-tier; candidate to simplify.** |
| Bootstrap: recognized upgrade | A supported installation upgrades from qualified source while preserving project-owned surrounding bytes, remotes, approval, and checkpoint state; an exact repeat is already-current. | Upgrade regressions have overwritten or threatened project instructions and can misclassify state or create false checkpoints. | Toolkit Sync proves deeper state and drift rules; bootstrap proves their composition into the supported public upgrade journey. | Intentional integration, retaining one wrapper-level upgrade journey. | The prior isolated journey was about 72 seconds because it installs and then upgrades across repositories and subprocess setup. | Changes to public upgrade routing, managed-block composition, installed-state compatibility, checkpointing, or sync upgrade behavior; release qualification. | Share setup or use a faithful prequalified installed fixture; retire only with the upgrade path. | **Retain but re-tier; candidate to simplify.** |
| Toolkit Sync: install/distribution | The engine produces exact managed surfaces and tool projections, preserves the allowed project prefix, contains Git/OpenSpec state, and respects the explicit worktree boundary. | Shared manifest, path, projection, containment, and partial-failure defects affect every installer caller and have a long correction history. | It exercises engine plans, hashes, canaries, worktrees, containment, and failure ledgers beyond one happy bootstrap journey. | Affected-surface for pure rules; intentional integration for filesystem, Git, OpenSpec, and recovery boundaries. | About 26 seconds; temporary repositories/worktrees, fake OpenSpec processes, projection, commits, drift, and failure fixtures. | Changes to Toolkit Sync, manifests/fingerprints, projections, state schemas, containment, or bootstrap's engine contract; release qualification. | Narrow a scenario when a deterministic contract fully replaces it; consolidate setup, not distinct drift/worktree/recovery claims. | **Retain; candidate to simplify setup.** |
| Toolkit Sync: recognized upgrade and recovery | A recognized predecessor upgrades only through authoritative ancestry and unchanged managed state, preserves surrounding project bytes, rejects drift/replay, and reports partial failure truthfully. | Migration and recovery are destructive and stateful; historical upgrade and managed-content corrections demonstrate recurrence. | Bootstrap does not cover predecessor graphs, exact managed surfaces, replay, drift classes, or engine failure containment. A prior change already removed duplicated full journeys here. | Intentional integration, with deterministic classification and plan checks. | Included in the roughly 26-second family; consequential state fixtures dominate maintenance and diagnosis. | Changes to schemas, predecessor evidence, managed surfaces, upgrade/recovery, or supported source history; release qualification. | Move legacy compatibility to release-only when it leaves the supported window; retire with the corresponding route/schema. | **Retain.** Existing consolidation is proportionate. |
| Release command | Release selects the intended stable predecessor/version, validates the candidate and inventory before mutation, requires exact publication confirmation, contains Git effects, and reconciles immutable remote success truthfully. | Tag selection, range, hook/follow-tag, partial-success, and prompt/process defects can publish or report the wrong artifact; multiple corrections show recurrence. | Installer/distribution tests do not prove publication authority, local/remote tag containment, or immutable partial-success reconciliation. | Release qualification; fast deterministic checks can cover selection and inventory shape while local bare-remote/process cases stay integrated. | About 5 seconds, plus repositories/remotes, prompts, children, failure injection, and release dependency preparation. | Deterministic portions after release/inventory changes; publication integration at release and after Git, prompt, or reconciliation changes. | Narrow behind a smaller stable Git boundary; retire only when a publication mode becomes unsupported. | **Retain but re-tier.** |
| OpenSpec archive transaction | Completion delegates one guarded OpenSpec transaction: success synchronizes applicable specs and archives; warnings, blockers, collisions, partial state, rollback, and cross-device failure preserve truthful recoverable state. | Archive crosses accepted specs, active changes, process behavior, and filesystem moves. Collision and recovery failures are realistic and destructive. | Lifecycle/topology checks prove rules and links, not upstream mutation, rollback, or filesystem recovery; installers do not synchronize accepted specs. | Intentional integration, also run at release qualification. | About 5 seconds; temporary OpenSpec roots, real CLI processes, snapshots, failure injection, and cleanup. | Changes to Change Complete, OpenSpec compatibility, archive applicability/layout, move/rollback behavior, or supported OpenSpec version; release qualification. | Re-tier failure modes if upstream supplies equivalent stable guarantees; retire only with the delegated archive contract. | **Retain.** |
| Improvement/topology fixtures | Active packets retain two-class topology and classification; capture/disposition ownership, unique identity, link integrity, and one known historical cleanup remain coherent. | A demonstrated hard-coded packet inventory failed during valid proposal/disposition activity. Topology, exact-source cleanup, owner anchors, and links can still regress. | Dynamic traversal cheaply catches malformed active packets and broken links; one historical identity protects a specific cleanup regression without freezing the full inventory. | Fast deterministic/static. | Under one second; cost is mainly fixture churn and unrelated diagnosis when incidental contents or wording are encoded. | Packet topology/procedure changes and ordinary fast verification. | Replace exact prose with stable anchors/structure; remove a historical identity when its regression becomes impossible or generic proof covers it. | **Retain.** Current inventory is generic; incidental phrase checks are simplify candidates. |
| OpenSpec preflight | Every governed mutation admits only the exact healthy compatible runtime/root/commands/schema, preserves diagnostics, and supports Windows launcher resolution without identity drift. | Executable drift, malformed output, root ambiguity, Windows `.cmd` launching, and version/command incompatibility have demonstrated correction history. | Static checks cannot prove PATH resolution, executable stability, Windows serialization, subprocess diagnostics, or the real probe sequence. | Affected-surface for pure validators; intentional integration for processes and Windows launch behavior. | About 13.5 seconds; temporary executables, many process probes, and platform-specific fixtures. | Changes to preflight, compatibility config, OpenSpec support, generated integration, mutation owners, or Windows processing; release qualification. | Split pure checks only while one complete process route remains; retire version/platform cases when support is removed. | **Retain but re-tier.** |
| Experiment readiness: accepted contracts | The method rejects malformed/unqualified evidence, preserves provenance and privacy, distinguishes runtime identities, records assignments first, enforces one terminal state, admits only complete safe checked comparisons, and bounds immutable recovery. | These are accepted experiment-integrity and truthful-evidence contracts; guidance regression can admit invalid evidence although OSGK ships no experiment runtime. | Structural checks prove ownership/projection; focused known answers prove rejection behavior that prose presence alone does not. | Fast structural and focused deterministic examples, not a generic experiment model. | About 0.16 seconds, but 506 test/fixture lines create conceptual drift and maintenance burden. | Changes to readiness standards, walkthrough, lifecycle projection, or accepted examples. | Replace synthetic mechanisms as focused checks cover each contract; retire examples no longer accepted or uniquely protective. | **Candidate to replace with cheaper verification.** |
| Experiment readiness: generic synthetic runtime | The fake `Generation`, control/treatment aggregation, adapters, scorer pipeline, and broad recovery simulation primarily qualified the apparatus used to develop the rules. | No shipped runtime imports them; an internal synthetic defect can fail without falsifying OSGK product behavior. | It once integrated the proposed protocol, but promoted subclaims can now be protected more directly. | Decision investigation by default; no recurring tier without explicit promotion. | Low elapsed time but material synthetic code, fixture coupling, semantic drift, and diagnosis burden. | Only while a live decision or accepted walkthrough mechanism uniquely depends on it. | Move out of default after focused replacements; retire when no live decision depends on it; requalify if OSGK ships a runtime. | **Candidate to consolidate/simplify, then retire.** |

### Experiment-readiness promotion mapping

The current file interleaves durable structural checks, focused deterministic
examples, and an end-to-end synthetic experiment. This split is provisional
and makes no deletion decision.

| Cases or mechanism | Group | Cheapest faithful durable protection | Recommendation |
| --- | --- | --- | --- |
| Malformed/missing/mistyped/extra/contradictory response rejection and checked scorer/admission authority | Durable contract | Small table-driven validator/admission known answers tied to the documented example. | Retain but simplify. |
| Raw-to-derived provenance and claimed-count mismatch | Durable contract | Focused deterministic record-validator cases. | Replace with focused check. |
| Requested, selected, and observed runtime identity; permission is not observation or waiver | Durable contract | Small truth table plus structural lifecycle-projection check. | Retain but simplify. |
| Assignment-before-dispatch, schedule completeness, terminal exclusivity, and quarantine | Durable contract | Compact transition-table examples without generic aggregation or a reusable `Generation` product. | Replace broad simulation with focused checks. |
| Privacy/redaction, containment, and safe incomplete diagnostics | Durable contract | Focused sanitizer and terminal-report known answers plus structural requirements. | Retain but simplify. |
| Finite immutable recovery, unchanged decisions, predecessor preservation, and envelope escapes | Durable contract | Table-driven recovery-eligibility boundary cases. | Retain but simplify. |
| Timing gates, partial-adapter boundary, and exact formatting recovery | Durable only while accepted examples retain them | Focused table-driven checks; no composed runtime is necessary. | Retain but simplify; reconsider with the owning example. |
| Canonical method ownership, lifecycle projection, distribution, proportionality, and bounded authority | Durable contract | Source/link/anchor checks, limiting exact prose to protected meaning. | Retain structural checks; simplify phrase matching. |
| Fake `Generation`, generic control/treatment comparison, aggregation, adapter/scorer pipeline, and combined route | Synthetic decision apparatus | No ordinary retained substitute beyond the focused promoted contracts above. | Move out of default during replacement; candidate to retire. |
| Generic measurement selection and decision-changing-result fixtures | Primarily decision apparatus | Static ownership plus one small example unless a live decision needs more. | Consolidate; candidate to retire from this harness. |

### Decision supported by the family evidence

There is now enough evidence to initiate a small reusable Governance Kit
correction. The exact minimum normative gap is:

> Existing planning and review rules select evidence proportionately while a
> change is proved, but do not explicitly require a materially expensive
> retained verification family—or promotion of decision apparatus into
> permanent product verification—to be justified by its accepted claim,
> credible recurring risk, unique value, cheapest faithful level, intentional
> trigger, and reconsideration condition.

The same evidence demonstrates one directly related execution rule: broader
verification should be required only when a named changed shared assumption,
component, integration or release boundary, migration risk, test
infrastructure surface, or comparable risk makes narrower or earlier evidence
insufficient. Commands, markers, thresholds, and family membership remain
project-owned.

No registry, quota, score, manifest, per-test form, phase, classifier, or
orchestration framework is needed. The correction must not preselect test
removal or weaken installation, upgrade, archive, release, privacy, recovery,
or platform proof.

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
- Current research did not produce coverage provenance, hosted-CI invocation
  frequency, reliable cross-platform timing, exact maintenance cost, or the
  historical cause for every individual test addition. Those facts are not
  needed for the family-level normative decision but may matter to a later
  project-local implementation choice.
- Focused validation on `d0425ba` reproduced an unrelated
  `improvement-organization` failure: its dynamic active-packet scan requires
  an unquoted classification value, while a separately added active packet
  uses backticks. The other three topology subtests passed. This is further
  fixture-coupling evidence, not a failure of this packet enhancement, and no
  unrelated packet or test was changed.
- Dagster was inspected read-only as cross-project evidence. No Dagster
  portfolio decision is authorized by this packet.

These limits leave exact test retirement, consolidation, and tier membership
open. They no longer block Change Initiate for the minimum reusable planning
and review correction above.
