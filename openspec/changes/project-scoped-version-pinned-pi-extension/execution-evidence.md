# Execution evidence: project-bundled Pi extension

## Scope and current gate

The owner authorized execution of the stable reviewed change on
`change/project-scoped-version-pinned-pi-extension`, from checkpoint
`ecb68182be150cbbeb4427ebb22401981a470876`. The owner confirmed that the
existing `.pi/settings.json` change to `extensions: []` is intentional, must be
preserved and must not be included in execution commits.

The owner explicitly waived actual Paseo session placement for this execution
because it runs intentionally outside Paseo to avoid loading OSGK. That check
is **waived, not passed**. Git placement and overlap checks remain applicable.
The earlier actual-session verifier reported `hosted-session-cwd-mismatch`
with no `PASEO_AGENT_CWD`. The waiver accepts the loss of actual hosted-session
placement proof; it does not authorize host startup or migration effects.
Manual Governance validation passed without native session-history recording.
There is no claim of healthy automatic integration in this executing session.

The corrected plan is stable at `235435a6cfb04ee4d27f89f7cd6421927a587d1d`.
The owner approved one SDK-only repeat, cleanup and conditional implementation
resumption if its matched gate passed. That gate is supported below; tasks
1–4 now have delivery and bounded proof (23/26 at that checkpoint; now 24/26 after task 5.1). Delivery remains uncommitted.
Final group 5 observations, Change Review and Human Acceptance remain pending.
No existing/global setting change, package acquisition, migration, paid model
request, release publication or rollout was performed.

Earlier sections below preserve the successive initial observations and their
then-current limitations. The latest matched result and delivery section
supersede their pending-task/gate statements; failed observations are not erased.

## First-increment results (historical)

- OSGK main/child web tools, web dependency and web-specific code are removed.
  Native Bash/confirmation, Stage 1 selectors, `openai-codex` authentication,
  child isolation and cleanup, and progress guidance remain. Independent web
  extensions are owner-selected and never inherited by the child.
- The public native confirmation/Bash implementation after its source marker
  is byte-identical to the starting checkpoint. Its fixture no longer resolves
  a removed web dependency. The full native fixture suite has not been rerun.
- Protocol v3 names the exact entry and implementation, requires Pi 0.84.4
  and removes the independently versioned OSGK plugin floor. Startup,
  progress guidance and isolated review qualify intended source and actual
  implementation path through the bundled-source guard.
- `.pi/extensions/osgk.ts` forwards to the source in the same checkout. The
  guard reuses updater recognition for consumer managed hashes/modes and
  requires the necessary resources in inventory. Missing consumer state is
  not a bypass: only the exact canonical Git/source-development route is
  accepted, with a development checkpoint rather than release provenance.
- The updater's only early change allows the exact managed local entry path
  so consumer-integrity fixtures can exercise the existing verifier. Install,
  collision, release and preservation work remains pending.
- Source project settings preserve the owner's empty `extensions` list and
  existing conditional `autoload:false` suppression. Empty extensions does
  not disable ordinary local discovery. The suppression is valid only while
  its exact matching global base exists; effective host inventory is unknown.
  If the base is absent, do not perform trusted startup until its orphan
  package-acquisition risk is resolved under separate authority. No settings
  cleanup was performed or globally inferred.
- Root/Kit/extension documentation and the isolated-agent standard explain
  bundled source, no OSGK web tools, manual recovery and the narrow source
  development route. Canonical integration/confirmation guides preserve the
  native authority and history contract.
- Canonical installation guidance incorporates the accepted A–F transition:
  bounded inventory, participating-project preparation, exact cutover approval,
  dependent selection/suppression changes, truthful observation and recovery.
  It covers clean projects, global dependents, local opt-ins, temporary
  suppressions, stale direct/absolute paths and unrelated global resources.
  This is documentation, not host inventory or cutover authority. Task 2.5
  remains pending group 2 delivery and diagnostic reconciliation.

## Recorded checks

| Check | Result and limitation |
| --- | --- |
| OpenSpec exact-version preflight | Passed: 1.8.0, healthy Doctor, correct Git placement, apply/archive contracts. Actual hosted session placement remains waived. |
| Focused Pi adapter fixtures | 18/18 passed, no model requests. Includes registration, progress, protocol/path refusals, all 16 selector pairs, AuthCheck presence/absence, repository-read-only resources, invalid inputs/runtime substitutions, concurrency, timeout, cancellation and late-session disposal. |
| Bundled-source fixtures | Included above: accepted canonical source development and intact recognized consumer; refused unrelated missing-state repository, wrong entry, drifted implementation and symlink entry. Returns loading unobserved. |
| Documentation target/link review | 2/2 passed. |
| Native implementation comparison | Passed: public confirmation/Bash body unchanged from `ecb68182`. Source comparison is not execution proof. |
| JavaScript syntax and diff whitespace | Passed for bundled-source helper/updater and `git diff --check`. |

The focused command was:

```sh
node --test --test-name-pattern='adapter|Pi exposes|Pi registers|Pi isolated-review|Pi appends|Pi progress|Pi fails closed|Pi refuses|bundled project|bundled source|Pi 0.84.4|Stage 1 has' tests/pi-isolated-review.test.mjs
```

The fixtures import the candidate through Jiti with native Pi/Typebox aliases
from already installed dependencies. They do not prove normal host discovery,
Paseo loading, uniqueness or immutable released installation. Full repository
validation, remaining protocol tests, native SDK fixtures, release readiness
and Change Review Preflight remain pending.

## Current proof labels

- **Prepared files/source:** Complete planned implementation and guides exist;
  candidate construction binds one managed entry/source/protocol. Not an accepted
  or published release, nor proof of automatic activation.
- **Recognized installed state:** Managed-state and install/upgrade fixtures pass;
  no real upgraded consumer/immutable release is claimed.
- **Project settings/selection:** Owner settings preserved; representative bounded
  diagnostic fixtures pass. Effective existing host selection was not inventoried.
- **Actual loaded inventory:** Direct SDK array has one OSGK entry and one known
  diagnostic observer, no errors. Reused actual RPC sourceInfo identifies the
  intended project-auto entry. Their agreement is qualified cross-process inference,
  not exact Paseo-process cardinality or full provider/workspace qualification.
- **Native automatic integration:** Native SDK fixture regression passes with local
  synthetic stream capture. Not genuine existing-host Governance/provider acceptance.
- **Authenticated isolated Stage 1:** Not newly observed; unchanged auth/selectors
  have deterministic fixture protection. No paid reviewer trial was run solely to
  prove web removal.

## Approved bounded loading observation

Use only `/tmp/osgk-project-scoped-pi-entry-01a127b5` for a disposable candidate
project and empty Pi agent configuration. The root was absent when proposed.
Freeze the candidate source below and use the supported installed Pi/Paseo
route to open one no-model test session, inspect normal local discovery,
actual entry/source inventory, registered OSGK tool names and errors, then
close it and remove the disposable files. Do not treat a scratch project as
canonical governed placement or fabricate consumer release state.

No credentials, package installation/download, network/model requests,
existing global/project settings, running sessions, trust outside the
scratch project, worktree registration or release artifacts are in scope.
If the supported host needs additional effects or cannot expose adequate
inventory, stop and report that limitation. This observation alone would
not complete authenticated Stage 1 or native model-bound delivery evidence.
Task 4.1 host migration inventory/cutover needs separate approval.

| Frozen candidate path | SHA-256 |
| --- | --- |
| `.pi/extensions/osgk.ts` | `d363b34678353487832af2b56e7cc3e3c1cf740235ac386ae5eccaa988918e45` |
| `.openspec-kit/pi/package/extensions/index.ts` | `71e189746b896d4536da03f9831d6abe4366942ef03394cb7c60da88324b599f` |
| `.openspec-kit/config/pi-isolated-review-protocol.json` | `1964cc5c3ea9716816d8a46fec0fec5fefe1970994a3a170eb7bd43a0810e860` |
| `.openspec-kit/lib/pi-bundled-source.mjs` | `92fb79e8447456c915735bc2c791658136b81bbe5b9437f9dec1b772cce87ca9` |

The owner's preserved source settings hash is
`ca4bac1f3f4d90bc4c31a73025466f2c5d11841335afcd118295c68ecb270123`.


## Observation result: inconclusive

The owner approved the proposed test with “yes.” One session was launched
through the installed Paseo `PiCliRuntime`, using its normal `buildPiLaunch`
route to Pi RPC with `--no-session`. No daemon or replacement executing agent
was launched. Existing credentials/environment configuration were not passed:
the child used a scratch HOME, agent directory and temporary directory, empty
package/extension settings, and trust scoped only to the disposable project.
An explicit scratch observer command was intended to report configured tool
source metadata without a model request; it never became available.

The scratch project was a local clone of the exact execution branch with the
frozen candidate files copied over. No consumer install state was fabricated.
The local clone assigned its source checkout path as Git `origin`, rather than
retaining that source's canonical upstream URL. Pi discovered
`project/.pi/extensions/osgk.ts`, imported the forwarding implementation and
failed during the factory's intended-source qualification:

```text
Failed to load extension: source-checkout-identity-unqualified
Pi RPC process exited with code 1 and signal null
```

The clone's origin explains this refusal under the inspected guard. This
supports normal discovery reaching the forwarding implementation within the
scratch conditions; it neither contradicts nor confirms successful loading
in a qualified source checkout or recognized installed consumer. There was
no successful state/tool inventory response, authenticated Stage 1 or native
model-bound automatic Governance observation. Task 1.9 remains pending;
substantial updater work remains gated.

The child exited. The test runner closed its session handle and removed
`/tmp/osgk-project-scoped-pi-entry-01a127b5`; absence was checked afterward.
Candidate files and owner settings were not changed. No second session was
started under this one-session approval.

The smallest next observation is a second otherwise identical isolated
session, with the disposable local clone retaining the execution checkout's
verified canonical upstream URL as origin. That is scratch-clone metadata,
not a guard bypass, consumer state or immutable release provenance. A second
session requires a new bounded approval; all prior exclusions still apply.

Inspected installed host sources: Paseo `providers/pi/cli-runtime.js` and
`providers/pi/runtime.js`; Pi RPC documentation, resource-loader API, trust
manager and tool-source metadata types. They establish the launcher and
available read-only RPC/observer interfaces, not a successful loading result.

## Corrected observation: startup supported, inventory proof incomplete

The owner separately approved a second otherwise identical single-session
observation. The same frozen candidate hashes were checked before setup.
The disposable local clone retained the execution checkout's verified
`https://github.com/Domestic0641/openspec-governance-kit.git` upstream URL.
This changed only scratch Git metadata, not guard code or consumer provenance.
The same installed Paseo `PiCliRuntime` launcher, isolated empty agent settings,
scratch-only trust, environment exclusions and no-session mode were used.

Pi RPC returned a healthy initial state (`messageCount: 0`,
`isStreaming: false`). The scratch observer extension command executed without
a model turn (`agentStarts: 0`). It reported these configured tool names:

```text
read, bash, powershell, edit, write, grep, find, ls, osgk_isolated_review
```

Active tools were `read`, `bash`, `edit`, `write`, `osgk_isolated_review`.
No `web_search` or `web_read` appeared; no extension errors were reported.
The command inventory also exposed the explicit scratch observer, Pi's
built-in inline llama command and discovered project skills. These are not
OSGK loaded-extension inventory or cardinality evidence.

**Supported within tested conditions:** Pi's normal project-local discovery
can load this frozen forwarding entry through the installed Paseo launcher
and the source-development guard can accept the qualified scratch clone.
The candidate registers the isolated-review tool without OSGK web tools.
No guard bypass, inherited credentials, package acquisition or model request
was used. This does not establish immutable consumer readiness or native
model-bound automatic Governance delivery.

**Inconclusive:** Task 1.9 also requires actual loaded-resource paths,
cardinality and conflict evidence. The observer emitted only tool names: it
selected a `source` property rather than Pi's `sourceInfo` metadata, so tool
source metadata was not captured. Even corrected tool metadata would not,
by itself, be the complete loaded-extension inventory or rule out hidden
competing instances. The inspected RPC commands do not expose that full
inventory. Do not reinterpret this successful tool observation as satisfying
the task's explicit inventory requirement.

The session was closed and the disposable root removed; absence was verified.
Owner settings and frozen candidate implementation files remain unchanged.
No third session was started. Task 1.9 remains pending, and substantial group
2 updater work stays gated. Before another host observation, qualify a
supported way to obtain the required resource inventory; do not add custom
loader machinery, blindly retry or weaken the reviewed proof requirement.
Any additional session/effects need their own exact approval.

## Paired observation: source provenance captured, SDK capture incomplete

The owner approved one RPC session plus one matched public SDK load, with
conditional delivery resumption only if the gate passes. Both were performed
in the approved disposable root, using the frozen candidate, canonical origin,
empty project/agent package selections, scratch-only trust and PI_OFFLINE=1.
Credentials and existing settings were not passed or changed. The RPC observer
registered before invocation and captured the complete actual sourceInfo for
osgk_isolated_review: auto/project/top-level at `.pi/extensions/osgk.ts` in the
scratch checkout. No agent_start occurred; the RPC process closed with code 0.

The SDK subprocess loaded and passed the Pi 0.84.4 and empty-loader-errors
checks. Its classifier then failed: `path.includes('osgk')` matched the shared
scratch root for the ordinary diagnostic observer too, giving `2 !== 1`.
This is an apparatus error, not evidence of duplicate OSGK instances. The full
SDK inventory existed in memory but was not printed or saved before the
assertion. Cleanup removed the scratch scripts; no full inventory can be
recovered from preserved output. Do not infer identities/cardinality from the
count or rerun a resource load to recover unknown evidence under old authority.

[Preserved bounded result](paired-loading-observation.json) contains the actual
RPC notification metadata, frozen candidate hashes, reconstructed exact launch
configuration and the limited SDK checks. It is explicitly incomplete, not a
complete SDK inventory. Scratch absence was verified; both processes ended.
Task 1.9 remains pending, so substantial updater work cannot resume yet.

Proof-work reset: no more harness or architecture work is warranted. The
smallest decision-relevant next check is one SDK-only load in the reconstructed
identical disposable configuration, reusing the captured RPC provenance. Save
its entire sanitized inventory before assertions; classify using exact entry
identity and account separately for the known observer, rejecting unexpected
entries instead of matching the temporary-directory name. Do not repeat RPC.
Require the same candidate/settings/trust/paths and disclose cross-process
inference as the reviewed plan requires. If reconstruction or equivalence
fails, stop. This SDK-only repeat needs new bounded authority; no repeat was
performed here, and no product code was modified.


## SDK-only repeat: early gate supported

The owner's “yes” approved exactly one SDK-only repeat in the reconstructed
`/tmp/osgk-project-scoped-pi-entry-01a127b5` configuration. Frozen source hashes,
Pi 0.84.4, actual cwd, agent directory, canonical origin, empty settings,
scratch-only trust and explicit observer selection were matched before loading.
Credentials, existing sessions/settings, downloads and model/network requests
were excluded. Inventory was preserved before assertions; exact entry identity
replaced the erroneous shared-directory substring classifier.

[Preserved result](paired-loading-observation.json) records the complete
unfiltered SDK instance array: intended `.pi/extensions/osgk.ts` and the known
observer, with paths/resolved paths/sourceInfo/hidden state, tool and handler
names, and zero loader errors. The entry registered `bash`,
`osgk_isolated_review` and the expected session/context hooks. Its sourceInfo
matches the earlier captured actual RPC provenance. No RPC session was repeated.
The SDK process exited and scratch absence was verified.

This satisfies corrected task 1.9's early matched gate and activates the owner's
conditional delivery resumption. It is direct SDK cardinality plus direct RPC
provenance, with qualified inference between them. The known CLI inline llama
extension is non-OSGK and absent from SDK; full Paseo provider/workspace,
consumer-native binding, multi-project and migration proof remain group 5.

## Resumed delivery: tasks 2–4

- Distribution/release enumeration and updater validation own only the exact
  `.pi/extensions/osgk.ts` exception. Historical compatibility inventories remain
  unchanged; settings and unrelated extension resources are not managed.
- Incoming source/collision checks precede writes/removals. Unsafe parent links
  and types, unowned entries, committed-base occupancy and active overlap
  (including paths beneath an incoming file) are refused. Existing managed
  entries remain replaceable. Fresh install/upgrade fixtures preserve settings.
- Release construction binds entry, implementation, guard and protocol bytes to
  one source/manifest; missing or incompatible resources are refused, even with
  unchanged Pi surfaces. Independent package-recommendation rewriting is removed.
  Source/immutable publication/platform gates remain. Bundle tests commit only a
  disposable candidate snapshot; they do not publish or prove an accepted release.
- Bundled diagnostics probe only portable Pi version and managed/source integrity,
  plus designated configuration metadata. They do not load resources or run package
  management. Status separates prepared/action-required/indeterminate/skipped from
  unobserved loading/trust/native integration. Optional diagnostic failure does not
  invalidate a completed Kit operation.
- Legacy reporting distinguishes matching-global-base filters from orphan
  declarations capable of project acquisition, direct/global discovery risks,
  duplicate explicit selectors and malformed/unknown scope. Conventional clone
  presence is not resolved commit/ref; trust metadata is configured-only, not
  actual trusted startup. Launch aliases, sessions and dependents stay unqualified.
- Canonical installation/transition/recovery now incorporates the corrected paired
  proof method and bounded inventory command. Operator order, dependent filter and
  global-direct-resource disposition, exact approval, quiesce/restart and no blind
  restoration are preserved. Release/setup/navigation/test consumers point to that
  owner instead of copying procedures. Task 4.1 delivers inventory guidance and
  fixture output, not permission or proof of actual host cutover.

### Immediate validation

| Check | Actual result and boundary |
| --- | --- |
| Combined Pi/updater/release/distribution/documentation fixtures | 61/61 passed. Existing groups, bounded temporary roots; no network/provider request or immutable publication. |
| Native action runtime/SDK regression | 59/59 passed, including one nested case. Uses existing synthetic native-session/stream fixtures; not live provider/Paseo judgment. |
| Native Bash/confirmation body | Byte-identical from `export function registerActionBash` to `ecb68182`; current extension SHA remains frozen. |
| Strict OpenSpec validation | Passed for this change; final completion/review remains pending. |
| Syntax and whitespace | Release builder syntax and `git diff --check` passed. |
| Owner settings/temporary setup | Settings SHA unchanged; loading scratch and temporary `node_modules` link absent. |

The new inventory test initially used the wrong argument signature and then the
wrong expected classification token. Both apparatus defects were corrected;
the final combined run passed all 61. No product behavior or proof threshold was
changed to obtain a passing result. Native tests temporarily linked already
installed runtime dependencies only if `node_modules` was absent; the link was
removed afterward. No dependency acquisition occurred.

### Plan-relative implementation and writing reconciliation

Existing updater inventory/recognition, native discovery and public SDK boundaries
were retained. Checks use finite protocol/source identities and designated settings;
no resolver, migration database, permanent census, provider wrapper or new package
version selector was introduced. The incoming-path validation is shared by ordinary
install/upgrade rather than another transaction system.

Execution-owned writing targets: canonical install/upgrade setup and A–F transition;
release readiness; toolkit setup; docs navigation/test rationale; this evidence and
the progress note. Readers are operators, maintainers and later reviewers. Commands,
identifiers and historical observations were retained for exactness. Setup/release
passages were materially simplified around ownership, preparation versus loading,
and the next authorized action; corrected inventory/proof conditions were retained
because omission would change safeguards. Existing earlier orientation/profile/
confirmation targets remain reconciled in the first-increment result. No unresolved
writing meaning or permission change was introduced. Documentation links pass;
that is navigation evidence, not proof of writing quality or host operation.

## First consumer observation proposal (historical)

Tasks 5.1–5.3 require new bounded observation authority. The smallest next check is
one disposable candidate install/upgrade and native SDK observation, reusing the
unchanged early loader evidence. Proposed root:
`/tmp/osgk-project-bundled-final-01a127b5` (absence verified). Build exact local
candidate assets from the tested snapshot and prior `ecb68182` source solely for
fixture installation/upgrade, preserving their source/digest tuples and making no
accepted/published old-release claim. Use installed OpenSpec/Pi, no acquisition;
stop if required generation/dependencies cannot run offline. Perform one public SDK
load/session with empty scratch Pi selections and exact scratch trust, inspect
complete inventory/errors and reuse the existing local no-network native
confirmation/history capture method. Synthetic capture is not paid inference,
provider acceptance or exact Paseo-process enumeration. Preserve actual results
and cleanup. Existing credentials, settings/sessions, package removal, remote Git,
release publication and network/model requests remain excluded.

This proposed observation has not run. Multi-project isolation and any distinct
legacy supported-package cutover still need their own exact bounded authorization;
no real host migration is inferred from preparation or synthetic fixtures.


## Installed candidate observation: task 5.1 supported within scope

The owner approved the proposed disposable install/upgrade and SDK verification.
The fresh OpenSpec preflight passed at exact 1.8.0 with healthy Doctor and correct
Git placement; executing-session placement remains waived, not passed. The updater
`doctor` command separately reported missing installed state at the source base;
that is not the source checkout's OpenSpec Doctor or consumer recognition.

[Preserved consumer result](installed-candidate-observation.json) records frozen
claims, source snapshot/tree/commit metadata, both candidate source/digest tuples,
ordinary preparation checkpoints, recognized managed inventory, complete SDK
inventory, and selected native transport evidence. Fixture tags `v99.0.0` and
`v99.0.1` are locally built test assets, not accepted/published releases. Prior
source is the actual `ecb68182` baseline; the current snapshot copies the tested
payload, entry, package metadata and release builder into a disposable commit.
No real old bundled release or deployed consumer is manufactured from these tags.

The first builder invocation omitted its mandatory predecessor arguments and
stopped before installation or resource loading. Local inspection identified
`v1.17.0` and its exact commit; supplying them corrected this setup error. No SDK
load/session was retried. Both artifacts then built through their existing
source-version release builders with exact tuples and no remote effects.

The ordinary `runUpgradeCli` local-candidate route performed:

1. Fresh current-candidate install, with real installed OpenSpec generation.
2. Prior-source candidate install into a second fixture project.
3. Current-candidate upgrade of that prior managed installation.
4. Local fast-forward integration of fixture preparation commits only; both
   final consumers recognized the same complete managed inventory. Their
   project-owned Pi settings and introduction remained outside managed ownership.

One public SDK reload in the upgraded consumer exposed exactly one project-auto
`.pi/extensions/osgk.ts`, correct resolved path/sourceInfo, `bash` and
`osgk_isolated_review`, all six expected hooks, and no loader errors/web tools.
Pi was 0.84.4; agent settings were empty selections and trust was scratch-project
only. Inventory was saved before assertions. The unchanged early native discovery
claim was reused; RPC startup was not repeated merely for another task label.

A single fresh native SDK session reused the already-loaded resources and the
existing local synthetic stream-capture method. It observed automatic Governance
context before the first intercepted request, executed actual native Bash
`./osgk governance.confirm-frame establish --mode READ-ONLY`, and obtained an
established, recorded determination. The actual SDK-generated session ID matches
the disk header and native action references; action and delivery receipts share
one source identity. Final disk readback contains both action entries, the delivery
receipt and the tool result. The tool correctly reports disk durability unknown;
observed file presence does not establish fsync durability or provider acceptance.

The method used a non-secret in-memory fixture auth placeholder and intercepted
streaming before any provider dispatch. No real credentials, downloads, external
network/model request, worker trial, existing session/configuration change or
publication occurred. This is actual disposable consumer/native SDK transport
proof under synthetic input, not genuine model judgment, authenticated Stage 1,
healthy integration in this executing session or exact Paseo-process enumeration.

The SDK session was disposed and child exited. All disposable source clones,
assets, preparation worktrees, agent files and sessions were removed; root absence
was verified. All four frozen candidate hashes and owner settings SHA remained
unchanged. Task 5.1 is supported within these conditions; tasks 5.2–5.3 remain.

Writing reconciliation: this result section and progress note serve the owner and
later reviewers. The proposed narrative was simplified into source, preparation,
loading, native capture and cleanup order. Exact identifiers and durability,
synthetic-input, provider/Paseo and fixture-release limitations were retained for
fidelity; they are not waived or passed. No permission or protected plan meaning
changed.

### Next bounded decision

The next eligible observation is task 5.2: two separately bound bundled-model
candidate projects and one unrelated repository, with a fresh tracked worktree
of one candidate project. Proposed root:
`/tmp/osgk-project-bundled-isolation-01a127b5`. Use only local candidate artifacts,
installed OpenSpec/Pi, empty scratch global selections and exact per-root trust.
Perform four public SDK inventory loads (two projects, unrelated repository,
fresh worktree); preserve complete arrays/errors and source/manifest hashes before
assertions. Expected one own OSGK instance in each participating root and none in
the unrelated repository, with no cross-project substitution or missing-Kit
failure. Fixture version differences must be identified as such, not real old
releases. Reuse task 5.1 native capture; no model/session-resume or existing host
change is proposed. Report actual new-worktree loading and leave genuine running/
resumed-host and provider/Paseo-process limits explicit. Cleanup everything.

This isolation observation is not yet authorized or performed. No legacy package
removal/cutover is included; any distinct task 5.3 operation needs its own exact
approval. Independent Change Review and Human Acceptance remain pending.


## Isolation observation: task 5.2 supported within scope

The owner approved four SDK loads under
`/tmp/osgk-project-bundled-isolation-01a127b5`, with the previous exclusions and
cleanup. The exact-version preflight was refreshed before mutation. Claims,
expected counts, authority, conditions and stops were saved before assembly/loading.
[Preserved isolation result](isolation-observation.json) contains both complete
candidate tuples, frozen original hashes, four unfiltered inventories/errors,
configuration/trust roots and observed entry/source/installed-state identity.

Two ordinary local-candidate installations produced fixture Kit versions
`v99.1.0` and `v99.1.1`, each with real installed OpenSpec generation and local
fast-forward integration. The second source differs by an expressly identified
identity-only fixture comment; its implementation digest differs without changing
runtime contract. These are representative compatible bundled-model test sources,
not real historical or published releases. No independent OSGK package was installed.

| Observed root | Direct SDK OSGK instances | Source result |
| --- | --- | --- |
| Project A | 1 | Own project-auto entry; recognized `v99.1.0` source |
| Project B | 1 | Own project-auto entry; recognized `v99.1.1`, distinct implementation digest |
| Fresh tracked A worktree | 1 | Own worktree entry; tracked file; recognized A version and implementation digest |
| Unrelated repository | 0 | Empty extension array; no OSGK managed context block or missing-Kit loader error |

All four arrays had zero loader errors. Each participating instance registered
only native `bash` and `osgk_isolated_review`, with the expected six hooks and no
OSGK web tools. Resource paths, resolved paths/sourceInfo and recognized hashes
agree with the respective root; there is no observed cross-project substitution.
Inventories were saved before assertions. Pi was 0.84.4 on Linux; globals were
empty scratch selections and trust was explicitly scoped to the four roots.
No unexpected entries, skipped relevant package or resource-load retry occurred.

This proves the bounded SDK source/isolation and fresh-worktree claims. It does
not enumerate an actual Paseo process, qualify full managed provider/workspace
injection, exercise a resumed/running user session, establish provider acceptance,
or remove an existing host's legacy exposure. Those distinctions remain explicit;
no missing check is waived or marked passed. Task 5.1 native transport evidence
was reused rather than creating sessions or repeating model-bound capture here.

The child exited. All scratch consumers, assets, source clone, worktrees and
agent settings were removed; absence was verified. Original four candidate hashes
and owner settings SHA are unchanged. Task 5.2 is complete within these conditions;
progress is 25/26, with task 5.3 and subsequent independent review still pending.

Writing reconciliation: this result section, task progress note and next approval
request serve the owner/later reviewers. Results were simplified into scope,
source construction, per-root outcomes and remaining limits. Exact paths/tags,
synthetic-version, SDK/Paseo, resume and cleanup qualifications were retained to
avoid stronger claims. No protected plan meaning or new permission was inferred.

### Remaining legacy-cutover approval

Propose one entirely disposable supported-package cutover under
`/tmp/osgk-project-bundled-cutover-01a127b5` (absence verified). It would use only
fixture host/configuration/projects, never the actual user's global settings or
sessions. Preseed Pi's conventional Git cache by local cloning the known
`ecb68182be150cbbeb4427ebb22401981a470876` legacy source; select exactly
`git:github.com/Domestic0641/openspec-governance-kit@ecb68182be150cbbeb4427ebb22401981a470876`
in scratch agent settings. This is cached legacy-source observation, not network
acquisition or an immutable published installation claim. Existing installed
`/home/ubuntu/Dev/openspec-governance-kit/node_modules/pi-web-access` and its
needed dependencies may be read through a scratch-only dependency link; no
installation or mutation of that existing dependency tree is proposed.

Designated scope: two fixture dependent projects, one source-development clone
and one unrelated fixture repository; scratch-only global Git selector,
`agent/extensions/osgk-legacy.ts` forwarding selector, and participating legacy
project pins/direct paths/conditional suppression declarations. Preserve a named
unrelated fixture package/extension and unrelated settings. Inspect exact prestate,
observe legacy inventory, and create/quiesce only fresh no-model SDK fixture
sessions. Prepare/integrate both fixture projects through ordinary candidate
upgrade, retire only the disclosed fixture project declarations/global direct
file before restart, and run supported Pi removal of that exact Git source only
against the scratch agent directory. Resolve scratch-only trust and capture fresh
post-cutover SDK source arrays/conflicts/session identities, including source
worktree and unrelated-repository cases. Do not reuse old session qualification.

SDK 0.84.4's inspected package manager uses existing cached Git directories offline;
missing resources are skipped rather than acquired. Any unavailable dependency,
unidentified selection/ownership, unexpected required effect or inconclusive
operation stops; no blind retry, automatic restoration, resolver or permanent
inventory is proposed. All clones/configuration/sessions/package effects stay
under the named root and are cleaned up after evidence preservation. No actual
credentials, downloads, external network/model request, existing host/session/
settings change, remote Git or publication is in scope. This operation is not yet
authorized or performed; it would demonstrate fixture cutover, not production
migration of unknown dependents.


## Windows transfer checkpoint

The owner requested a Windows-host handoff and commit/push of all evidence.
[Windows handoff](windows-host-handoff.md) transfers this intermediate execution
snapshot and all three observation packets with the implementation needed to
reproduce them. Source mutation owner/prefix: Execute / `execute:`; reviewed
planning parent `235435a6` and published predecessor `ecb68182` are preserved.
No working execution checkpoint previously existed. Selected action: one initial
intermediate execution commit, then exact same-branch non-force publication.
Cross-machine reliance requires durability; no amendment or completion/review
transition is intended while task 5.3 and native Windows validation remain.

Owner `.pi/settings.json` stays uncommitted and excluded. Its older tracked source
selectors therefore remain in the receiving snapshot and are explicitly flagged
as unsafe to activate without qualification. The executing-session placement
waiver does not transfer. Windows host/effect approval and legacy cutover remain
missing; preparation/publication is not authority to perform either.

Handoff preparation found a clean-snapshot fixture defect: the release fixture's
local clone had no changes after the source was committed, so its setup commit
would fail. Added `--allow-empty` to that existing temporary fixture commit. This
is apparatus-only, not a changed runtime/release requirement or resource retry.
The affected release/adapter/updater/distribution/documentation checks are run
before checkpoint; actual results are reported with the handoff.

Writing reconciliation: Windows handoff and this transfer section target the
receiving owner/agent. The candidate was simplified into receive, avoid accidental
activation, inspect evidence, qualify Windows effects, verify and return order.
Exact commands/identities and authority, settings exclusion, Windows skips,
SDK/Paseo/provider, synthetic-source and pending-cutover limits were retained.
No protected meaning or host permission is supplied by the document itself.

Transfer validation: the affected combined fixture command passed 61/61 after the
clean-snapshot setup correction. Previous native SDK regression remains 59/59;
it was not blindly repeated for this record-only handoff.
