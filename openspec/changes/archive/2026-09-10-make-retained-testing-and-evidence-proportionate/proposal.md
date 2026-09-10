## Why

OSGK already asks changes to add tests only for named risks, choose narrow evidence, and reuse unaffected broad results, but governed development does not apply one complete proportional rule across proposing, building, and retaining verification. In particular, planning and review do not require a durable justification for the continuing cost of materially expensive retained test families. Roadmap Item 6 requires the strengthened shared rule to be installed through its thin lifecycle consumers and then applied across OSGK's own repository suite, producing concrete cleanup and direct evidence that the rule works before the CLI experiment adds more tests.

The owner confirmed the repository-wide cleanup requirement and approved the roadmap-correction-to-Change-Initiate sequence. The archived [`proportional-test-evidence-architecture`](../../../improvements/archive/2026-09-06-proportional-test-evidence-architecture/improvement.md) packet and its family assessment are advisory starting evidence; current source and accepted contracts remain decisive.

## What Changes

- Require governed planning, execution, and review to apply one proportional tests-and-verification rule when tests or their supporting apparatus are proposed, built, and retained. Named examples include unit and integration tests, fixtures, mocks, snapshots, harnesses, and temporary or canary repositories; the examples are illustrative, not exhaustive.
- Match the evidence effort and combined construction, setup, execution, diagnosis, cleanup, and maintenance burden to the importance of the accepted behavior and its credible regression risk. Use the cheapest faithful method and keep ordinary cheap checks lightweight; fast runtime alone does not establish low burden.
- Require planning and review to justify each materially expensive retained test or verification family by its accepted claim, credible recurring regression risk, distinct value, cheapest faithful level, combined recurring burden, intentional execution trigger, and reconsideration or retirement condition.
- Require an explicit promotion decision before decision-investigation apparatus becomes permanent product verification.
- Require broad verification only for a named changed shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface, or comparable risk that narrower evidence cannot cover; otherwise reuse applicable evidence.
- Permit retained fixture trees and temporary or canary repositories only when they are the cheapest faithful way to exercise a named behavior or risk. Repository-shaped apparatus must protect repository-level behavior such as discovery, installation, upgrade, or recovery, and remain bounded to the necessary contents and lifecycle.
- Treat an exact word, phrase, heading, or prose pattern as an automated-test contract only when a machine consumes that exact text or stable syntax. Finding ordinary prose in a document does not prove writing quality, procedural compliance, sound judgment, or that a governed event occurred; verify those claims through the actual artifact, behavior, record, or review.
- Apply the new responsibility to every OSGK repository test family. Recheck the current suite and accepted contracts, record a proportionate family-level decision, and simplify, consolidate, re-tier, or remove tests where recurring cost no longer earns distinct protection.
- Put the complete test-admission procedure in the shared Testing and Evidence rule. Require a project to create or reuse discoverable project-owned family guidance when it retains materially expensive families or repository-shaped apparatus, or when several families need durable explanation for safe maintenance. Small projects with only straightforward cheap tests need no separate guide. Project guidance records current family rationale; an executable inventory, when present, remains the sole owner of file and tier membership.
- Preserve risk-justified installation, upgrade, archive, release, privacy, recovery, platform, and integration coverage. Repository-wide assessment does not require every family to change.
- Keep decision investigation, retained automated verification, and Human Acceptance separate. Add no test registry, quota, score, classifier, automatic deletion policy, or orchestration system.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: Require proposed tests and materially expensive retained families or apparatus promotions to receive a proportionate justification in the Evidence and Acceptance Plan, informed by current project testing guidance when it exists.
- `plan-review`: Independently challenge proposed-test proportionality, retained-family value, family placement, broad-rerun necessity, and reconsideration conditions before declaring a plan stable.
- `change-execution`: Build approved tests proportionately, maintain current project family guidance when its meaning changes, install the shared rule before applying it to the repository suite, and preserve named regression protection and truthful evidence.
- `change-review`: Verify proportionate delivery, current guidance and inventory coherence, repository-wide application of the installed rule, concrete cleanup, before-and-after evidence, and justified retention without inferring Human Acceptance.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Machine-consumed test contracts remain focused and behavioral

- **Check:** Run focused executable cases only for stable machine-consumed interfaces affected by the correction, such as parsers, commands, required markers or fields, and resolvable links. Exercise the behavior the consumer depends on rather than encoding the canonical writing guidance as a list of required words or phrases.
- **Expected result:** Each affected machine interface behaves under conforming and relevant nonconforming inputs. The result claims only that interface behavior; it does not claim that plans or reviews applied the proportional rule, that prose is good, or that a governed event occurred. Change Review verifies actual application from the completed artifacts, family decisions, delivery, and evidence record; Human Acceptance remains separate.

#### Automated Evidence 2: Repository-wide OSGK family coverage is explicit

- **Check:** Reconcile the executable test inventory and all repository test files with the maintained project testing guide and delivered cleanup decisions.
- **Expected result:** Every OSGK test family is covered exactly once by a current retention, simplification, consolidation, re-tiering, or removal decision; the guide explains current family meaning while the inventory alone owns file and tier membership.

#### Automated Evidence 3: Cleanup preserves accepted protection

- **Check:** Run affected tests first, then the smallest broader suites required by changed shared assumptions, test infrastructure, and integration or release boundaries. Compare the before-and-after inventory, execution tiers, and representative results.
- **Expected result:** The suite is concretely simpler or cheaper to maintain or run, while each retained or replacement check still protects its named accepted behavior and credible regression risk. Unaffected evidence is reused with its applicability recorded.

#### Automated Evidence 4: Source, specifications, and distribution remain coherent

- **Check:** Run strict OpenSpec validation, focused standards/specification and inventory checks, documentation and distribution validation, link checks, and `git diff --check`.
- **Expected result:** Canonical rules, thin lifecycle invocations, accepted behavior deltas, maintained project testing guidance, executable inventory, and distributed surfaces agree without duplicate membership data or new test-management machinery.

### Human Acceptance

#### Human Acceptance 1: Repository-wide cleanup is useful and preserves necessary protection

- **Observation or decision:** Review the completed family assessment, concrete test changes, before-and-after evidence, retained high-value coverage, and remaining limitations.
- **Expected result:** The owner accepts that the OSGK suite received useful repository-wide cleanup and that the result preserves necessary regression protection. An inventory or recommendations without delivered cleanup do not satisfy this acceptance requirement.
- **Timing:** After delivery and independent Change Review, before completion.

#### Human Acceptance 2: The repository cleanup demonstrates the shared rule in use

- **Observation or decision:** Inspect the maintained project testing guide, this change's repository-wide family assessment, cleanup decisions, lifecycle application of the shared rule, and evidence for proposed, built, retained, simplified, consolidated, re-tiered, or removed tests and apparatus, including the treatment of fixtures, temporary or canary repositories, and prose-presence assertions.
- **Expected result:** The owner accepts that the installed shared rule and thin consumers produced useful proportional decisions across the current suite: broad verification remains only for a named changed assumption or boundary, unaffected evidence is reused without obscuring an important risk, and concrete cleanup preserves necessary protection.
- **Timing:** After delivery and independent Change Review, before completion.

## Impact

The planned implementation affects the canonical testing-and-evidence standard, thin Change Initiate, Plan Review, Change Execute, and Change Review instructions, the four corresponding accepted capabilities, `docs/testing.md`, `docs/README.md`, both applicable documentation maps, directly affected distributed copies, the repository test inventory and test suite, and focused evidence for the new contracts. Exact family changes remain evidence-led delivery decisions within this approved repository-wide boundary. The correction specifically requires reassessment of fixtures, mocks, snapshots, harnesses, temporary or canary repositories, and tests whose only assertion is that ordinary prose contains prescribed wording.

Dagster and other repositories remain outside scope. The change does not weaken safety, permission, privacy, migration, recovery, integration, platform, or release proof; impose universal tiers or thresholds; or initiate Item 8.
