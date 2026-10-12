## ADDED Requirements

### Requirement: OSGK Bash preserves effective Pi shell configuration

The ordinary OSGK Pi Bash wrapper SHALL use Pi's effective configured Bash shell path, respecting global/project precedence, the active agent configuration directory and actual project trust. It SHALL NOT apply untrusted project shell settings, grant trust, write settings, hard-code host paths or introduce shell discovery. Without an effective configured path it SHALL retain Pi's native discovery. An invalid explicit path SHALL retain native refusal without silent fallback. Configured execution SHALL preserve native output, cancellation and cleanup, Governance session/source/tool-call correlation and project-pinned OpenSpec routing. This contract SHALL NOT imply PowerShell or universal shell interception support.

#### Scenario: Explicit configured Bash is outside executable search paths
- **WHEN** a qualified Pi session has a valid effective Bash path outside its inherited executable search path
- **THEN** OSGK's Bash tool executes through that configured Bash and preserves Governance correlation and project-selected OpenSpec routing

#### Scenario: Trusted project overrides the global shell path
- **WHEN** global and project Bash paths differ and the actual current project is trusted by Pi
- **THEN** OSGK uses Pi's effective project setting without a separate settings-precedence algorithm

#### Scenario: Untrusted project cannot choose a shell
- **WHEN** a project supplies a Bash path but Pi does not trust that project
- **THEN** OSGK excludes that project setting and retains the applicable global setting or native default discovery without granting trust

#### Scenario: No explicit shell is configured
- **WHEN** Pi has no effective configured Bash path
- **THEN** OSGK delegates default discovery and its failure behavior to Pi unchanged

#### Scenario: Explicit path is invalid despite an available default
- **WHEN** an effective configured Bash path is invalid and another Bash could be discovered
- **THEN** OSGK preserves native refusal and does not run the command through the alternative

#### Scenario: Current execution context changes
- **WHEN** the Bash tool executes after the project cwd, persisted settings or actual project trust changes
- **THEN** it resolves configuration for that current context instead of reusing a previous project's shell selection
