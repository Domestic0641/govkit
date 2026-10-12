# Execution evidence

## Result and remaining dependency

Local implementation, regression checks and documentation are delivered. Execution
remains incomplete: the actual Windows Pi-through-Paseo launch has not been
qualified or observed with corrected source. Tasks 1.1 and 4.1 remain unchecked;
1.1's code and local API inspection are finished, but its actual supported-launch
source/directory/trust qualification remains open. Tasks 2.1, 2.2, 3.1, 3.2 and
4.2 have their required local implementation and proof. This record reports
Automated Evidence 1–4 within the tested conditions; it grants no acceptance.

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

## Human Acceptance 1–2 and stopped execution handoff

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
