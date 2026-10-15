## REMOVED Requirements

### Requirement: Agents do not bypass the helper
**Reason**: Replaced by "Agents use the helper first and offer approved direct launches", which adds an owner-approved direct launch offer when the helper cannot start a needed session.
**Migration**: Follow the replacement requirement; helper-first and the `paseo send` prohibition are preserved.

## ADDED Requirements

### Requirement: Agents use the helper first and offer approved direct launches
An agent SHALL use the helper whenever a lifecycle or work launch fits and SHALL NOT use direct Paseo commands to get around it. When a needed session cannot be started by the helper, the agent SHALL proactively offer an owner-approved direct `paseo run`, run only approved launches, and otherwise return the prompt. `paseo send` to an existing session remains prohibited.

#### Scenario: Helper launch fits
- **WHEN** a lifecycle or work launch covers the needed session
- **THEN** the agent uses the helper and offers no direct launch

#### Scenario: No helper launch fits
- **WHEN** a new session is requested or would help the owner's request, and no helper launch covers it
- **THEN** the agent offers the session without waiting to be asked, stating exactly what it will do, the full prompt it will receive, and its provider, model and thinking level, and asks for approval
- **AND** the raw command need not be shown, and one offer may list several sessions
- **AND** it runs `paseo run` only after approval, exactly as described

#### Scenario: Offer declined or unanswered
- **WHEN** the owner declines the offer or does not approve it
- **THEN** the agent runs no direct Paseo command and returns the prompt for the owner to start

#### Scenario: Existing session
- **WHEN** work would require messaging an existing session
- **THEN** the agent does not use `paseo send`
