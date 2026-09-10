## ADDED Requirements

### Requirement: Plan Review challenges proposed and retained verification proportionality
Plan Review SHALL independently assess whether proposed automated verification matches the importance of the accepted behavior and its credible regression risk and uses the cheapest faithful method. It SHALL assess each materially expensive retained verification family and each proposed promotion of decision apparatus against the accepted claim, credible recurring risk, distinct value, cheapest faithful level, recurring burden, execution trigger, and reconsideration condition. It SHALL require broad verification only when a named changed assumption, shared component, integration or release boundary, migration risk, test-infrastructure surface, or comparable risk makes narrower evidence insufficient, and SHALL accept reuse of unaffected evidence when its basis, assumptions, and claims remain applicable.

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
