## MODIFIED Requirements

### Requirement: Plan review destination placement is verified and native operation needs no Paseo
The destination session, started by the owner or by an owner-approved session-handoff launch defined by `governed-work`, then verifies generic Git placement, process cwd, same-branch ambiguity, active operations, actual startup cwd and canonical `PASEO_AGENT_CWD` before review-record mutation. For native non-Paseo operation it SHALL preserve ordinary generic placement without requiring Paseo installation, daemon, provider, model, version, inventory, workspace, agent identifier, or startup-cwd evidence.

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

### Requirement: Plan Review creates no reviewer branch or replacement agent
Plan Review SHALL NOT create a reviewer branch or durable reviewer workspace, duplicate the canonical workspace, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through an owner-approved session-handoff launch or the local `pi-reviewer` route defined by `governed-review`, or accept command-specific cwd as session placement.

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

#### Scenario: Owner approves launching the Plan Review destination
- **WHEN** a Paseo-bound Plan Review transfer or the stable-plan handoff to Change Execute is a covered handoff and the owner has approved the launch
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Plan Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation

### Requirement: Isolated plan review maps rigor to requested reasoning
When Stage 1 is isolated, the selected rigor SHALL inform the reasoning level
the agent recommends in the local-or-external question and SHALL remain
distinct from model availability and context independence. Rigor SHALL NOT
select a pair; Deep challenge and Adversarial premise review SHOULD be
recommended with high reasoning.

#### Scenario: Deep challenge selects a stronger reasoning setting
- **WHEN** Plan Review selects Deep challenge and asks the local-or-external question
- **THEN** its recommended local pair uses high reasoning, only the owner's selection is requested, and requested and actual settings are recorded when known

### Requirement: Bounded plan Stage 1 dispatches no profile and fallbacks are recorded
Bounded Stage 1 SHALL NOT dispatch a profile. An unavailable local reviewer
SHALL follow the external-reviewer route without weakening the declared review
tier.

#### Scenario: Host substitutes the requested review model
- **WHEN** the local reviewer cannot provide the owner-selected pair
- **THEN** Plan Review substitutes no model, keeps its declared rigor, and follows the external-reviewer route under `governed-review`, recording the reason

### Requirement: Every Plan Review records proportional rigor
Plan Review SHALL calibrate every isolated and bounded review from scope,
risk, complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value. It SHALL record Verification, Focused challenge, Deep
challenge, or Adversarial premise review and the reasons the selected depth is
sufficient.

#### Scenario: Small bounded correction is directly provable
- **WHEN** the changed and affected surfaces are narrow, reversible, and have direct proof
- **THEN** Plan Review may select Verification even though review remains mandatory

#### Scenario: Plan is high risk and alternative-rich
- **WHEN** failure is hard to reverse and several credible approaches could improve the result
- **THEN** Plan Review selects Adversarial premise review and composes read-only Explore

#### Scenario: Plan length is high but risk is low
- **WHEN** a plan has many files or tasks but little uncertainty or consequential alternative value
- **THEN** Plan Review does not select rigor from size alone

#### Scenario: Deep challenge selects a stronger reasoning setting
- **WHEN** Plan Review selects Deep challenge and asks the local-or-external question
- **THEN** its recommended local pair uses high reasoning, only the owner's selection is requested, and requested and actual settings are recorded when known

#### Scenario: Host substitutes the requested review model
- **WHEN** the local reviewer cannot provide the owner-selected pair
- **THEN** Plan Review substitutes no model, keeps its declared rigor, and follows the external-reviewer route under `governed-review`, recording the reason
