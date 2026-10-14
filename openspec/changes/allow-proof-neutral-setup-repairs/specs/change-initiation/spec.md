## ADDED Requirements

### Requirement: Proof grants separate proof-neutral setup repairs from proof changes
When a plan grants paid or external proof effects, Change Initiate SHALL write recovery terms that name what the proof holds fixed and separate proof-neutral setup repairs, which Execute makes within the grant's existing retries, from repairs that touch the proof, which go to the owner. The plan SHALL NOT freeze setup the proof does not test merely to protect the proof. The rule SHALL NOT add retries or relax approval of paid or external effects.

#### Scenario: A setup repair stays in Execute
- **WHEN** a granted proof run fails before its proof-bearing action because of a setup defect with a known cause, such as a missing fixture repository marker or non-canonical remote metadata, and the repair leaves unchanged the claim, behavior under test, prompts or inputs, code or skill under test, model or tools, effect targets and limits, and success and failure conditions
- **THEN** Execute makes the repair without another owner decision, rechecks the setup, records the repair and keeps the invalid run before spending a retry the grant already permits

#### Scenario: A repair that touches the proof escalates
- **WHEN** a proposed repair would change any of those fixed items, responds to an observed result, has an unknown cause, or would need more runs, spend or effects than the grant allows
- **THEN** Execute stops before another attempt and asks the owner
