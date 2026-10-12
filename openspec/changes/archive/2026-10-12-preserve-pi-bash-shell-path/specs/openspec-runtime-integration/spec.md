## ADDED Requirements

### Requirement: OSGK Bash preserves supported Pi shell configuration

For qualified ordinary Pi-through-Paseo sessions whose Bash configuration is represented by persisted global and trusted-project settings, the OSGK Bash wrapper SHALL resolve shellPath through Pi's public settings API and forward it to native Bash. The selected source SHALL match the qualified session's actual agent directory and project-trust context. OSGK SHALL NOT apply untrusted project settings, grant trust, write settings, hard-code host paths, implement independent precedence or introduce alternative shell discovery. Genuinely absent configured paths SHALL retain native discovery and its failure behavior; invalid explicit paths SHALL retain native refusal without fallback. Applicable settings read/parse errors SHALL cause bounded refusal before command execution, without raw settings contents or unnecessary private paths. Configured execution SHALL preserve output, cancellation, temporary transport cleanup, Governance session/source/tool-call correlation and project-pinned OpenSpec routing. Fresh file-backed resolution SHALL NOT establish parity with arbitrary SDK parent managers, parent-only overrides or independently selected directories without supported-interface qualification. This contract SHALL NOT imply PowerShell or universal shell interception support.

#### Scenario: Explicit configured Bash is outside executable search paths
- **WHEN** a qualified Pi session has a valid configured Bash path from its qualified matching persisted settings source outside its inherited executable search path
- **THEN** OSGK's Bash tool executes through that configured Bash and preserves Governance correlation and project-selected OpenSpec routing

#### Scenario: Trusted project overrides the global shell path
- **WHEN** global and project Bash paths differ and the actual current project is trusted by Pi
- **THEN** OSGK uses Pi's effective project setting without a separate settings-precedence algorithm

#### Scenario: Untrusted project cannot choose a shell
- **WHEN** a project supplies a Bash path but Pi does not trust that project
- **THEN** OSGK excludes that project setting and retains the applicable global setting or native default discovery without granting trust

#### Scenario: No explicit shell is configured
- **WHEN** applicable settings are readable and Pi has no configured Bash path
- **THEN** OSGK delegates default discovery and its failure behavior to Pi unchanged

#### Scenario: Explicit path is invalid despite an available default
- **WHEN** an effective configured Bash path is invalid and another Bash could be discovered
- **THEN** OSGK preserves native refusal and does not run the command through the alternative

#### Scenario: Current execution context changes
- **WHEN** the Bash tool executes after the project cwd, persisted settings or actual project trust changes on the qualified persisted-settings route
- **THEN** it resolves configuration for that current context instead of reusing a previous project's shell selection, without claiming equivalence with an unreloaded parent cache

#### Scenario: Configured selection cannot be read reliably
- **WHEN** an applicable persisted settings source has a read or parse error
- **THEN** OSGK refuses the requested command with a bounded diagnostic, does not discover an alternate shell, cleans temporary transport and releases per-call overlap state
