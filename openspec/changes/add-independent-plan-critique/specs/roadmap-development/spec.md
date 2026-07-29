## ADDED Requirements

### Requirement: Proportional independent roadmap review
After roadmap exploration, `roadmap-develop` SHALL assemble the complete
objective, audience, evidence, assumptions, options, recommendation, minimum sequence, boundaries,
dependencies, conflict and parallelization assessment, primary real-use
scenarios, proof limitations, rejected paths, proposed artifact locations, and
revision triggers, `roadmap-develop` SHALL apply the independent-review
section of the shared planning-and-exploration standard before requesting
owner approval.

It SHALL require review when important architecture or system boundaries,
elevated risk, significant complexity or scope, costly-to-reverse objective or
sequence choices, consequential dependencies or conflicts, several credible
strategies, unfamiliar or volatile external behavior, material evidence gaps,
or another shared-standard required condition shapes the recommendation. It
SHALL skip review only when every shared-standard `not needed` condition is
established, including for a clear status, wording, or mechanically determined
sequence update with no consequential strategic effect. Roadmap item count,
document length, or another size measure SHALL NOT determine the result by
itself.

#### Scenario: Consequential roadmap requires review
- **WHEN** a completed roadmap recommendation includes important architecture, elevated risk, significant complexity or scope, costly sequencing, consequential dependency structure, several credible strategies, or material evidence gaps
- **THEN** roadmap development records `required` and obtains independent review before requesting owner approval

#### Scenario: Borderline roadmap recommends review
- **WHEN** a roadmap recommendation has material expected review value but no required trigger
- **THEN** roadmap development records `recommended`, identifies the reasons, and runs review autonomously when a context-isolated reviewer is available

#### Scenario: Clear roadmap update skips review
- **WHEN** a roadmap status, wording, or mechanically determined sequence update meets every shared-standard `not needed` condition
- **THEN** roadmap development records the reasons and proceeds through its existing quality and approval boundary without autonomous independent review

#### Scenario: Roadmap size alone does not trigger review
- **WHEN** item count, document length, or support-material size is the only apparent complexity signal
- **THEN** roadmap development applies the shared consequence, uncertainty, decision-cost, boundary, reversibility, and proof criteria instead of assigning a category from that count

### Requirement: Roadmap-review authority and reconciliation
When independent review runs, `roadmap-develop` SHALL use the shared standard's
bounded packet, context isolation, review dimensions, prioritized findings,
verdict, and read-only boundary. The packet SHALL contain the completed but
not yet approved recommendation and its focused evidence, not the planning
conversation or private reasoning. It SHALL bound the objective and read-only
authority while allowing the reviewer to inspect directly relevant repository
sources and current primary documentation needed to verify architecture,
package, framework, service, feasibility, or external-behavior claims.

The reviewer SHALL challenge the premise and selected strategy, identify
existing behavior that may already solve the problem, and compare credible
alternative objectives, sequences, architectures, built-ins, packages,
services, and build-versus-reuse choices. Consequential choices SHALL compare
two or three materially distinct approaches, including minimal and durable
routes where they differ.

`roadmap-develop` SHALL own every recommendation edit and disposition. It SHALL
reconcile accepted findings and repeat its objective, minimum-sequence,
change-boundary, dependency, conflict, parallelization, proof, support-brief,
and artifact-path checks before requesting owner approval. Unresolved blocking
findings and required human decisions SHALL prevent the approval request.
Optional preference alone SHALL NOT block it.

When model selection is available, roadmap development SHALL prefer a reviewer
more capable than the planner. For Codex it SHALL recommend `gpt-5.6-sol` with
medium reasoning as the minimum useful configuration and high reasoning for
highly complex, cross-boundary, high-risk, or weak-evidence recommendations.
It SHALL record the actual configuration or limitation.

After the owner approves and the roadmap is written, the skill SHALL record a
concise classification, reviewer isolation, verdict, material dispositions,
final result, and limitations in the roadmap's decision or evidence section.
It MAY preserve material detail in a support brief when the roadmap standard's
support-brief test is satisfied by the combined reasoning, but SHALL NOT create
a ceremonial brief solely for review metadata. Independent review SHALL NOT
approve the objective, sequence, artifact paths, or writes on the owner's
behalf.

#### Scenario: Reviewer challenges the strategic recommendation
- **WHEN** review is required or recommended and a context-isolated reviewer is available
- **THEN** one read-only reviewer receives the bounded roadmap packet, reports prioritized findings and a verdict, and makes no project-owned write

#### Scenario: Roadmap agent reconciles findings before approval
- **WHEN** the reviewer returns findings
- **THEN** roadmap development records dispositions in its pending recommendation, corrects affected strategy, repeats its quality checks, and asks the owner to approve only the reconciled result

#### Scenario: Review does not replace owner approval
- **WHEN** independent roadmap review returns `clear`
- **THEN** roadmap development still requests the owner's approval for the objective, sequence, artifact paths, and project-owned writes

#### Scenario: Approved roadmap records the review result
- **WHEN** the owner approves the reconciled recommendation and roadmap artifacts are written
- **THEN** the roadmap records the concise review result and uses a support brief for material detail only when that brief is otherwise warranted

#### Scenario: Material roadmap correction invalidates review
- **WHEN** reconciliation materially changes the objective, architecture, boundary, dependency, sequence, risk, proof, or recommendation surface the reviewer assessed
- **THEN** roadmap development obtains a focused fresh review of the invalidated surface before requesting approval

#### Scenario: Roadmap reviewer compares stronger strategies
- **WHEN** a consequential roadmap recommendation selects among credible architectures, sequences, dependencies, packages, services, or reuse routes
- **THEN** the reviewer compares materially distinct alternatives and grounds current dependency or ecosystem claims in primary sources

### Requirement: Honest roadmap continuation without an isolated reviewer
When required roadmap review lacks an isolated reviewer, `roadmap-develop` SHALL
NOT create a project-owned artifact merely to preserve
an unapproved recommendation. It SHALL return a self-contained copyable
fresh-task prompt that embeds the provisional recommendation, facts,
assumptions, options, evidence references, limitations, and packet manifest
and instructs the owner to invoke `roadmap-develop` for the named objective in
a fresh task. The prompt SHALL state the read-only boundary, preferred model,
review dimensions, required output, and prohibition on inheriting the prior
conversation. The fresh owner invocation SHALL
re-establish roadmap-development authority. The fresh agent SHALL form its
review before revising or presenting the recommendation and SHALL preserve the
existing no-write-before-owner-approval boundary.

Same-context self-review MAY be advisory but SHALL NOT satisfy independence.
Repository state alone SHALL NOT resume roadmap development. Only an exact
governance override MAY waive required review.

When review is recommended and no isolated reviewer is available,
roadmap development SHALL state the limitation and return the useful
recommendation with the fresh-task option and the option to proceed without
review. Proceeding SHALL be recorded as declining a recommendation, not
waiving a prerequisite.

#### Scenario: Required roadmap review waits for a fresh task
- **WHEN** roadmap review is required and no context-isolated reviewer is available
- **THEN** roadmap development returns the self-contained copyable prompt without writing an unapproved roadmap recommendation

#### Scenario: Fresh task completes pending roadmap review
- **WHEN** the owner invokes roadmap development for the named objective with the bounded packet in a fresh task
- **THEN** the fresh agent establishes authority, produces findings before revising the recommendation, and preserves the later owner-approval requirement for every project-owned write

#### Scenario: Recommended roadmap review is unavailable
- **WHEN** roadmap review is recommended but no isolated reviewer is available
- **THEN** roadmap development records the limitation and asks the owner to choose fresh-task review or proceeding without the recommendation

#### Scenario: Owner waives required roadmap review
- **WHEN** the owner gives an exact override naming the objective, requested roadmap result, and independent plan-review prerequisite
- **THEN** roadmap development records review as waived with its known limitation and SHALL NOT describe it as passed
