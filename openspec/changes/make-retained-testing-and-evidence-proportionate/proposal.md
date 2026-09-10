## Why

OSGK already asks changes to add tests only for named risks, choose narrow evidence, and reuse unaffected broad results, but governed development does not apply one complete proportional rule across proposing, building, and retaining verification. In particular, planning and review do not require a durable justification for the continuing cost of materially expensive retained test families. Roadmap Item 6 requires the strengthened shared rule to be installed through its thin lifecycle consumers and then applied across OSGK's own repository suite, producing concrete cleanup and direct evidence that the rule works before the CLI experiment adds more tests.

The owner confirmed the repository-wide cleanup requirement and approved the roadmap-correction-to-Change-Initiate sequence. The archived [`proportional-test-evidence-architecture`](../../../improvements/archive/2026-09-06-proportional-test-evidence-architecture/improvement.md) packet and its family assessment are advisory starting evidence; current source and accepted contracts remain decisive.

## What Changes

- Require governed planning, execution, and review to apply one proportional verification rule when tests are proposed, built, and retained: match the evidence effort and recurring cost to the importance of the accepted behavior and its credible regression risk, use the cheapest faithful method, and keep ordinary cheap checks lightweight.
- Require planning and review to justify each materially expensive retained verification family by its accepted claim, credible recurring regression risk, distinct value, cheapest faithful level, recurring burden, intentional execution trigger, and reconsideration or retirement condition.
- Require an explicit promotion decision before decision-investigation apparatus becomes permanent product verification.
- Require broad verification only for a named changed shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface, or comparable risk that narrower evidence cannot cover; otherwise reuse applicable evidence.
- Apply the new responsibility to every OSGK repository test family. Recheck the current suite and accepted contracts, record a proportionate family-level decision, and simplify, consolidate, re-tier, or remove tests where recurring cost no longer earns distinct protection.
- Preserve risk-justified installation, upgrade, archive, release, privacy, recovery, platform, and integration coverage. Repository-wide assessment does not require every family to change.
- Keep decision investigation, retained automated verification, and Human Acceptance separate. Add no test registry, quota, score, classifier, automatic deletion policy, or orchestration system.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: Require proposed tests and materially expensive retained families or apparatus promotions to receive a proportionate justification in the Evidence and Acceptance Plan.
- `plan-review`: Independently challenge proposed-test proportionality, retained-family value, broad-rerun necessity, and reconsideration conditions before declaring a plan stable.
- `change-execution`: Build approved tests proportionately, install the shared rule before applying it to the repository suite, and preserve named regression protection and truthful evidence.
- `change-review`: Verify proportionate delivery, repository-wide application of the installed rule, concrete cleanup, before-and-after evidence, and justified retention without inferring Human Acceptance.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Proposed, built, and retained verification decisions are proportionate

- **Check:** Run focused conforming and nonconforming cases against the canonical testing standard and thin lifecycle consumers for tests proposed in a plan, built during execution, retained as a materially expensive family, or promoted from decision apparatus.
- **Expected result:** Each lifecycle point applies the shared proportional rule. Proposed and built tests identify the accepted behavior, credible risk, and cheapest faithful method without burdening ordinary cheap checks; a materially expensive family cannot be retained or promoted without the complete family justification and reconsideration condition.

#### Automated Evidence 2: Repository-wide OSGK family coverage is explicit

- **Check:** Reconcile the current test inventory and all repository test files with the delivered family assessment and cleanup decisions.
- **Expected result:** Every OSGK test family is covered exactly once by a current retention, simplification, consolidation, re-tiering, or removal decision, with no claim that every family must change.

#### Automated Evidence 3: Cleanup preserves accepted protection

- **Check:** Run affected tests first, then the smallest broader suites required by changed shared assumptions, test infrastructure, and integration or release boundaries. Compare the before-and-after inventory, execution tiers, and representative results.
- **Expected result:** The suite is concretely simpler or cheaper to maintain or run, while each retained or replacement check still protects its named accepted behavior and credible regression risk. Unaffected evidence is reused with its applicability recorded.

#### Automated Evidence 4: Source, specifications, and distribution remain coherent

- **Check:** Run strict OpenSpec validation, focused standards/specification and inventory checks, distribution synchronization and validation, link checks, and `git diff --check`.
- **Expected result:** Canonical rules, thin lifecycle invocations, accepted behavior deltas, test inventory, and distributed surfaces agree without new test-management machinery.

### Human Acceptance

#### Human Acceptance 1: Repository-wide cleanup is useful and preserves necessary protection

- **Observation or decision:** Review the completed family assessment, concrete test changes, before-and-after evidence, retained high-value coverage, and remaining limitations.
- **Expected result:** The owner accepts that the OSGK suite received useful repository-wide cleanup and that the result preserves necessary regression protection. An inventory or recommendations without delivered cleanup do not satisfy this acceptance requirement.
- **Timing:** After delivery and independent Change Review, before completion.

#### Human Acceptance 2: The repository cleanup demonstrates the shared rule in use

- **Observation or decision:** Inspect this change's repository-wide family assessment, cleanup decisions, lifecycle application of the shared rule, and evidence for proposed, built, retained, simplified, consolidated, re-tiered, or removed verification.
- **Expected result:** The owner accepts that the installed shared rule and thin consumers produced useful proportional decisions across the current suite: broad verification remains only for a named changed assumption or boundary, unaffected evidence is reused without obscuring an important risk, and concrete cleanup preserves necessary protection.
- **Timing:** After delivery and independent Change Review, before completion.

## Impact

The planned implementation affects the canonical testing-and-evidence standard, thin Change Initiate, Plan Review, Change Execute, and Change Review instructions, the four corresponding accepted capabilities, directly affected documentation and distributed copies, the repository test inventory and test suite, and focused verification for the new contracts. Exact family changes remain evidence-led delivery decisions within this approved repository-wide boundary.

Dagster and other repositories remain outside scope. The change does not weaken safety, permission, privacy, migration, recovery, integration, platform, or release proof; impose universal tiers or thresholds; or initiate Item 8.
