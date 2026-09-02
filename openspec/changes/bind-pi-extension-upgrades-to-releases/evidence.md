# Execution evidence

## Automated Evidence 1: Compatibility recommendations — passed

- **Observed command:** `node --test --test-name-pattern='Pi package and project protocol|Pi compatibility preflight' tests/pi-isolated-review.test.mjs` passed 2 of 2 selected checks.
- **Behavior exercised:** One table distinguishes absent package, outdated package, exact package, unavailable Pi, and unreadable package state. Human rendering is the default representation; explicit structured rendering contains the same result. Only install and upgrade recommendations expose `pi install`.
- **Read-only observation:** `node .openspec-kit/bin/pi-compatibility-preflight.mjs` reported a human-readable upgrade recommendation for the locally installed older package and printed the exact `v1.9.1` command. `--json` reported the same `upgrade` result. Neither command performed a package mutation.
- **Limitation:** The local observation reads this host's Pi state but does not install, upgrade, authenticate, or start Pi.

## Automated Evidence 2: Shared install and upgrade handoff — passed

- **Observed command:** `node --test --test-name-pattern='one post-operation hook' tests/private-release-acquisition.test.mjs` passed its one selected check.
- **Behavior exercised:** One injected shared-hook matrix covers install, upgrade, `already-current`, unavailable Pi, and indeterminate results without repeating full Git installation journeys. It preserves the existing result/checkpoint object and invokes no Pi package command.
- **Implementation observation:** `runSourceFreeSetup` imports the verified incoming release's preflight before acquisition cleanup, so an older installed launcher cannot supply stale compatibility logic.
- **Limitation:** The focused matrix proves composition and non-mutation; live install and upgrade remain Human Acceptance rather than execution-time fixture work.

## Automated Evidence 3: Pi release binding — passed

- **Observed command:** `node --test --test-name-pattern='Pi release binding|release command passes' tests/release-command.test.mjs` passed 2 of 2 selected checks.
- **Behavior exercised:** Non-Pi deltas remain unaffected. Changes to root `package.json` or the Pi extension pass only when protocol requirement, derived install specification, and extension self-tag agree with the candidate. Stale protocol, stale install specification, and stale extension identity all refuse through `pi-release-binding-mismatch` without tag or publication fixtures.
- **Repository observation:** `validatePiReleaseBinding(process.cwd(), { baseline: 'v1.9.0', candidateTag: 'v1.9.1' })` returned `{ changed: true, candidateTag: 'v1.9.1' }` against the current delivery.
- **Limitation:** Publication and canonical tag verification are unchanged retained gates and were not exercised or authorized.

## Documentation and distribution checks — passed

- **Observed command:** `node --test tests/toolkit-documentation.test.mjs tests/distribution-boundary.test.mjs` passed 6 of 6 checks.
- **Behavior exercised:** Root and canonical setup identify the optional Pi step; installed guidance explains automatic read-only follow-up; package guidance delegates version truth to the preflight; release guidance names the two-value handshake. The changed runtime and guidance remain inside the existing distribution root.
- **In-context writing evaluation:** The new text follows the user's journey, presents the human command before automation detail, keeps exact version identity out of prose, and links each audience to its existing canonical owner. No Fresh Reader is warranted because the additions are short, directly exercised by the existing semantic documentation checks, and leave no unresolved journey ambiguity.

## Validation and proportionality

- OpenSpec 1.8.0 preflight and strict selected-change validation passed.
- `node scripts/test-inventory.mjs`, syntax checks, and `git diff --check` passed.
- The first selected Pi invocation stopped during eager adapter loading because `pi-web-access` had not been installed. The repository's existing release dependency command prepared that declared dependency once; the selected check then passed. No product assertion had run or failed.
- No full bootstrap, Toolkit Sync, release-publication, or integration tier ran. The implementation changed no installer engine, tag/push mechanism, fresh-clone verifier, or recovery boundary that would justify those costs.

## Human Acceptance 1: Pi-user guidance — pending

After reviewed publication, a Pi user must follow the canonical install or installed-upgrade entry point and confirm that the human-readable result makes the required install, upgrade, or no-action step clear without searching for another procedure.

## Human Acceptance 2: Published package identity — pending

After separately authorized `v1.9.1` publication, an older installed package must be reported as requiring upgrade. The owner separately runs the disclosed command, reruns compatibility to observe no action, and starts a fresh Pi session to observe progress visibility. Execution authorizes none of those effects.

### Publication prerequisite — passed

- The owner ran `./osgk-release --patch`, reviewed the exact disclosure, and explicitly published `v1.9.1`.
- Release qualification passed OpenSpec version, accepted specifications, active changes, Pi runtime dependencies, the fast tier, release-delta integrity, and the Pi binding guard before candidate-tag creation. The automatic integration tier did not run.
- Canonical verification and an independent `git ls-remote`/local-object check agree on annotated tag object `7a6d1e03acac089f622c75d0a6bb847492863fa4`, reviewed commit `a057eadc47f29d2f4502589ddb38395446dd9900`, and tree `b43cda571371ec5c249cfa6641d3b0a5463f9a3d`.
- Dagster remained clean at pre-upgrade checkpoint `634d3898f700205f7250c1e11257dba978ce43f5`, and its installed repository-bound launcher was present. No Dagster or Pi mutation occurred during publication verification.

### Dagster upgrade observation 1 — blocked before Pi handoff

- The owner ran the installed launcher from `/home/ubuntu/Dev/dagster-etl`. It selected canonical `v1.9.1` at the reviewed commit/tree but refused before approval or mutation with `v2-checkpoint-missing`; acquisition cleanup reported `removed`.
- Diagnosis: Dagster's prior verified Kit checkpoint `634d3898f700205f7250c1e11257dba978ce43f5` originally had recorded `appliedFrom` commit `e410defe0b471d88615711a59e464263eeb3fe55` as its direct parent. A later `git pull --rebase` recreated that checkpoint as `23c96c190d80971afedfc8a5f6719fd46140478e` with parent `d8c1f72562d7cf119e400955ed3fbd1a7a1433a3`; the immutable installation record still correctly names the original relationship, and the original checkpoint is no longer an ancestor of current `HEAD`.
- The original and rebased commits have no difference across Kit-managed paths. Their full-tree difference consists of intervening Dagster product work. A no-content merge that restores the original checkpoint to ancestry is a technically sufficient recovery, but it requires separate owner authority because it creates a Dagster history effect.
- **Acceptance effect:** Human Acceptance remains inconclusive. The new Pi post-operation hook was not reached, so this observation neither supports nor contradicts its classifier or guidance behavior.

## Change Review Stage 1: isolated advisory — correction required

- **Selected reviewer:** `gpt-5.6-sol`, medium reasoning, selected by the owner for the automatic isolated Stage 1 review.
- **Scope:** Full delivery at `50cb4ed` against reviewed-plan baseline `fdc3542`, including classifier behavior, install/upgrade composition, release binding, two-identity coherence, documentation, archive applicability, and proportional evidence.
- **Result:** One blocking classifier defect and one high release-proof gap require bounded implementation correction. Exact substring matching can report false readiness, non-command-not-found Pi failures can be silently skipped, and the release test does not behaviorally observe refusal before tag creation.
- **Preserved findings:** The shared incoming-release hook covers install, upgrade, and `already-current` without Pi mutation; human and JSON representations share one result; protocol requirement and extension self-tag are the only release identities; documentation contains no copied current tag; the distribution delta preserves accepted scenarios and is archive-applicable after correction.
- **Limitations:** Stage 1 performed no writes, installation, publication, Pi mutation, or broad integration run. Its selected Pi test invocation could not load without the declared `pi-web-access` dependency, so it independently reproduced the classifier defects with a dependency-free harness and reused the recorded dependency-prepared focused results for unaffected claims.

## Change Review Stage 2: presiding disposition — correction required

- **Disposition:** Both findings are accepted. They contradict existing exact-classification and pre-tag-refusal obligations but require no plan, specification, roadmap, or architectural change.
- **Correction scope:** Exact supported-record parsing; explicit command-not-found handling; focused malformed, prefixed, duplicate, and non-command-not-found cases in the existing classifier table; binding guard composition inside release orchestration; and one focused fixture proving stale binding leaves local and canonical candidate refs absent.
- **Proportionality:** Do not add a test file, repeat full source-free setup journeys, or run the integration tier. Reuse unaffected documentation, shared-hook, identity, distribution, and archive-applicability evidence.

## Correction Evidence 1: Exact compatibility classification — passed

- **Observed command:** After declared dependency preparation, `node --test --test-name-pattern='Pi package and project protocol|Pi compatibility preflight' tests/pi-isolated-review.test.mjs` passed 2 of 2 selected checks in about 1.87 seconds.
- **Behavior exercised:** The existing table now covers exact current and outdated records, absence, command-not-found, nonzero Pi version failure, unreadable package state, prefixed canonical text, malformed tag text, and duplicate canonical records. Only the exact supported source-plus-SemVer form can produce `ready` or `upgrade`; ambiguous or unsafe interpretation is `indeterminate`.
- **Non-mutation:** The injected runner records only `pi --version` and `pi list --no-approve`; no package mutation command exists in the exercised path.

## Correction Evidence 2: Pre-tag release refusal — passed

- **Observed command:** `node --test --test-name-pattern='Pi release binding|Pi release mismatch|release command passes' tests/release-command.test.mjs` passed 3 of 3 selected checks in about 0.24 seconds.
- **Behavior exercised:** A small existing Git fixture changes the Pi extension after predecessor `v1.0.0`, retains stale handshake identities, invokes `runRelease` for `v1.1.0`, observes `pi-release-binding-mismatch` before confirmation, and proves both local and canonical `v1.1.0` refs are absent.
- **Composition:** The wrapper delegates selected tag and baseline to `runRelease`; the orchestration boundary owns the binding guard before source inspection and candidate preparation. Unchanged Pi surfaces return before reading handshake files.

## Correction validation and reuse

- Syntax checks, test inventory validation, strict selected-change validation, and `git diff --check` passed.
- The declared dependency preparation created no lockfile or tracked dependency artifact; its generated `node_modules` directory was moved to the system trash after the selected checks.
- Automated Evidence 2, documentation/distribution evidence, identity coherence, archive applicability, and pending Human Acceptance remain unchanged and reusable. No full setup journey, publication test family, or integration tier was repeated.
- **Dependent check:** The first full affected `tests/release-command.test.mjs` run exposed five `release-baseline-required` regressions in predecessor-less fixture/custom calls. The guard was narrowed to predecessor-bearing orchestration; the root publication command and stale-binding fixture both supply that predecessor. This invalidated only the initial release-correction result and required one repeat of this affected file.
- **Resolved dependent check:** The repeated full affected `node --test tests/release-command.test.mjs` run passed all 25 checks in about 5.2 seconds, including the stale-binding pre-tag refusal and the five preserved predecessor-less orchestration cases.

## Change Review bounded return: stable

- **Scope:** Context-integrated review of the exact classifier and release-boundary correction plus dependent proof invalidated by those edits. A second isolated Stage 1 was unnecessary because the originating advisory supplied exact reproducible findings and no plan, architecture, identity model, documentation, or other delivery surface changed.
- **Classifier disposition:** Supported within tested conditions. Exact canonical current and outdated records classify correctly; malformed, prefixed, duplicate, unreadable, and broken-runtime observations fail closed; command-not-found alone produces the optional-Pi skip; human and JSON output remain representations of one result; no mutation command runs.
- **Release disposition:** Supported within tested conditions. Production passes its resolved canonical predecessor into `runRelease`; the binding check runs before source inspection or candidate preparation; stale identity refuses before confirmation with no local or canonical candidate ref; unchanged surfaces bypass handshake reads; all existing release-command behavior remains passing.
- **Live read-only observation:** The normal CLI reported an upgrade recommendation and exact `v1.9.1` install command for this host's older package. Explicit `--json` reported the same `action-required`/`upgrade` result. Both returned status 1 and performed no package mutation.
- **Validation:** Strict selected-change validation, inventory validation, syntax checks, and `git diff --check` passed. The modified distribution delta remains archive-applicable: it preserves the eight accepted scenarios and adds only the reviewed compatibility and release-binding scenarios.
- **Proportionality:** The final regime uses one expanded classifier table, one pure binding matrix, one small pre-tag Git fixture, the existing shared-hook matrix, and existing documentation/distribution checks. No new test file, duplicated full setup journey, automatic global Pi operation, release publication, or integration tier was added.
- **Acceptance:** Automated delivery evidence is stable. Human Acceptance 1–2 and publication remain explicit retained gates.
