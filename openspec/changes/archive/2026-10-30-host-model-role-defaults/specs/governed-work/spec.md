## MODIFIED Requirements

### Requirement: Launch models come from layered owner-configured role profiles
The session-handoff helper SHALL read role profiles from these layers, lowest priority first: the managed Kit default `.openspec-kit/config/model-roles.yaml`; the host file `$XDG_CONFIG_HOME/osgk/model-roles.yaml` (default `~/.config/osgk/`); the project overlay `.osgk/model-roles.yaml`; and, for a launch concerning a named change, `openspec/changes/<change>/model-roles.yaml`. Each higher layer SHALL replace the lower result per role and per tier, with no other merge logic.

#### Scenario: Overlay replaces one tier
- **WHEN** the Kit default gives the worker default tier one pair and the project overlay gives the worker default tier another
- **THEN** the overlay's pair is used for that tier and every other worker tier comes from the Kit default

#### Scenario: Host file applies to a project without an overlay
- **WHEN** the host file gives the worker default tier a pair and the project has no `.osgk/model-roles.yaml`
- **THEN** the worker default tier uses the host file's pair

#### Scenario: Layers apply in order
- **WHEN** the host file, the project overlay and the change overlay each give the worker default tier a different pair, and the launch concerns that change
- **THEN** the change overlay's pair is used

#### Scenario: Another change's overlay is ignored
- **WHEN** a checkout holds a change overlay for change A, and a launch from that checkout concerns change B, which has no overlay
- **THEN** change A's overlay is not read, and the project overlay's pair is used

### Requirement: An owner-named model overrides the profile
A model and reasoning level the owner names, for example "execute with X at low", SHALL be the highest-priority layer. It SHALL override every profile layer and the `launch-approval` route, apply only to that launch, and count as model and launch approval for that launch. It SHALL still be validated against the live inventory. When the owner names a model without a reasoning level, the source session SHALL ask for the level rather than take it from a profile.

#### Scenario: Owner names a model
- **WHEN** the owner names a model and reasoning level for a launch
- **THEN** that pair is used whatever any profile layer says and the selection is recorded as owner-named

#### Scenario: Owner names only a model
- **WHEN** the owner says to execute with a model but names no reasoning level
- **THEN** the source session asks for the reasoning level before launch

### Requirement: A launch-approval setting from the managed Kit default decides when the agent asks
The Kit default, the host file, the project overlay `.osgk/model-roles.yaml` and the change overlay MAY each carry one `launch-approval` setting. The value from the highest-priority layer that carries one SHALL apply, with the values `always-ask`, `ask-on-escalation` and `always-external`. It SHALL apply to lifecycle and isolated review launches alike. The Kit default SHALL be set in the managed `.openspec-kit/config/model-roles.yaml`. A missing or unknown value SHALL mean `always-ask`.

#### Scenario: Kit default applies without an overlay
- **WHEN** no host file or overlay replaces `launch-approval`
- **THEN** the setting is the managed Kit default file's `launch-approval` value for every lifecycle and review launch

#### Scenario: Host setting applies across projects
- **WHEN** the host file sets `launch-approval` and a project overlay doesn't
- **THEN** that project's launches use the host file's setting

## ADDED Requirements

### Requirement: Optional profile layers are skipped when absent and fail closed when malformed
A role first supplied by an overlay SHALL need a `default` tier. A missing host file, project overlay or change overlay SHALL be skipped. A malformed file at any layer SHALL make the merged profile unusable with `profile-invalid:<reason>`. On Windows the host layer SHALL be neither read nor seeded.

#### Scenario: Malformed host file
- **WHEN** the host file is malformed
- **THEN** the merged profile is unusable with `profile-invalid:<reason>` in every project on the host, and the owner is asked for a pair

#### Scenario: Missing optional layers
- **WHEN** no host file, project overlay or change overlay exists
- **THEN** the Kit default alone supplies the profile

### Requirement: The updater seeds the host file and never overwrites it
On Linux and macOS, after a completed install or upgrade, including a local-only one, or a run that finds the project already current, the updater SHALL create the host file from the incoming Kit defaults if nothing exists there. The created file SHALL hold `version: 1`, the Kit's `launch-approval` and every role's tiers, but no `workflows` lists. It SHALL never rewrite an existing host file, and SHALL report the path and seeding status in its result.

#### Scenario: First install creates the host file
- **WHEN** an install succeeds on a host with no host file
- **THEN** the host file is created from the Kit defaults without `workflows`, and the result reports `created`

#### Scenario: Local-only first install creates the host file
- **WHEN** an install completes into a new project with no GitHub remote on a host with no host file
- **THEN** the host file is created and the result reports `created`

#### Scenario: Edited host file survives an upgrade
- **WHEN** an upgrade succeeds on a host whose host file the owner has edited
- **THEN** the host file is unchanged byte for byte, and the result reports `exists`

#### Scenario: Seeding never decides the run
- **WHEN** a run is prepare-only, declined or failed, or seeding itself fails after a completed run
- **THEN** a prepare-only, declined or failed run seeds nothing, and a seeding failure is reported without failing the install or upgrade

### Requirement: The profile preview names the supplying layer
The `profile` preview SHALL list the layers read and, for each tier it resolves, the layer that supplied the pair. It SHALL also name the layer that supplied `launch-approval`. Owner-named selections SHALL report `owner-named` with no layer.

#### Scenario: Preview shows a host-supplied tier
- **WHEN** the host file supplies the worker default tier and nothing overrides it
- **THEN** the preview reports that tier's layer as `host`
