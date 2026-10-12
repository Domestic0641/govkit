# Execution evidence

## Result and remaining dependency

All seven execution tasks have their implementation and required proof. Local
regression checks and documentation are delivered; the approved fresh Windows
Pi-through-Paseo test now supplies corrected-source native observations and
matching persisted-source/directory/trust qualification. The sections below
preserve earlier stops as history. The final Windows section owns the completed
host result, its controlled launch conditions and restoration. Independent Change
Review and Human Acceptance 1–2 remain pending. No result here grants acceptance.

Owner authority for this run: Execute after stable corrected Plan Review,
followed by this Codex transfer. Repository is
`/home/ubuntu/Dev/openspec-governance-kit`; actual startup worktree is
`/home/ubuntu/.paseo/worktrees/2zzjpg1o/preserve-pi-bash-shell-path`, branch
`change/preserve-pi-bash-shell-path`. Immutable execution base is
`3b833e43d3ae2108915f65c239ec69e0b744c270`; original lineage base is
`4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`. Reviewed plan predecessor
`380acf7fa5ecd467060ea77d996e7f07ac1651bd` and first external review target
`2eb3ab34d58930e7e0ec2a927a43cea8707a903b` remain preserved.

## Admission and setup

The requested `paseo-workspace.mjs --change preserve-pi-bash-shell-path
--checkpoint 3b833e43d3ae2108915f65c239ec69e0b744c270 --verify-session`
passed actual-session placement before implementation and again before ledger
writes. Fresh exact-version OpenSpec preflight passed with healthy Doctor,
version 1.8.0 and qualified shared generation
`1.8.0-41596b5d1cd17f78a79ef49a6ed0f94636bc54e6fb6e8e5888cc837c8d5d22f1`.
Structured Status and Apply Instructions reported the repo-local context, four
complete planning artifacts and seven initially unchecked delivery tasks.
All reported context files, plan-review.md and research.md were read. Structured
Show and strict validation were also consumed before execution mutation.

No active Git operation or duplicate/wrong branch placement was admitted. The
only initial dirt was unrelated `.pi/git/`, retained and excluded from staging.
Telemetry's branch-relative changes do not touch the wrapper or runtime fixture;
its testing-guide addition is a separate telemetry section. The project-scoped
Pi branch has no branch-relative changes to these delivery surfaces; its
uncommitted `.pi/settings.json` is outside this worktree and is not adopted.
This qualification is no concurrency lock or cross-branch integration claim.

This worktree initially had no local dependencies. Under the execution scope,
the README source-test route ran exactly
`npm install --ignore-scripts --package-lock=false --no-audit --no-fund`.
It exited 0, adding 128 local packages and reporting the node-domexception
deprecation warning. Installed declared Pi is 0.84.4. No manifest/lockfile,
runtime pin, project settings or global installation changed. Local ignored
`node_modules/` remains for resumed tests. No Pi CLI/session was started; no
legacy Git package was acquired. Fixtures used disposable SDK sessions with
synthetic streams and no model dispatch.

## Source applicability

Inspected Pi 0.84.4 source/declarations in this worktree's declared dependency:
`dist/main.js`, `dist/config.js`, `dist/core/settings-manager.js` and `.d.ts`,
`dist/core/extensions/types.d.ts` and `runner.js`, `dist/core/agent-session.js`,
`dist/core/tools/bash.js` and `dist/utils/shell.js`. The local installed Paseo
0.8.0 server's `agent/providers/pi/cli-runtime.js` and `runtime.js` were
reinspected; their package is under the host Node runtime's
`@getpaseo/cli/node_modules/@getpaseo/server/dist/server/server/` tree.

Paseo's PiCliRuntime delegates to buildPiLaunch and a CLI RPC subprocess, with
session cwd and launch environment. It does not supply an SDK settings manager.
Pi main selects getAgentDir(), creates its runtime SettingsManager from files
with resolved project trust, and supplies it to session services. The ordinary
CLI's inspected applyOverrides call is for theme, not shellPath. The session's
extension trust callback delegates to its settings manager. getAgentDir honors
the Pi agent-directory environment selection. These sources support composition
when the actual launch uses those matching inputs. They do not establish any
actual Windows directory, environment, custom command, override or loaded source.

SettingsManager.create loads global settings and only trusted-project settings;
getShellPath is public. drainErrors returns scope/error objects for caught load
failures. Untrusted project settings are not loaded. Native Bash accepts shellPath
and refuses an invalid explicit path without native discovery fallback. The
wrapper uses these APIs per call, inside existing transport/overlap finally
protection, with the unchanged spawnHook. OSGK refuses load errors using only
global/project scope and parse/read class, omitting raw exceptions and paths.
This is the approved stricter OSGK policy, not native Pi settings-error parity.

Representative SHA-256 source identities at local verification:

| Source | SHA-256 |
| --- | --- |
| Pi 0.84.4 `dist/main.js` | `f8cf0b949a4042d6aa02f24d93818519d51a9034a5734749041d344cfcf2f509` |
| Pi 0.84.4 `dist/core/settings-manager.js` | `ee4f52d1dd4f1c18d5d814be4ba260ddf7fe40b7b70c2f0732a30a8b287111ad` |
| Paseo 0.8.0 `pi/cli-runtime.js` | `ba95ed8498fd6f7a87281aef31519cf9ca02fe475fbbf1df370e844de97bf1b4` |
| Paseo 0.8.0 `pi/runtime.js` | `8a17e41b8b04f457580334b61831a2d83f6c1ae4bac76d35f73f5cec5739dcd2` |
| Delivered extension `index.ts` | `83cee583aba5b1980116df698c35c6ca102c4d64a992de49d4951fbb30901397` |
| Delivered runtime test | `89b7db0cf2bd7ee7c9c29206d22594749049ea1d268215cc8733036342c11f09` |

The delivered actionSourceIdentity is
`65c34b5136a3dc8c379561da46f73d456ceb8fc1eea2fb418069993d769139a7`.
The earlier governing Pi session remains unqualified for these edited source
bytes; no restart/reload or continuity claim is made for it.

## Automated Evidence 1: Effective shell configuration reaches the native tool

Supported within tested Linux/Pi 0.84.4 persisted-source conditions. The focused
fixture observes distinct global/project executable symlink paths through actual
native Bash's `$BASH`, comparing selection with public SettingsManager under
the same isolated directory/cwd/trust. Global-only, trusted project override,
untrusted project exclusion, changed persisted global settings, changed trust
and changed cwd all select the expected executable. No copied merger or
production test hook was added. Fresh-manager agreement proves file-backed
composition; it does not prove running-parent cache or arbitrary SDK parity.

## Automated Evidence 2: Native discovery and explicit refusal remain intact

Supported within tested conditions. Readable settings with no shellPath match
the public native tool's discovery result. A nonexistent explicit shellPath
refuses despite that available native default; the requested command marker is
never written. Malformed global and trusted-project JSON, and an injected
applicable global EACCES read failure, produce the exact bounded scope/class
diagnostic. Each refusal is followed by successful execution on the same adapter.
Malformed untrusted-project settings are excluded without refusal. Captured
confirmation transport directories are absent after all calls. Temporary
settings, symlinks and fixture directories are removed, and environment restored.

No Windows missing-PATH claim is made. On Linux native discovery can use
`/bin/bash`, so removing PATH alone is not the required Windows contrast.
Distinct-executable fixture symlinks explicitly skip on Windows EPERM/EACCES;
this Linux run had no skips. No privilege or host configuration change is made
to bypass such a skip.

## Automated Evidence 3: Governance and runtime behavior survives configured execution

Supported within tested conditions. A trust-callback construction failure
executes no requested marker command and is followed by correlated confirmation
on the same adapter. Session and toolCallId match, native recording is true,
and bare `openspec --version` returns project-selected 1.8.0. A shadow executable
on inherited PATH is not selected. Missing guard and inconsistent runtime pin
refuse without running that shadow. Configured ordinary error output/status,
aborted call and next-call recovery remain observable; every captured transport
is removed. Existing tee, uncertainty, overflow, source-drift, actual POSIX child
cancellation and cleanup cases were retained and pass in the full file.

Commands and results:

- `node --test --test-name-pattern='shell settings:' tests/agent-action-runtime.test.mjs`:
  final 3 passed, 0 failed, 0 skipped.
- `node --test tests/agent-action-runtime.test.mjs`: final 86 passed across
  70 top-level cases, 0 failed, 0 skipped; exit 0. Final duration about 59 seconds.
- `node --test tests/pi-isolated-review.test.mjs`: 26 passed, 0 failed,
  0 skipped; exit 0. Run because shared trust/context imports changed.

An intermediate focused run failed only an incorrect transport-count assertion
(expected at least 10 for nine calls). The assertion was corrected to nine;
the final focused and full runs above include that correction. No failed run is
reported as a pass. SDK fixtures establish represented mechanics, not actual
owner approval, ordinary resource loading or live model judgment.

## Automated Evidence 4: Planning and delivered documentation remain coherent

Supported within inspected local scope. The README Bash subsection follows the
reviewed design's section-support draft: qualified persisted source,
global/trusted-project precedence, genuine absence, invalid-path refusal,
stricter read-error refusal, Bash-only support and parent cache/directory limits.
Its runbook link resolves. Reader-path inspection places the subsection after
loading guidance and before environment qualification; it supplies behavior and
the qualification reference without host-administration instructions.

The testing-guide row agrees with the actual cases, apparatus, triggers and
source/Windows limits. Executable membership remains solely in the unchanged
scripts/test-inventory.mjs. All local file links in both edited documents were
resolved with a Node filesystem check. No prose-presence test substitutes for
source/API or reader-path inspection.

Structured Show reports one ADDED runtime-integration requirement with seven
scenarios. Its title is absent from the accepted owner. Direct comparison with
the accepted loading/source qualification, native runtime routing/refusal and
confirmation/output requirements found no overwritten or omitted accepted
scenario; no skip_specs marker exists. Strict validation and git diff --check
passed. Planning, accepted specifications and roadmaps are unchanged.

## Minimum implementation and writing reconciliation

Plan-relative baseline is one public settings call-site composition, existing
fixtures and two bounded documentation edits. Removing drainErrors handling
would lose the approved refusal rule; omitting trust would allow untrusted
project executable selection. Retained isolation, actual executable observations
and failure/recovery cases protect those risks without new settings logic,
cache, version adapter, framework or production test seam. Guard fixtures mutate
only disposable source copies. No protocol, runtime pin or hook redesign is
needed. No material plan contradiction was found in the local implementation.

Same-context rewrite targets: README subsection for users/operators, testing
row for maintainers, this evidence record and control-return explanation for
the owner/resuming executor. The README draft was materially simplified into
selection, failure behavior and qualification paragraphs. The testing draft
was reconciled into its existing purpose/apparatus/trigger row. Evidence wording
was shortened from broad compatibility/result claims to observations under
specific tested conditions; commands, hashes, stable labels and remaining gates
were retained for reconstructability. The return explanation leads with delivered
local work and the Windows dependency. No unresolved editorial meaning remains;
rewrite does not establish review or acceptance.

## First execution stop: Human Acceptance 1–2 and host dependency

Human Acceptance 1 remains pending: separately qualified Windows
host/session/configuration authority and access are unavailable in this Codex
run. No corrected ordinary laptop launch was performed. No actual laptop
stopReason/errorMessage, process status, source identity or tool result can be
reported. Historical laptop files/hashes remain unverified as recorded in
research.md; temporary-PATH success and SDK comparisons are not promoted.
Windows workspace `wks_c96f80b0e92d9914` and its evidence were not touched.

To resume, qualify the actual normal Paseo/Pi persisted settings source, matching
agent directory and trust, installed public APIs and corrected bundled source.
Then, under separate host/session/configuration authority, observe valid explicit
shellPath with Bash absent from inherited PATH, actual Bash/Governance results
and project-selected OpenSpec; retain stopReason/errorMessage and process status.
Parent-only overrides or source/directory/cache mismatch return through Plan
Review Stage 2 → Change Update → Plan Review. Do not patch consumers, acquire
the inherited legacy package, change models/guardrails or replace this proof with
SDK-only success.

Human Acceptance 2 remains pending for the owning review/acceptance route: the
owner can assess the bounded behavior and concise guidance using the local
results above plus the still-required corrected laptop observations. No owner
satisfaction or acceptance is inferred.

Operations checkpoint scope is exactly the extension, runtime test, package
README, docs/testing.md, tasks.md and this evidence.md. Selected action is one
local `execute:` partial-delivery checkpoint linked to the immutable execution
base, message `execute: preserve configured Pi Bash with local evidence`.
Validation passes and the partial source is coherent; missing native-host proof
is explicitly retained as incomplete delivery. Exclude `.pi/git/` and ignored
dependencies. Publication, acceptance, archive and roadmap effects remain
unauthorized. Change Review Preflight is not entered while execution tasks are
incomplete. Next eligible action is resume Execute under qualified Windows
authority/access, then finish the open tasks and automatically enter Review.

## Windows relay resumption: preliminary qualification

The owner subsequently directed use of the Windows laptop through Paseo relay
for this testing. The preceding unavailable-host statement describes the first
execution run; relay access is now verified. The connection offer was recovered
from the earlier owner-supplied OSGK handoff and used through the installed
Paseo client's encrypted relay route. No pairing URL, credentials or conversation
body is preserved here. Local CLI calls excluded the Linux PASEO_AGENT_ID so
the remote daemon was not asked to resolve a foreign agent identity.

The preserved Windows workspace `wks_c96f80b0e92d9914` is the canonical
`change/preserve-pi-bash-shell-path` worktree in the laptop source repository.
Read-only Git checks found the exact original base
`4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`, clean including untracked paths,
and one registered worktree for the branch. It does not yet contain the plan or
delivered candidate. A dedicated inspection terminal was created there; the
earlier idle Pi session was not resumed or reloaded. Windows reports build
10.0.26100.9448 and Node v24.20.0.

Installed laptop Pi 0.85.1 was inspected directly. Its public
SettingsManager/create/drainErrors/getShellPath and extension isProjectTrusted
interfaces are present. Settings-manager and native shell-resolution source
hashes match the inspected Linux 0.84.4 files. Pi main selects getAgentDir(),
creates the file-backed runtime manager with resolved project trust, and only
overrides theme in the inspected CLI path. Agent-session exposes that manager's
trust callback. This closes the previously unverified installed-API observation,
not actual corrected loading or parent-session equivalence.

Laptop source SHA-256: `dist/main.js`
`f0b7e5a8419af8d149ffe367af2992c76ce70b73484c15492bd50787d4f4962a`;
`dist/core/settings-manager.js`
`ee4f52d1dd4f1c18d5d814be4ba260ddf7fe40b7b70c2f0732a30a8b287111ad`;
`dist/core/agent-session.js`
`fb8a3981c20c8c0bbd42231b1c99a10335fb3858b659056b341954de9cfa467f`;
`dist/utils/shell.js`
`9874bbe8f6e26dd05029c3487d7789b160e92470696b2168424394f5dd00a34a`.

The actual desktop-bundled Paseo CLI/server is 0.11.1. Its packaged
PiCliRuntime and buildPiLaunch sources were read directly from app.asar without
extraction, installation or startup. buildPiLaunch's SHA-256 is the same
`8a17e41b8b04f457580334b61831a2d83f6c1ae4bac76d35f73f5cec5739dcd2`
as the inspected 0.8.0 launch builder: normal CLI RPC, session cwd, configured
provider environment followed by per-session environment. PiCliRuntime SHA-256
is `32fbac847de1283e9435da9a2402489f79339fe448e7362e33ed60e3e92a8b96`;
it additionally composes the daemon environment through createExternalProcessEnv.
It still launches the CLI subprocess, rather than supplying a parent SDK
settings manager. Actual fresh-session launch proof remains pending.

The directly inspected createExternalProcessEnv helper (SHA-256
`376ef21a79563a728c048821ae0ab7abbd70e103024bcf6df421887dcff71609`)
merges base environment and launch overlays, removes fixed desktop runtime-control
keys, and removes undefined entries. It does not remove PATH or Pi's agent
directory variable. This supports the proposed per-session no-Bash PATH without
modifying provider configuration; it is not a report of an actual test launch.

Bash is absent from the inspection terminal's inherited PATH. The Pi provider's
configured environment contains a PATH override that does find Git Bash; it
contains no agent-directory override. The actual installed Git Bash was located
through Git's launcher and its version probe succeeded (GNU Bash 5.3.15).
Neither applicable global nor project settings has shellPath. Global packages
is empty, while the project retains the legacy v1.12.1 autoload:false selector
and has no project Git-package cache. The inspected package manager treats that
suppression as a delta only when a matching global selection exists. No trust
entry exists for this worktree. Starting Pi unchanged is therefore not admitted
for the required configured-shell/no-PATH observation.

Windows preflight located the existing exact OpenSpec 1.8.0 generation, but
failed Status because this original-base checkout has no change artifacts.
No package repair/preparation is warranted by that diagnostic. A verified Git
bundle prepares the four preserved lineage commits through delivered candidate
`a2a498d31b2e67a285688c9727aefe628ef5a1aa`, requiring the exact original base.
Bundle size is 44,093 bytes; SHA-256 is
`036e0dd2be16eca0f4fd28eb915439e46e88a415207c1eb9f174c886c2c4d3ce`.
Preparing this local transfer is not publication or a remote branch update.

Pending exact setup approval: fast-forward only that clean Windows source
worktree to the verified candidate, temporarily remove only its legacy selector,
set its persisted shellPath to the verified executable, and trust only that
source worktree. The proposed fresh ordinary Paseo/Pi test uses per-session
PATH without Bash, retaining the project's selected gpt-6.1-sol/low and tools.
Project settings and trust are to be restored afterward without overwriting
concurrent changes. No global/provider configuration, model/guardrail
substitution, consumer patch, package acquisition, acceptance or archive is
included. The package README requires separate authorization for these exact
settings/trust effects; owner host-testing direction is not recorded as that
missing approval. Tasks 1.1 and 4.1 remain incomplete.

Writing reconciliation for this addendum and its owner-facing setup explanation:
the rewrite separates verified relay/API facts from actual loading, and replaces
a broad host-blocked claim with the specific source/configuration/trust
prerequisites. Source identifiers, exact proposed effects, restoration and
authority limits were retained. No planning meaning or acceptance was changed.

Resumption checkpoint scope is evidence.md only, linked to preserved local
delivery `a2a498d31b2e67a285688c9727aefe628ef5a1aa`, message
`execute: record Windows relay qualification`. Local source/tests and their
prior proof remain unchanged; no broad rerun is warranted by this observation
record. The Windows worktree remains clean at its original base, with settings
and trust unmodified. Inspection terminal
`c484b115-b084-4166-826d-1a6e631416e9` is retained idle for the pending approved
test setup; no test agent was created. No host dependency was installed, runtime
upgraded or corrected native test attempted. The exact outstanding authority is
the temporary source-worktree configuration/trust setup presented to the owner,
not implementation approval. Review remains ineligible while tasks 1.1 and 4.1
are open.

## Approved Windows native test and restoration

Owner subsequently approved the exact temporary setup presented in the preceding
section: transfer candidate a2a498d3 through the verified relay bundle; temporarily
remove only this source worktree's legacy selector, persist the verified Bash
path and trust this worktree; use the existing gpt-6.1-sol/low selection with
per-session PATH without Bash; restore settings and trust afterward. The pending
approval and incomplete-host statuses above are historical, not current stops.

Fresh Windows Git checks confirmed the original base, clean state, one branch
worktree and no active operation. The bundle's received digest matched
`036e0dd2be16eca0f4fd28eb915439e46e88a415207c1eb9f174c886c2c4d3ce`.
Ordinary local-bundle fetch and fast-forward advanced only the authorized
Windows worktree to `a2a498d31b2e67a285688c9727aefe628ef5a1aa`. Exact wrapper
SHA-256 was `83cee583aba5b1980116df698c35c6ca102c4d64a992de49d4951fbb30901397`;
fresh Windows OpenSpec preflight passed, version 1.8.0, before test configuration.
No remote Git publication occurred.

The setup backed up exact project settings and trust bytes, removed the one
legacy project selector, added shellPath derived from the already verified Git
launcher, and added trust only for this worktree. Global settings had no shellPath
or package selection. Public Pi SettingsManager under the matching agent
directory and granted project trust returned the configured executable with no
drainErrors result. Model, thinking, retry, compaction and tool settings were
preserved. The wrapper itself neither wrote settings nor granted trust.

### Actual launch and configuration source

Normal `paseo run` targeted the existing workspace with provider pi, model
openai-codex/gpt-6.1-sol, thinking low and only a per-session PATH override.
Native source is the qualified local discovery entry and delivered wrapper;
no alternate OSGK package or SDK loader was supplied. The explicit launch PATH
has SHA-256 `6530f3bbe7191597ae5fa6c8ddf42333f62b5963505fd493f34e588ae1a64551`;
Windows `where.exe bash` under that exact pre-launch input returned 1.

The actual packaged 0.11.1 AgentManager source (SHA-256
`5baa385f48c1a06938ab3fcc073f4534fa0b04c1ec4a2c0228e653e929210450`)
forwards creation options.env into buildLaunchContext and adds the actual Paseo
agent id/cwd. The actual Pi provider source (SHA-256
`cb9164bd09decad9aaeac1b28959c6a96987fbad5d3c3982e434016c31ec837f`)
passes launchContext.env to runtime.startSession. The inspected launch builder
then gives session environment precedence over the provider's PATH workaround;
the runtime passes that environment to its normal CLI RPC subprocess. The
installed plugin inventory is empty, so no enabled lifecycle plugin transforms
this launch. This qualification combines the controlled request, audited actual
launch chain and the bound fresh native session; it is not source support alone.

Pi main uses persisted settings, matching getAgentDir and resolved project trust.
There is no shellPath parent-only CLI override in the inspected route. Native
history resides in the default agent directory, matching public getAgentDir;
the ordinary Bash output reports the default agent-directory selection. Global
shellPath was absent, and the successfully executed project-configured path
requires the actual trusted-project callback. Configuration was held unchanged
through both calls. No arbitrary SDK manager, directory or stale-parent-cache
parity is inferred.

The Bash-child `where.exe` check returned 0. It is not used as a Pi-parent PATH
measurement: the child sees a searchable Bash after configured Git Bash startup.
Parent launch qualification uses the controlled no-Bash input and audited
forwarding chain above. The public saved agent receipt omits environment, and
agent-backed terminals are retired in this host's public controller. No private
parent memory inspection or extra environment-probe terminal was used.

### Native observations supporting Automated Evidence 1–3

One fresh normal Pi/Paseo session was created:

- Paseo agent: `9447bb53-bb79-4328-aca5-5aa6ca2706a2`.
- Native Pi session: `01a130c0-999a-7203-826e-4c7868e91703`.
- Workspace: `wks_c96f80b0e92d9914`; canonical change cwd/branch and candidate
  checkpoint matched the inspected source.
- Requested and reported model: openai-codex/gpt-6.1-sol; reasoning low;
  reported mode default. No pending permissions or provider error was observed.
- Native actionSourceIdentity:
  `65c34b5136a3dc8c379561da46f73d456ceb8fc1eea2fb418069993d769139a7`, matching
  the delivered source and the pre-model and tool-call records.

The first native Bash call established OPERATE and recorded the determination.
Its actual toolCallId was
`call_fba51a55fc0f471fa05f223a41cab551|fc_0da0b99b46fa278e016accfe236b848190acf4240540e8aae1`.
Native recording was true, with the same session/tool-call/source binding in
the action and tool result. Reported durability remained unknown. The actual
native JSONL contained the matching record when read; this does not turn the
wrapper's general disk-durability field into a guarantee.

This combined confirmation/marker command returned only the existing
confirmation rendering. Neither that call nor the model's summary was promoted
to marker/version proof. The parent finished the same prepared session with one
ordinary output-observation call, preserving settings, model and guardrails and
without replaying confirmation. This followed the plan's existing separate
confirmation/ordinary-output apparatus rather than changing production behavior
or adding a trace hook. There was exactly one fresh session, two authored turns
and two Bash calls; the first prompt's narrower one-call limit is recorded here
rather than presenting the result as one call.

The ordinary call's actual toolCallId was
`call_b3c42b0c917d4e32be571d409685dd9e|fc_0da0b99b46fa278e016accffbfbbbc81908ebeba0ca53b8c40`.
Its native, non-error text result was:

```text
OSGK_CONFIGURED_BASH_A2A498D3
BASH=/usr/bin/bash
1.8.0
0
default
```

The 0 is the Windows lookup status inside the Bash child, scoped as explained
above; default is the agent-directory override result. The marker and OpenSpec
version are actual tool output, not requested text or an SDK comparison. Bare
openspec ran through the unchanged qualified guard and project-selected runtime;
no PATH prelude was added to either Bash command. Existing automatic pre-model
Governance and subsequent continuation records were present at the same source.

Both tools reported isError=false. Each turn's assistant outcomes were toolUse
then stop, with errorMessage=null. Creation and follow-up CLI processes exited
0; the daemon reports the same actor idle. The Pi RPC process was retained as
an idle test session, so no unobserved subprocess exit code is asserted. The
normal source and native correlation establish actual loading for this route;
the Linux SDK results continue to establish only their represented mechanics.

### Restoration, retained evidence and limits

Project settings restored byte-for-byte: SHA-256
`ca4bac1f3f4d90bc4c31a73025466f2c5d11841335afcd118295c68ecb270123`.
Trust restored byte-for-byte: SHA-256
`ea15b71f6e7047b490f0fe6c4418e085027fd6c359334307424dc9bca96d13ae`.
Global settings remained unchanged at SHA-256
`f2db6865864efd4a0177e96be48a08cd370ed184c296d2034d8a54a580683162`.
Windows Git is clean, including untracked paths, at the approved candidate;
no project Git-package cache was created. No host dependency installation,
runtime upgrade, consumer patch or global/provider configuration change occurred.
The owned inspection terminal was closed successfully. The workspace, native
history and test evidence remain preserved; no agent/workspace/change archive
or deletion was performed. The restored legacy configuration and the idle
session's cached settings/trust are not qualified for further startup or calls.

Verified native-history basename:
`2026-10-12T15-34-51-035Z_01a130c0-999a-7203-826e-4c7868e91703.jsonl`;
observed final SHA-256:
`c5f085b3637a53f9a8b64e84481cafb2558701451a25899ce1e47ec7afece4b5`.
The current test's placement, source, settings, native-observation and restoration
receipts are retained in the laptop Temp directory `osgk-shell-path-YkhRmG`.
Only sanitized observations and identifiers are preserved in Git. Historical
laptop hashes in research.md remain unverified; none was used as corrected proof.

### Execution completion and review handoff

Completed delivery labels are 1.1, 2.1, 2.2, 3.1, 3.2, 4.1 and 4.2. Automated
Evidence 1–4 is supported within the recorded Linux SDK and qualified Windows
conditions, including the deliberate OSGK load-error policy. Reuse the prior
86/86 runtime and 26/26 adapter checks: their source/tests and covered assumptions
did not change during host testing. No blanket release suite or new test group
is warranted. Human Acceptance 1–2 remains pending for Review and the owning
acceptance route; these execution observations do not decide owner satisfaction.

The final mutation packet covers exactly the delivered extension, runtime test,
package README, testing-guide row, tasks.md and evidence.md relative to stable
reviewed-plan checkpoint `3b833e43d3ae2108915f65c239ec69e0b744c270`.
Original source lineage base remains `4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`;
relied-upon execution checkpoints a2a498d3 and dd158096 are preserved. The current
run changes only tasks.md and evidence.md. Accepted specs, planning meaning,
protocol, runtime pins, inventory and roadmaps are unchanged. Strict validation,
delta-owner applicability, links, exact scope and whitespace checks precede one
local `execute:` successor, message `execute: complete configured Pi Bash native evidence`.
The committed result then enters Change Review Preflight automatically; Execute
does not choose review coverage, select a reviewer or decide stability.

Writing reconciliation: the completion summary, native proof and handoff were
rewritten to distinguish actual output from requested commands, Pi launch input
from Bash-child lookup, and observed file persistence from unknown general
durability. The source-chain/controlled-input qualification and its lack of a
separate parent-memory read are explicit. The two-call method correction, exact
restoration, remaining acceptance and owning Review route were retained. No
protected planning meaning or unresolved editorial ambiguity was introduced.


## Change Review Preflight: external Stage 1 pending

Entry provenance: automatic from completed Execute. Delivery checkpoint is
`012aa19a495de2b833acd6771f0936f43bda18dc`, tree
`10cedc3b0f55546b6cad38d4961bc2e1484dfa87`. Immutable execution base remains
`3b833e43d3ae2108915f65c239ec69e0b744c270`; original lineage base remains
`4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`. There is no prior independent
delivery-review baseline. Stable Plan Review is a planning baseline, not a
substantive delivery review.

Fresh receiving-workflow Status and Apply Instructions report repo-local
context, complete planning and seven of seven completed delivery tasks. Actual
session placement and exact-version preflight passed at this delivery tip;
strict validation and whitespace checks passed. Git operations are idle and
the only unrelated dirt is preserved untracked `.pi/git/`. All six delivered
paths match the Execute packet. No accepted-spec, roadmap, runtime-pin,
protocol or planning-meaning mutation is included. Telemetry's branch-relative
change in docs/testing.md is a separate section; no wrapper/test overlap was
observed. This is not a concurrency lock.

Coverage: new. Scope is one public settings-composition boundary, existing
regression apparatus, two bounded documentation edits and task/evidence records.
Risk is bounded but security-relevant because trust controls executable
selection. Complexity is small; no parser, cache, adapter or new framework was
added. Uncertainty concerns source applicability and the native parent launch
condition: controlled input plus inspected actual forwarding chain qualifies
the tested route, without a separate parent-memory measurement. Changes are
source-reversible, with native settings/trust restored. The previous omission
of configured shell forwarding is the affected behavior; preserved guard,
correlation, output, cancellation and cleanup require the recorded regression
proof. Credible alternatives remain public settings reuse, a PATH workaround,
or duplicated parsing; the latter two do not satisfy the approved outcome.
Direct proof is local SDK execution plus the bounded fresh native observation,
not arbitrary parent-cache parity or historical laptop testimony.

Automatic new delivery selects isolated read-only Stage 1. The controlling
plan contains no reviewer model/reasoning selection. On being asked, the owner
directed external reviewer routing instead. No internal reviewer was selected
or dispatched; requested and actual internal model/reasoning are unavailable.
External Stage 1 will follow osgk-change-review / External Advisory, compose
upstream Verify, and return material findings plus supportable remediation
realization. Stage 2 and Human Acceptance 1–2 remain local and pending.

Evidence index: Automated Evidence 1–4 and the final approved Windows test
section above; proposal's frozen Evidence and Acceptance Plan; design's
configuration boundary, accepted-owner map and documentation drafts; tasks;
plan-review.md's stable corrected-plan result; research.md's historical limits.
Review must independently assess trust/precedence, applicable load errors,
cleanup/recovery, preserved routing/correlation, documentation and proof fit.
The two-call observation and Bash-child lookup limitation must stay explicit.
No claim is independently certified by this Preflight.

External transport qualification: sole canonical origin has matching GitHub
fetch/push endpoints and complete head mapping. Fresh read-only ls-remote and
fetch observed `change/preserve-pi-bash-shell-path` at
`2eb3ab34d58930e7e0ec2a927a43cea8707a903b`, an ancestor of delivery. Incoming
five commits and their exact changed paths were inspected; whitespace passed.
The original explicit no-publication restriction remains controlling pending
an exact exception. No push or external runnable handoff has occurred. The
requested effect is one non-force update of that branch to delivery only.

This Preflight record remains uncommitted pending the external routing gate;
it is not part of the fixed delivery target and does not rewrite its identity.
Use the existing Execute prefix/message and qualified checkpoint procedure for
later Review records. Do not amend a substantively reviewed delivery identity.

Writing reconciliation: reader targets are this Preflight record and the
owner-facing external-routing explanation. A shorter candidate replaced
profile mechanics with the practical distinction between completed delivery,
independent review and the exact publication exception. The record retains
baseline, factor evidence, limitations, routing and pending authority needed
for reconstruction. No protected meaning or unresolved editorial ambiguity
was introduced.


### Exact external-review publication approved and verified

Owner expressly approved only the review-branch fast-forward from 2eb3ab34 to
`012aa19a495de2b833acd6771f0936f43bda18dc`. This resolves the preceding
publication stop for that exact effect; no other publication authority follows.
Fresh frame, actual-session placement, branch/HEAD, idle operation, ancestry,
committed whitespace and remote predecessor checks passed. One ordinary command
ran: `git push origin 012aa19a495de2b833acd6771f0936f43bda18dc:refs/heads/change/preserve-pi-bash-shell-path`.
It exited 0. Independent `git ls-remote --heads origin
refs/heads/change/preserve-pi-bash-shell-path` returned the exact approved tip.
Only committed delivery and its inspected lineage became reachable; this local
Preflight record and unrelated `.pi/git/` were not published. No force, retry,
PR, merge, tag, acceptance or archive occurred.

The external handoff is transient conversation output, not a repository
artifact. It assigns read-only Change Review Stage 1 at the fixed delivery tip;
local Stage 2 and Human Acceptance remain pending. The record stays uncommitted
for the owning Review checkpoint route. Writing reconciliation shortened the
handoff to the exact assignment, approved boundary, six delivery surfaces,
primary evidence and material host limitations; identifiers and return
requirements remain precise. No substantive finding or review success is
asserted by publication or rewrite.


## Returned external Stage 1 and local Stage 2

Run: preserve-pi-bash-shell-path / owner-confirmed local Stage 2 in the presiding
Pi context. Entry provenance is human: the owner supplied the complete external
packet and answered Yes to continuing local Stage 2 without code corrections
or Human Acceptance. Current authorized entry is osgk-change-review. The earlier
automatic Execute Preflight and publication record above remain historical
source contributions, not a new dispatch or renewed publication grant.

The external advisor inspected exact delivery
`012aa19a495de2b833acd6771f0936f43bda18dc`, tree
`10cedc3b0f55546b6cad38d4961bc2e1484dfa87`, on the named GitHub branch.
Stable plan is `3b833e43d3ae2108915f65c239ec69e0b744c270`; original base is
`4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`. Local HEAD and the six-path
plan-relative diff match the packet exactly. Both ancestors remain reachable.
There is no intervening implementation or test change. Source SHA-256 still
matches the delivered extension `83cee583aba5b1980116df698c35c6ca102c4d64a992de49d4951fbb30901397`
and runtime fixture `89b7db0cf2bd7ee7c9c29206d22594749049ea1d268215cc8733036342c11f09`.
The Windows candidate therefore retains its byte-equivalent wrapper basis.

Coverage remains new for first delivery, with the complete external Stage 1
consumed rather than repeated or internally redispatched. Its factor evidence
remains applicable: one small public-API composition with security-relevant
trust/selection risk, existing native fixtures, two bounded documentation edits,
source-reversible delivery, no parser/cache/discovery framework, and bounded
uncertainty about host launch inference and fixture portability. Review considers
the whole delivered target. CR-01 affects only conditional Windows fixture
portability, not the supported production behavior. Dispositions and bounded
future repair realization are preserved in findings.md so a repository-only
receiver need not retrieve the external conversation.

### Local applicability and host-gap qualification

H1: Git root/common directory and NUL-delimited worktree inventory establish one
registered non-primary checkout for change/preserve-pi-bash-shell-path at the
exact delivery. Actual startup cwd/PASEO_AGENT_CWD match and the read-only
paseo-workspace --verify-session check passed. No active Git operation exists.
Existing evidence.md dirt is the owning Preflight/publication record above;
retain it in this review checkpoint. Unrelated .pi/git/.gitignore is excluded.
Telemetry overlaps only docs/testing.md through its separate telemetry section;
the project-scoped Pi branch has no delivery-surface changes. No concurrent
replacement of this delivery was observed; this is not a concurrency lock.

H2–H5: The local retained execution session
`01a1308a-8ef5-7bc3-b246-8f5235d22c62`, rollout dated 2026-10-12, was inspected
only for relevant owner messages, test receipts and their identities; hidden
reasoning and unrelated content were excluded. No Windows relay action or new
process was needed. Native observation receipt
`call_fd149f5649044f24885ee16850bb3352` binds session
`01a130c0-999a-7203-826e-4c7868e91703` to final history SHA-256
`c5f085b3637a53f9a8b64e84481cafb2558701451a25899ce1e47ec7afece4b5`.
It contains both non-error tool results: correlated confirmation and actual
`OSGK_CONFIGURED_BASH_A2A498D3`, `BASH=/usr/bin/bash`, `1.8.0`, `0`, `default`.
Those last two values retain their original child-lookup/directory meaning.
The first result is confirmation rendering only, not ordinary-output proof.

Receipt `call_210705721e89470ba1691c634cc0cb10` binds the same session and wrapper
hash to launch-input PATH digest
`6530f3bbe7191597ae5fa6c8ddf42333f62b5963505fd493f34e588ae1a64551`, requested-input
where.exe status 1 and matching project settings/trust. The receipt's absent
saved environment is not direct parent PATH proof. Reuse the audited actual
Pi/Paseo forwarding chain above; no contradictory source or launch evidence
was found. A direct parent-process environment read remains unavailable.

Setup receipt `call_3fd2d4fe179743e295a3e9adf7a58bdb` and restoration receipt
`call_707fb44eeb684b65b96a21e4c5edcd1f` corroborate configured selection and
byte-identical project/trust restoration using the hashes already recorded
above, unchanged global settings, clean Windows candidate and no project cache.
These are historical receipt checks, not a fresh Windows filesystem inspection.
No later host operation depends on current restored state in this review.
Historical laptop observations in research.md remain outside corrected proof.

The authentic owner approval covered one fresh normal Paseo/Pi test and the
exact setup/restoration with the existing gpt-6.1-sol/low selection; it contained
no numeric call/turn limit. The exactly-one-call text came from the executor's
first model prompt. The output continuation stayed in the same prepared session
and within the approved test purpose, configuration and effects. Preserve two
authored turns and two Bash calls. No exceeded owner effect limit is established,
and neither successful output nor the advisor packet supplies a waiver.

H6: Fresh exact-version preflight reports OpenSpec 1.8.0, healthy Doctor with
no warnings, and correct placement. Structured Status reports repo-local root,
four complete artifacts and isPlanningComplete=true. Apply Instructions reports
7 total, 7 complete, 0 remaining tasks and all_done. Structured Show reports
one ADDED openspec-runtime-integration requirement with seven scenarios.
Direct accepted-owner inspection confirms no title collision or overwritten
accepted scenario; no MODIFIED/removal/rename or skip_specs is involved.
Existing loading, runtime-selection and action-correlation contracts remain
unchanged-compatible. Strict validation passed. This is archive applicability,
not completion permission.

### Automated Evidence judgments and outcome

Automated Evidence 1: supported within tested conditions. Public per-call
settings/trust composition and authentic executable-selection assertions match
the plan; the qualified Windows route adds actual configured execution without
a permanent PATH workaround. No arbitrary SDK/cache/directory parity is claimed.

Automated Evidence 2: supported within tested conditions. Retain native absence
and invalid-path refusal plus approved OSGK applicable settings-error refusal,
no requested-command execution, transport cleanup and next-call recovery.
CR-01 limits portable execution of the deterministic helper, not these reported
Linux observations or the production rule.

Automated Evidence 3: supported within tested conditions. Retain the reported
86/86 runtime and 26/26 adapter runs and inspected Windows correlation/ordinary
output receipts. Source/tests and covered assumptions have not changed. No new
shared-runtime risk warrants a broad rerun; no test execution is claimed by
this reviewing agent. The Windows child lookup does not measure Pi parent PATH.

Automated Evidence 4: supported within inspected scope. Local Status, Apply,
Show, strict validation and direct delta/accepted-owner comparison agree.
The delivered README subsection and testing rationale preserve the reviewed
Documentation Plan, trust/refusal/support distinctions and runbook ownership.
Local link-file checks found no missing targets in either edited document;
whitespace validation passed. No broad guide or executable inventory change
is required. Windows deterministic helper coverage is not established.

The confirmed outcome is achieved within the approved persisted-source route:
OSGK forwards configured Bash rather than requiring a permanent PATH prelude,
while native execution and existing Governance/runtime ownership remain intact.
The actual observation began at the normal authorized Paseo launch, not a
substituted SDK loader. Temporary test setup is not a new product requirement
or permission to retain trust/settings changes. Documentation explains the
bounded behavior without shifting shell selection back to a launch workaround.

External Verify composition is accepted as inspection-based, not a standalone
executed Verify command: completeness 7/7 tasks and one requirement/seven
scenarios; correctness supported within conditions; coherence with the stable
plan; no critical finding; conditional warning CR-01 deferred with no change.
Stage 2 is stable for exact delivery 012aa19a. No production remediation,
protected-plan correction or roadmap effect is selected. Human Acceptance 1–2
must still be decided explicitly by the owner.

### Acceptance presentation and checkpoint

Human Acceptance 1 remains pending. Present the actual Windows configured-Bash
marker, native Governance correlation and selected OpenSpec 1.8.0, together
with two-call and source-audited launch-PATH limits. Ask whether this satisfies
the owner's normal laptop Pi/Paseo use. Expected result is configured Bash
without a permanent PATH workaround or substituted shell. The owner may accept
the retained observation or identify a concrete missing result; any new host
run requires separately qualified authority. Do not reuse the restored idle
session or automatically repeat the experiment.

Human Acceptance 2 remains pending. Present the delivered Bash configuration
subsection: persisted global/trusted-project precedence; readable absence uses
native discovery; invalid explicit path refuses; applicable unreadable settings
refuse safely; Bash only, no arbitrary SDK/cache parity. Ask whether behavior
and instructions meet the owner's need. The owner may accept, reject or request
clarification. Neither automated evidence nor stable review passes these labels.
Change Complete remains unavailable until explicit acceptance and its separate
entry/prerequisites are qualified.

Checkpoint choice: human receipt into the still-pending Execute/Review run;
source mutation owner Change Execute; predecessor message
`execute: complete configured Pi Bash native evidence`. Delivery 012aa19a is
published and substantively reviewed, so preserve its identity. Select one local
terminal-record successor with that same Execute prefix/message, containing
only findings.md and evidence.md, including the qualified earlier Preflight
contribution. No amendment or publication. Immutable base and every relied-upon
predecessor remain reachable. The successor changes no source, test, plan,
task, accepted specification, acceptance or host state and does not reopen
unchanged proof. Exclude unrelated .pi/git/ and ignored dependencies.

Same-context rewrite invocation: targets are findings.md's receipt/disposition,
this Stage 2 addendum, and the owner-facing result/acceptance request. Readers
are the resuming reviewer and acceptance owner. Compared with drafts using
“fixture portability remediation” and “host dependency qualification,” the
rewritten text states directly that tests may fail for Windows fixture reasons,
code remains unchanged, and original approval covered one session rather than
one call. The final request separates laptop-use satisfaction from bounded
behavior/guidance satisfaction. All targets were materially simplified;
identifiers, evidence labels, exact scope, historical limits and required
metadata were retained for precision. No unresolved editorial meaning remains.
Rewrite completion grants no acceptance or lifecycle authority.


## Explicit Human Acceptance 1–2

After stable Change Review and presentation of both remaining acceptance labels,
the owner replied **“Accept both”**. This is explicit acceptance of the presented
result, not inferred satisfaction or authority from the external packet.
Accepted reviewed checkpoint is `4a7e00ea212eeaa19afc7138f9222284b31de794`,
whose reviewed delivery remains `012aa19a495de2b833acd6771f0936f43bda18dc`.

### Human Acceptance 1: Corrected laptop Pi uses the configured Bash normally

Result: **passed — explicitly accepted by the owner**. The owner accepted the
retained qualified Windows Pi/Paseo configured-Bash marker, native Governance
confirmation and selected OpenSpec 1.8.0 as satisfying the intended laptop use
without a permanent PATH workaround. Presented limits remain unchanged: two
calls in one fresh session, controlled launch input plus inspected forwarding
sources rather than direct parent-process PATH measurement, and no arbitrary
SDK/cache parity. No new test, relay operation or reuse of the restored idle
session occurred. Acceptance does not expand those evidence claims.

### Human Acceptance 2: Bounded behavior and instructions meet the owner's need

Result: **passed — explicitly accepted by the owner**. The owner accepted the
delivered Bash configuration guidance and bounded behavior: trusted-project
precedence over global persisted settings, native discovery for readable
absence, native invalid-path refusal, bounded applicable settings-error refusal,
Bash-only support and exclusion of arbitrary SDK/cache parity. No guidance,
implementation, plan or requirement was changed to obtain acceptance.

### Acceptance checkpoint and remaining boundary

Change Review is stable and both Human Acceptance labels are now explicitly
passed. CR-01 remains deferred with no change; no fixture repair or broader
Windows coverage claim follows. Completion, spec synchronization, archive,
publication, integration and host/session effects remain separately qualified.
Next eligible owner-authorized workflow is osgk-change-complete; this acceptance
message alone does not invoke it.

Checkpoint action: one coherent acceptance-record successor on the same branch,
linked to relied-upon reviewed checkpoint 4a7e00ea. Preserve that predecessor;
no amendment. Source owner remains Change Execute and prefix/message remains
`execute: complete configured Pi Bash native evidence`. Exact scope is this
evidence.md addendum only; exclude unrelated .pi/git/.gitignore. Fresh exact
OpenSpec 1.8.0 preflight reported healthy Doctor and correct Git placement;
actual-session verification passed. Strict validation and whitespace checks
precede the local commit. No push is authorized or performed.

Same-context rewrite targets were this acceptance addendum and the final owner
handoff, for the acceptance owner and next lifecycle agent. The draft's broad
“accepted change is complete” wording was replaced with “Change Review is stable
and both Human Acceptance labels are now explicitly passed,” keeping completion
separate. Both targets were materially simplified while preserving exact owner
words, labels, checkpoint, evidence limits, deferred finding and effect bounds.
No unresolved editorial ambiguity remains; rewrite itself grants no authority.


## Completion transaction and whitespace stop

Owner requested completion after explicit Human Acceptance 1–2, then approved
the completion-specific exception to merge into main and publish the integrated
result. Retain the Paseo workspace and topic branch; unrelated .pi/ files remain
outside completion scope. Accepted record checkpoint A is
`cb528fb9ffa307628948a0fc1a4728f37b48c1d1`; reviewed delivery and review/acceptance
predecessors remain unchanged and reachable. Qualified integration target T is
`4d04d88a2291ddfd5a68d9c8fa5b2339336ce967` on local and freshly fetched origin/main.
No completion descendant C or merge M has been created.

Fresh OpenSpec 1.8.0 preflight, healthy Doctor, structured Status/Apply and strict
change validation passed. All seven tasks are complete and Change Review is
stable. Automated Evidence 1–3: delegated to the completed Execute observations
and local Stage 2's supported-within-conditions result, including reported Linux
86/86 runtime and 26/26 adapter checks and qualified Windows native results.
Automated Evidence 4: passed for the recorded scoped diagnostics, accepted-owner,
document and link checks. Human Acceptance 1–2: passed by explicit owner decision.
No evidence claim is expanded and no test rerun or host dispatch occurred.
CR-01 remains deferred with no change.

One ADDED requirement with seven scenarios was directly compared against the
accepted owner; no collision, omitted accepted scenario, migration, retirement
or skip_specs applies. Archive Instructions supplied no extra context or
operation guidance. No roadmap relationship/effect is applicable. Inventory
found four intra-change Markdown links, all moving intact with their targets;
no rewrite is needed. Repository search found no incoming link or executable
dependency on the retiring active path. No archive destination collision exists.

Exact command `./osgk runtime exec -- archive preserve-pi-bash-shell-path --json
--yes` succeeded once, with no warnings: specsUpdated=true, added=1, modified=0,
removed=0, renamed=0. Active artifacts are absent and the complete directory is
at openspec/changes/archive/2026-10-12-preserve-pi-bash-shell-path. Direct comparison
confirms every prior accepted byte of substantive text is preserved and the
approved requirement/scenario block was appended. All four archived links resolve.
`./osgk runtime exec -- validate openspec-runtime-integration --type spec --strict`
passed.

The next required `git diff --check` failed with:
`openspec/specs/openspec-runtime-integration/spec.md:776: new blank line at EOF.`
The archive transaction emitted an extra terminal blank line. No content defect
or archive rollback is inferred, but completion must not claim a passing
whitespace check. No completion commit, merge or publication followed this failure.
No newline repair was performed. Proposed exact recovery is remove only the
surplus terminal blank line from that accepted spec, repeat strict spec/whitespace
validation and then resume the authorized completion checkpoint/integration.
This bounded recovery needs owner approval before mutation.

Primary main checkout retains an unrelated .pi/settings.json edit. Read-only
comparison establishes that settings path is not in the incoming delivery;
its byte digest was retained locally for an eventual preservation check. Topic
worktree retains unrelated .pi/git/.gitignore. Neither dirty surface was staged,
restored or deleted. GitHub effective integration report was direct-eligible,
merge-commit compatible, with no active required-PR rule; recheck it, live main
refs, Git state and settings preservation before any resumed integration.
Paseo workspace wks_f687311d5e46b760 and its registered worktree are retained;
no workspace/session/branch cleanup is authorized by this completion.

Recovery state is owned by Change Complete: archive and accepted-spec changes
plus this factual stop record remain uncommitted on the canonical topic at A.
Preserve them; do not move the archive back or retry archive. No source, test,
plan meaning, settings, trust or roadmap changes occurred. The current stop
record is not a completion or integration success claim.

Same-context rewrite covered this recovery addendum and owner-facing stop.
For the owner and resuming completion agent, the draft's “archive failed” was
replaced with “archive succeeded; whitespace validation failed.” Both targets
were materially simplified, preserving exact command/result, paths, recovery
permission, accepted checkpoint and no-merge/no-publication state. No unresolved
editorial ambiguity remains.


## Approved completion recovery and integration handoff

Owner replied “Approve” to removing only the surplus accepted-spec EOF blank
line and resuming completion. Exactly one newline byte was removed; requirement,
scenario and prior accepted content remain unchanged. Strict spec validation and
`git diff --check` now pass. The successful archive transaction was not repeated.
Archived planning, findings, task and delta bytes were compared with A and are
unchanged; the evidence record alone adds completion/recovery facts. All four
archive links still resolve. No roadmap effect or incoming active-path dependency
exists. No delivery regression rerun is needed for this whitespace-only repair.

Post-archive selected-package invocation still reports exact OpenSpec 1.8.0 and
Doctor reports a healthy repo-local root without warnings. The active change is
absent after successful archive, so ordinary change-scoped Status admission is
no longer applicable; it is not fabricated as passed. The earlier full exact
preflight admitted the archive transaction; this recovery checks the unchanged
runtime/root and the archived/spec surfaces directly.

Integration guards were requalified: local and freshly fetched origin/main
remain T=4d04d88a2291ddfd5a68d9c8fa5b2339336ce967, ancestor of accepted A.
GitHub's effective report remains direct-eligible and merge-commit compatible,
with no active required-PR rule. No PR is created; automatic PR head deletion
therefore does not apply. Owner's publication exception covers the integrated
main result only; topic branch and workspace are explicitly retained. The main
checkout's only dirt is the unrelated .pi/settings.json edit; its byte digest
matches the pre-archive observation, no staged content exists, and completion's
incoming tree does not change that path. Topic .pi/git/.gitignore remains excluded.

Select one completion descendant C with prefix complete:, message
“complete: archive accepted Pi Bash shell preservation”, owned paths exactly
the retiring active directory, its intact dated archive plus evidence addenda,
and openspec/specs/openspec-runtime-integration/spec.md. A remains unchanged and
reachable. No recovery content is excluded from C. No source, test, user guide,
settings, trust, roadmap or acceptance meaning changes. This record freezes the
completion result before integration; C is identified by its resulting Git commit.

After checkpoint C, recheck refs/policy/state and create no-fast-forward merge M
with parents T then C in the existing primary main checkout. Publish that exact
integrated main tip once through an explicit non-force push and independently
verify it; never publish the topic branch or remove either branch/workspace.
The ordinary merge commit and final verified Git/ref report supply exact C/M
identities and publication outcomes without a self-referential evidence commit
or post-merge successor. This paragraph is the authorized integration handoff,
not a claim that the pending merge or push has already succeeded. A failure
must preserve partial state and stop, without retry or rollback.

Same-context rewrite covered this completion addendum and final result for the
owner and recovery agent. “Completion finished” in the draft was narrowed to
“archive and validation finished; merge/publication are next” before those
operations. Both targets were materially simplified while retaining actual
versus pending operations, exact authority, A/T identities, EOF-only repair,
retained workspace/branch and dirt, no-retry boundary and evidence limitations.
