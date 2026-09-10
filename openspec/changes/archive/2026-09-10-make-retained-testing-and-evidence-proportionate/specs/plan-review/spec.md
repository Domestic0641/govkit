## ADDED Requirements

### Requirement: Plan Review challenges proposed and retained tests and verification proportionality
Plan Review SHALL verify that the shared rule's proportional guidance threshold was applied and, when guidance is required but absent, SHALL require its planned creation or reuse before stability.
Plan Review SHALL independently assess whether proposed tests and supporting apparatus match the importance of the accepted behavior and its credible regression risk and use the cheapest faithful method. When current project test-family guidance exists, Plan Review SHALL verify that the plan consulted it and the executable inventory, challenge whether an existing family faithfully covers the risk, reject redundant tests justified only by family membership, and require a planned guidance update when family meaning changes. It SHALL assess each materially expensive retained family and each proposed promotion of decision apparatus against the accepted claim, credible recurring risk, distinct value, cheapest faithful level, combined construction, setup, execution, diagnosis, cleanup, and maintenance burden, execution trigger, and reconsideration condition. Fixture trees and temporary or canary repositories SHALL be justified by a named repository-level behavior and bounded contents and lifecycle. Plan Review SHALL accept exact-text assertions as tests only for stable machine-consumed contracts and SHALL NOT accept ordinary prose presence as proof of writing quality, procedural compliance, judgment, or a governed event. It SHALL require broad verification only when a named changed assumption, shared component, integration or release boundary, migration risk, test-infrastructure surface, or comparable risk makes narrower evidence insufficient, and SHALL accept reuse of unaffected evidence when its basis, assumptions, and claims remain applicable.

#### Scenario: A proposed test exceeds the risk it protects
- **WHEN** a plan proposes verification whose construction or recurring burden is not justified by the importance of the accepted behavior and credible regression risk
- **THEN** Plan Review requires a cheaper faithful method or a corrected justification before stability

#### Scenario: Broad verification has a named affected boundary
- **WHEN** a plan identifies a changed shared assumption or boundary that narrower evidence cannot cover
- **THEN** Plan Review may accept the broader check with its trigger and protected claim recorded

#### Scenario: Broad verification repeats unchanged evidence
- **WHEN** a plan proposes a broad rerun without an invalidated assumption or named affected shared risk
- **THEN** Plan Review requires reuse of the applicable evidence or a corrected justification before stability

#### Scenario: Retention relies on sunk cost or test existence
- **WHEN** a materially expensive family is justified only because it already exists, was costly to build, increases coverage, or appears rigorous
- **THEN** Plan Review rejects that justification as insufficient

#### Scenario: Fast apparatus has substantial lifecycle burden
- **WHEN** a fixture, harness, or canary repository runs quickly but is costly to author, synchronize, diagnose, clean up, or maintain
- **THEN** Plan Review treats it as materially expensive and requires the complete family account

#### Scenario: Prose presence is offered as compliance evidence
- **WHEN** a plan proposes searching ordinary guidance for prescribed wording as proof that a writing or governance rule was followed
- **THEN** Plan Review rejects the evidence method unless the exact text is a stable machine-consumed interface

#### Scenario: A new family bypasses current project guidance

- **WHEN** a plan proposes a new family without showing why documented existing families cannot faithfully cover the risk
- **THEN** Plan Review requires reuse of an existing family or a proportionate new-family justification and guidance update before stability
