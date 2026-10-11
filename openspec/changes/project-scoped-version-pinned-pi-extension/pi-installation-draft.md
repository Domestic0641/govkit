# Human installation and agent qualification drafts

This is the approved correction realization for PSP-CR-H-02 through -04, not
operational authority. It supersedes the old single-guide section layout while
retaining its source/trust/session/legacy safeguards. The human portions target
`.openspec-kit/docs/install-or-upgrade.md`; the agent portion targets
`.openspec-kit/docs/pi-integration-agent.md`. Canonical installed documents own
the procedures after delivery. Keep existing Git download/verification/isolated
preparation/publication/integration procedures; update directly affected links.

## Human installation and startup

The OpenSpec Governance Kit installs project workflows and their matching Pi
extension together. This guide covers the ordinary Pi-integrated setup.

### Prepare the project and tools

For a new project, create a Git repository, connect it to its existing GitHub
remote and make an initial commit. Existing projects use their current repository
and remote. Install the required Git, Node, GitHub CLI, archive utility, OpenSpec
and Pi tools. Pi's minimum is 0.84.4; a later stable version may be used when the
required OSGK integration interfaces are compatible. Use Node 22.19.0 or newer
for the minimum Pi runtime and satisfy the installed Pi package's requirements.
Keep OpenSpec's separate exact 1.8.0 preflight requirement.

Paseo manages workspaces for the documented automatic Pi host route. Keep it
updated through its normal installation/update mechanism; OSGK validates the
actual workspace and startup route rather than an exact Paseo version number.
Recorded host versions belong in agent evidence, not the human prerequisite row.

Sign in to OpenAI Codex through Pi's normal `/login` flow to use automated
reviews. Keep account information in Pi's configuration. This prerequisite
provides the review model's access; web research is an independent optional add-on.

### Recommended web research

For project research, consider [Pi Web Access](https://github.com/nicobailon/pi-web-access)
or another trusted extension of your choice. From the intended project folder:

```sh
pi install -l npm:pi-web-access
```

The local flag chooses this project. Select a version compatible with your Pi
and use its documented provider setup. Automated reviews keep their restricted
repository-read tools. The command is an optional user-selected installation,
not an effect performed by the Kit updater.

### Install or upgrade the Kit

Follow the canonical verified release-bundle install or upgrade route and
complete its Git integration in the target project. The integrated Kit supplies
`.pi/extensions/osgk.ts`, which loads that project's bundled implementation.
Preserve existing preparation/PR/integration distinctions and managed-collision
refusals. A successful file operation alone is not completed automatic setup.

### Start Pi in the project

1. After integrating the Kit, open the intended project/worktree in Paseo and
   start Pi there through the normal supported host route.
2. If Pi asks whether to trust that project folder, review and accept its normal
   trust prompt for the intended folder. Project code loads after trust.
3. The project's bundled extension supplies OSGK's automatic guidance. If Pi
   reports an integration problem or an older OSGK selection, ask the governing
   agent to follow the dedicated integration runbook.

The person does not run resource inventories or SDK probes as a normal setup
step. A governing agent owns necessary diagnostics/qualification under its
applicable authority. Updated extension files take effect in the correctly
requalified fresh/reloaded session; existing sessions retain their recorded limits.

## Agent integration qualification

Audience: governing agents diagnosing or qualifying one designated Pi-integrated
project. Follow Governance and the receiving workflow first. This is procedure,
not permission to alter host packages/settings/trust/sessions or use credentials.

### Inspect the designated project

Run the installed read-only compatibility preflight with exact project and agent
configuration roots. Record the actual Pi version and declared minimum, protocol
revision, consumer managed integrity or qualified source-development identity,
local entry, legacy selectors and unknown launch inheritance. A greater version
number is numeric eligibility, not proof of loaded/API-compatible integration.
Report absent, below-minimum, malformed/prerelease, conflicting, missing or
incompatible state accurately; retain the existing manual route when needed.

Paseo qualification uses existing workspace metadata/cwd/Git placement and
supported launcher/startup checks. An update does not waive those checks. Do not
invent a universal exact-version pin, version-specific adapter or host crawler.

### Qualify startup within approved scope

Resolve exact-folder trust through normal Pi controls. An interactive owner may
accept Pi's prompt; noninteractive startup needs the exact applicable saved trust
or a separately approved supported route. Never silently expand parent trust.
Start/reload only named authorized sessions. Capture actual OSGK sourceInfo,
complete loaded-resource inventory and errors where the supported host exposes
it. When required inventory is unavailable in RPC, use the existing public native
SDK paired method only under demonstrably matched inputs and separately bounded
resource/session authority. Distinguish direct SDK cardinality from actual host
provenance and cross-process inference. Preserve unknown/missing selections and
all errors before assertions. This is not a recurring human installation action.

Qualify native action/session/history and source binding independently, retaining
fixed provider/model/profile/tool containment. A missing SDK interface or broken
protocol/source/session contract stops the relevant operation explicitly. Report
which interface/operation is incompatible and use the existing manual route;
do not add silent provider substitution, weaker containment or automatic downgrade.
Faithful model-bound behavior still needs separately authorized evidence when
no-model observations cannot establish it. Keep actual versions in evidence.

### Handle a legacy selection

Before trusted bundled startup, apply the complete [transition realization](transition-plan.md)
A through F. Deliver it in this agent runbook with inventory, participating-project
preparation, one exact grouped owner approval, quiescence, dependent filter and
direct-resource retirement, supported package removal, fresh source/session
qualification and recovery in their original order. Preserve every unrelated
resource, source exception, unknown dependent and partial-result boundary.
Link canonical human installation and manual Governance rather than copying them.
Historical inventories and observations remain in the active change's evidence;
the distributed runbook retains the procedure for future agents handling old installs.
