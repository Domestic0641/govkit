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

## Windows validation attempt: incomplete

The owner approved one bounded Windows validation attempt under
`C:\Dev\osgk-win-validation-a26f7af8`, including disposable fixtures, copied
installed dependencies, scratch trust, normal SDK discovery, conditional synthetic
native capture, evidence preservation and cleanup. The approval excluded downloads,
real credentials/model calls, existing configuration or session changes, legacy
cutover, commits and review/completion. This attempt preserves published checkpoint
`a26f7af8f6b23a535b4633857dab42bb621496be`; no implementation correction or retry
was performed.

[Windows observation packet](windows-validation-observation.json) preserves the
pre-result claims and stops, exact environment and commands, candidate tuples,
complete test output, complete SDK instance inventory and loader errors, runner
scripts, source hashes and cleanup state. The observation began on October 10,
2026 in the Windows host's local time (October 11 UTC).

### Host, placement and isolation

The canonical primary checkout is `C:\Dev\openspec-governance-kit`, on `main`.
The owner-started Codex session occupies the registered change worktree at
`C:\Users\millard1\.paseo\worktrees\2mjvnuxd\project-scoped-version-pinned-pi-extension`,
Paseo workspace `wks_4e72c733da7f2efb`. Generic Git placement and the repository
helper's actual-session check passed without transferring the Linux waiver.
The fetched same-named branch and local HEAD both equal the published checkpoint.
All three registered source worktrees were clean before validation. Governance
was semantically validated manually; native session-history recording was unavailable.

Node 24.20.0, Git 2.55.0.windows.3, Windows bsdtar 3.8.8 and OpenSpec 1.8.0
were installed. Exact OpenSpec preflight passed with healthy Doctor and matched
placement. Global Pi is 0.85.1 and was not used for validation. Pi 0.84.4 and
its installed dependencies were copied from the existing cached repository's
`node_modules` into the disposable root; no installation or download occurred.

The fixture source was a local, independent clone at the exact checkpoint.
Only its project settings were replaced with empty package/extension selections;
the unsafe committed source settings were never activated. Scratch agent settings
also used `packages: []` and `extensions: []`. Children received an environment
allowlist with root-contained HOME/USERPROFILE, application-data, cache, temporary,
Pi agent and session paths, `PI_OFFLINE=1` and disabled version checking.
Inherited credentials, Pi/Paseo launch injection and `NODE_OPTIONS` were absent.
Model networking was disabled in the synthetic runtime fixture. Native discovery
used no explicit extension path, loader override or `noExtensions` switch.
The adapter's existing child-isolation fixture flags are separate from this
normal-discovery observation.

### Focused Windows results

The two handoff test commands ran once from the isolated copy with TAP capture:

- The six-file platform/adapter/updater/release/distribution/documentation group
  reported **64 passed, 7 failed, 0 skipped**, out of 71 tests.
- `tests/agent-action-runtime.test.mjs` reported **55 passed, 0 failed, 4 skipped**,
  out of 59 tests including its nested case.

All seven focused failures are in `pi-isolated-review.test.mjs`. Six reported
setup timeouts instead of the expected success or failure; the late-session
disposal assertion observed zero disposals instead of one. The fixture's setup
budget is 100 ms, while the reported timeouts were 133–169 ms. This suggests a
timing limitation but does not prove the intended checks would pass with a larger
budget. The packet retains every failed test name, assertion and stack; no budget
was changed and no test was retried.

The four native skips are two oversized command-line cases, the POSIX
`$$`/`kill(pid,0)` child-termination check, and the file-symlink refusal case where
Windows privileges were unavailable. Directory-junction coverage ran. Skips are
not passes, and no machine policy or privileges were changed. Synthetic SDK
fixtures do not establish provider acceptance or actual Paseo-process cardinality.

### Consumer installation succeeded; loading observation was inconclusive

The ordinary local-candidate builders produced fixture tags `v99.0.0` from
`ecb68182be150cbbeb4427ebb22401981a470876` and `v99.0.1` from the published
checkpoint. Both used locally verified predecessor `v1.17.0` at
`6a98ab1ed31a58b3d46442acd45bd278ce6d33a3`. These are test assets, not published
or accepted releases. Their source and archive/manifest digests are in the packet.

Native `osgk.cmd` prepared a fresh current-candidate installation, a prior-candidate
installation in a second project, and its current-candidate upgrade. Only fixture
preparation commits were fast-forwarded, and their temporary worktrees were removed.
Both final consumers passed managed-state recognition and retained their scratch
project settings. Current-candidate diagnostics reported source preparation with
loading unobserved. The prior candidate's diagnostic reported
`compatible-osgk-protocol-invalid`; its installation still completed. This partial
diagnostic result is preserved, not represented as prior-runtime readiness.

One public SDK discovery load targeted the upgraded consumer with scratch-only
trust. Its complete inventory was saved before assertions: **zero loaded extension
instances and one error**, at the intended `.pi/extensions/osgk.ts` entry:

```text
Failed to load extension: bundled-extension-source-mismatch
```

The observation runner incorrectly retained process cwd at the disposable source
copy while passing the upgraded consumer as the loader cwd. Extension startup
checks `process.cwd()` against its own source; the two roots therefore explain
the refusal. This is an apparatus error and leaves successful Windows loading
inconclusive, not a demonstrated Windows product defect. No loader retry occurred.
The dependent consumer synthetic native session was not created. Tool names were
not substituted for instance inventory, and the passing native fixture group was
not treated as consumer-loading proof.

### Preservation, cleanup and remaining work

The original source settings and all four frozen candidate-file hashes remained
unchanged. The published HEAD and original three registered worktrees are unchanged.
No existing global extension, trust, settings, credentials or sessions were changed.
The two test runners exited; the final process check found no remaining Node
process matching the disposable root or native runtime test command.

Cleanup is **blocked**, not complete. Automatic approval review rejected the
PowerShell cleanup command before execution with `blocked by policy`, without a
more specific reason. The command included exact-root and preserved-evidence
checks and would remove only the two root-contained junction entries and the
approved disposable tree. No alternate deletion method was attempted.
`C:\Dev\osgk-win-validation-a26f7af8` remains, including dependency copies,
fixture repositories, scratch configuration, test session data and captured results.
The complete result packet is also preserved in this change before cleanup.

Windows release readiness is not supported by this attempt. The seven focused
failures need disposition, and successful consumer discovery/native capture still
needs a separately authorized corrected observation with matching process/loader
cwd. Task 5.3 legacy cutover remains unattempted; progress stays 25/26. No independent
review, Human Acceptance, completion, archive, publication or commit occurred.

Writing reconciliation: this Windows section and the packet's assessment text
serve the owner and next executor. The rewrite separates installation results
from the loading apparatus error, names unproved assertions and skips, and states
the cleanup block plainly. Exact identities, commands, inventories, errors and
approval boundaries were retained. No failure or missing proof was rewritten as
a pass, and no new permission was inferred.

## Windows continuation: corrected checks and native capture supported

The owner then preauthorized continued solution iterations without further
approval. This superseded the earlier no-retry boundary for the Windows work;
the exclusions on downloads, real credentials/model calls, existing host changes,
legacy cutover, publication and review/completion remain. The earlier failed
results are preserved above and in the observation packet.

Two apparatus corrections were sufficient. The existing adapter fixture now
allows 1,000 ms on Windows instead of 100 ms for source-identity Git probes and
mock child execution. Other hosts retain 100 ms. Production code, its 600,000 ms
timeout and all fixture assertions are unchanged. The corrected SDK runner starts
with its process cwd equal to the installed consumer's loader cwd, using a new
empty `agent/attempt-2` under the same approved root. Retained candidate archives
were rehashed successfully, and the consumer was recognized again before loading;
installation and upgrade did not need repeating.

This remains within the reviewed validation boundary: adjusting an existing
fixture budget and correcting the observation process's cwd do not change project
behavior, proof requirements or architecture. A new timing harness, guard bypass,
product timeout change or repeated full suite would add work without addressing a
remaining risk. The testing guide records both Windows setup requirements.

### Corrected adapter result

The full `tests/pi-isolated-review.test.mjs` file ran once with the correction:
**23 passed, 0 failed, 0 skipped**. This includes all seven previously failing
cases, all sixteen supported model/reasoning pairs, setup/review timeouts,
cancellation, runtime substitution refusal and late-session disposal. The test
file's exact hash, command and complete TAP output are preserved in the packet's
`iteration` object.

The unchanged 48 non-adapter passes from the first focused command and the native
runtime result of 55 passes/four skips remain applicable. These are results from
separate runs, not a claimed rerun of the entire combined command. The four
Windows skips remain limitations, not waived or passed checks.

### Normal discovery and native session result

The corrected child used the same copied Pi 0.84.4, empty scratch selections,
offline environment and unchanged installed candidate. It granted trust only to
the disposable upgraded project. Normal public SDK discovery saved its entire
extension array and errors before assertions: **one own project-auto entry,
zero loader errors**, with native `bash`, `osgk_isolated_review`, all six expected
hooks and no OSGK web tools. No explicit extension path, discovery suppression,
injected factory or loader override was used.

One new SDK session then executed native Bash
`./osgk governance.confirm-frame establish --mode READ-ONLY` using an intercepted
synthetic stream. The native result was established with `historyRecorded: true`.
The real SDK session ID `01a128b7-68ab-7752-8ff1-b0fc1acafda5` matches the disk
header, preparation/action records and delivery receipt. All three records share
one source identity and were read back from disk with the successful tool result.
The two captured requests contain one automatic Governance body before the tool
and zero additional bodies afterward. Extension errors were empty.

Complete requests, instance inventory, errors, native branch, disk readback and a
separate identity/context audit are preserved in the packet. The session was
disposed and its child exited. The auth placeholder was synthetic and in memory;
no provider dispatch occurred. Disk readback proves presence, not fsync durability.
This supports the bounded Windows consumer/native SDK journey, not provider
acceptance, actual Paseo-process cardinality, legacy cutover or continuity of an
existing user session. The original candidate/runtime/settings hashes remain
unchanged; only the fixture, testing guidance and evidence changed in this worktree.

### Cleanup and current disposition

The updated evidence was preserved before cleanup. A fresh inspection found the
same two dependency junctions, both pointing inside the approved disposable root,
and no remaining matching test/observation Node process. Both junction entries
were removed successfully using explicit nonrecursive native PowerShell calls.
The subsequent literal-path recursive removal of
`C:\Dev\osgk-win-validation-a26f7af8` was again rejected before execution by
automatic approval review: `blocked by policy`. No more specific reason was
supplied. Owner permission is present; this is a platform block, not a pending
approval. No alternate recursive deletion mechanism was used.

The disposable root still contains copied dependencies, fixture repositories,
scratch configuration/session data and results, but its two dependency junctions
are absent. Cleanup therefore remains blocked. The packet retains both rejection
events and the successful junction-removal outcome.

The bounded Windows validation claims are now supported with the four recorded
platform skips and SDK/provider/Paseo limits. This does not declare general release
readiness or complete delivery: task 5.3 remains unattempted and progress remains
25/26. No commit, amendment, review, acceptance, archive or publication occurred.

Writing reconciliation: the testing-guide paragraph, this continuation and the
packet's new assessment were rewritten around the two corrections, reused versus
new proof, and the platform cleanup block. Exact test counts, identities, raw
capture and exclusions were retained. Earlier failures remain historical evidence;
no changed plan meaning or additional authority is inferred.

The owner explicitly renewed the exact root-removal instruction after this
continuation. Fresh inspection confirmed the root, preserved evidence and no
remaining links. The same native literal-path PowerShell removal was again
rejected before execution as `blocked by policy`; the root remains. No alternative
deletion mechanism was attempted. This is not missing owner permission.

The owner subsequently took over cleanup with ?I will delete it later.? Cleanup
is now owner-deferred: the disposable root remains, its dependency junctions are
removed, and no further agent deletion is planned. Evidence remains preserved in
this change. This disposition does not claim removal or change validation results.

### Windows disposable legacy cutover — task 5.3

The owner approved the disclosed task 5.3 observation after Windows scope
preparation. The bounded migration is **supported within tested conditions**.
Complete inventories, errors, commands, scripts, settings snapshots and native
session captures are preserved in [the cutover packet](windows-cutover-observation.json).
This section records execution evidence for maintainers; it does not change the
transition procedure or authorize production migration.

The observation used `C:\Dev\osgk-win-cutover-a26f7af8`, verified absent before
creation. All fixture projects, dependencies, candidate archives, configuration,
temporary files and sessions remained beneath it. Node 24.20.0, Git
2.55.0.windows.3, Pi 0.84.4 and OpenSpec 1.8.0 were locally available. Exact-version
preflight and actual Paseo-session placement passed. The governed checkout stayed
at `a26f7af8f6b23a535b4633857dab42bb621496be`; its existing four dirty files were
preserved. The governing agent was Codex, not Pi.

The scratch agent selected exactly
`git:github.com/Domestic0641/openspec-governance-kit@ecb68182be150cbbeb4427ebb22401981a470876`
from a preseeded local clone, plus `agent/extensions/osgk-legacy.ts`. Two dependent
projects used the prior `v99.0.0` fixture candidate; one had a matching
`autoload:false` filter delta, and the other a direct legacy path. A source clone
and unrelated repository completed the designated project set. The original
source settings were never copied into an active test configuration unchanged.
An unrelated scratch package, direct extension and settings values provided
preservation checks. Candidate archives reused the exact verified hashes from
the earlier Windows journey; these synthetic versions are not published releases.

Child environments used an allowlist, scratch HOME/USERPROFILE and temporary
directories, `PI_CODING_AGENT_DIR`, `PI_OFFLINE=1`, disabled version refresh and
model networking, and file-only Git acquisition. No inherited credentials,
Paseo inputs, provider extension injection, explicit `-e` or `--no-extensions`
were supplied. Normal SDK discovery was used. Installed `pi-web-access` 0.27.0
loaded successfully with its available Pi AI 0.85.1 peer; the Pi host remained
0.84.4. Legacy web behavior was not exercised or certified.

The pre-cutover inventories were saved before assertions. Dependent A loaded one
legacy forwarding entry and created a session that was disposed before migration.
Dependent B exposed two legacy instances and four duplicate-tool conflicts. The
runner initially asserted zero errors before distinguishing pre- from
post-cutover state; it stopped before creating B's session. Inspection established
the exact expected legacy conflicts, so the continuation reused that inventory
without a blind reload. The failed assertion remains in the packet.

The first upgrade attempt then stopped with `tool-unavailable`. A read-only
reproduction identified `ENOBUFS`: the disposable `node_modules` junction produced
over 1 MB of untracked Git output. No upgrade worktree existed. Adding only
`/node_modules/` to each fixture's `.git/info/exclude` allowed the ordinary upgrade
to proceed. The failure and correction are retained; the updater's diagnostic
and buffer behavior were not changed or claimed fixed.

Both projects then upgraded through normal `osgk.cmd upgrade --prepare` and
fast-forward integration. With the old session closed, the runner retired all
designated project legacy selectors and moved the scratch forwarding file out of
discovery. Pi's supported `remove` command removed the exact scratch package
selection and cache. No Pi session was started between the file upgrades and
completion of selector retirement. Both consumers were recognized against their
managed install state before fresh post-cutover observations.

| Post-cutover fixture | OSGK instances | Other instances | Loader errors |
| --- | ---: | ---: | ---: |
| Dependent A | 1, own bundled entry | 2 | 0 |
| Dependent B | 1, own bundled entry | 2 | 0 |
| Source clone | 1, own source entry | 2 | 0 |
| Unrelated repository | 0 | 2 | 0 |

Full source paths and source metadata, not tool names alone, establish these
counts. Both unrelated resources and every unrelated settings value survived.
The source clone loaded without fabricated consumer install state. All four
post-cutover sessions had distinct new IDs and were disposed. Each participating
session captured two native action records and one delivery receipt with matching
source/session identities; the records were visible in captured disk history.
The unrelated session had no OSGK records. Native `READ-ONLY` confirmation used
an intercepted synthetic stream, with no provider dispatch or real model call.
Provider acceptance and history durability remain unobserved/unknown; fresh
session proof does not qualify reuse of an old session or actual Paseo-process
cardinality. Earlier Windows skips remain unchanged.

Post-observation hashes match all five frozen source settings/entry/runtime/
protocol/guard files. No real global package, trust, settings or existing session
was changed. Final cleanup is owner-managed: this new root remains with internal
dependency junctions, and no recursive root cleanup was attempted. The earlier
Windows validation root also remains owner-deferred. Evidence is preserved
outside both disposable roots.

Task 5.3 is complete for the approved bounded observation, bringing the task
ledger to 26/26. Independent review, acceptance, release suitability, unknown
host dependents and production rollout are not established by this result.
The owner's intermediate-execution restriction remains: no commit, amendment,
review/completion transition, merge or publication was performed.

Writing reconciliation: this result section was rewritten around authority,
observed sequence, preserved failures and bounded conclusions. The task progress
note was simplified to distinguish completed fixture evidence from pending
review. Exact identities, counts, restrictions and raw packet records were
retained; no planning or acceptance meaning was changed.

### Windows successor checkpoint scope

The owner said “ok continue” after the recommendation to authorize a successor
execution checkpoint. This authorizes one local `execute:` commit of the completed
Windows work. The earlier restriction on entering review/completion remains;
publication, merge and cleanup are not part of this checkpoint action.

Run/session label: `windows-execute-checkpoint-2026-10-11`, in the existing
owner-started Windows Codex/Paseo workspace. The source mutation owner remains
`osgk-change-execute` for this change. Reviewed-plan baseline is
`235435a6cfb04ee4d27f89f7cd6421927a587d1d`; immutable published predecessor is
`a26f7af8f6b23a535b4633857dab42bb621496be`. That predecessor supplied the transferred
source and fixture candidates, so it must not be amended. The selected action is
one linked successor with message `execute: preserve Windows validation and legacy cutover evidence`.
Its parent will be the published predecessor; its exact resulting commit/tree
will be reported after Git verifies the checkpoint.

The expected tree differs from the predecessor only in `docs/testing.md`,
`tests/pi-isolated-review.test.mjs`, and this change's `tasks.md`,
`execution-evidence.md`, `windows-validation-observation.json` and
`windows-cutover-observation.json`. These are all execution-owned paths. There is
no incoming Review-owned record, roadmap effect, unrelated dirt or staged input.
The earlier sections and packets preserve the distinct Windows validation,
correction and cutover approvals and results.

Fresh actual-session placement and OpenSpec 1.8.0 preflight passed. Strict change
validation and whitespace checks passed. The adapter file hash matches the
recorded 23-pass corrected run; unchanged native and other focused results are
reused with their stated skips. Both JSON packets parse and retain their complete
inventories, errors, successful final observations and owner-managed cleanup
dispositions. No product or test behavior changed during checkpoint preparation.

Writing reconciliation: this scope note was rewritten to lead with the approved
Git effect and preserved stop. Exact paths, immutable identities, evidence
dependencies and validation limits were retained. This note grants no review or
acceptance status to the successor.

## Approved correction of isolated review findings

The owner's subsequent “approve.” authorizes the bounded correction batch
recommended by Review at `21b9c6afd48f25ca92ca69fa9346060c409d17ad`.
The settings exclusion, real-host boundaries and immutable earlier checkpoints
remain in force. No new change, production cutover or acceptance is implied.

For PSP-CR-S1-01, install and upgrade now stage exact manifest-owned destinations
even when ignored, and check that the prepared commit contains every owned file.
They do not adopt unrelated ignored settings. Upgrade also checks incoming paths
and their parents in the active checkout before creating its preparation worktree,
so ignored occupancy and unsafe parents cannot escape collision checks.
For PSP-CR-S1-02, project diagnostic selectors resolve from `cwd/.pi`; global
and absolute paths retain their meanings, and reported entries retain the selector.

The smallest sufficient correction reuses existing manifest validation,
no-follow path checks and Git preparation. One shared commit helper replaces
duplicated staging code; no new state, resolver, dependency or host mechanism
was added. Existing updater and adapter tests carry the new regressions.

The [complete correction packet](review-correction-observation.json) preserves
the runner, frozen claims, environment, hashes, commands, stdout and stderr.
New regressions failed against the reviewed implementation: install and upgrade
omitted the ignored entry, ignored occupancy was accepted, and diagnostic paths
were wrong. The red run reports five failures including nested cases. After the
correction, both complete affected test files passed: **49 tests, 49 passed,
zero failures, zero skips**. This proves the tested preparation/integration and
diagnostic behavior; it does not add live host or provider proof.

Correction tests used the already approved
`C:\Dev\osgk-win-cutover-a26f7af8` disposable root, with a copied candidate in
`projects\correction`, empty agent settings in `agent\correction`, and temporary
files in `temp\correction`. Child environment was allowlisted, with isolated
home/configuration, offline Pi, empty package/extension selectors and no inherited
credentials or Paseo launch inputs. The failing run may retain its preparation
worktree under that root. Root cleanup remains owner-managed; no deletion retry
or real configuration/session change was performed.

For PSP-CR-S1-03, README now describes the tracked direct selector and requires
qualified reconciliation before trusted discovery. The source settings file was
preserved. Task 1.6 is reopened because documenting the exclusion does not complete
its settings requirement. For PSP-CR-S1-04, tasks 5.1–5.3 are reopened at their
final supported-host proof boundary. Earlier SDK inventories, cutover results,
failures and Windows skips remain valid within their recorded conditions. The
earlier 26/26 claim is superseded; no requirement is reduced or waived.

### Missing Windows host observation: proposed effect boundary

The proposed root is `C:\Dev\osgk-win-host-proof-21b9c6af`, observed absent during
preparation. It has not been created. A future observation must freeze the exact
corrected candidate before execution; the root name identifies the review base,
not a claim that the candidate is unchanged.

Read-only inspection found the installed Paseo CLI wrapper at
`C:\Users\millard1\AppData\Local\Programs\Paseo\resources\bin\paseo.cmd`.
Its `app.asar` contains `@getpaseo/server`'s Pi `cli-runtime.js` and `runtime.js`,
exporting `PiCliRuntime` and `buildPiLaunch`. This qualifies file availability,
not successful Windows execution or package-export support. No daemon, Pi or
replacement governing agent was launched. Before observation, qualify use of
these installed modules without copying or replacing the provider implementation;
stop if the supported route cannot run under the bounded environment.

The proposed scope is one matched host/SDK observation for each of two installed
consumer fixtures with distinct bundled source copies and one unrelated fixture.
Use `projects\consumer-a`, `projects\consumer-b`, `projects\unrelated`,
`agent`, `home`, `temp`, `sessions`, `dependencies`, `observer` and `results`
only beneath the new root. Copy available Pi 0.84.4 dependencies locally; no
download or package acquisition. Keep all fixture repositories, preparation
worktrees, trust, configuration, temporary files and session captures there.
Trust only the three fixture projects through supported controls. No existing
Paseo workspace/session or governing agent is replaced or launched.

Child processes receive a new empty `PI_CODING_AGENT_DIR`, isolated home/profile
and temporary/configuration paths, allowlisted environment without credentials
or unintended provider/Paseo injection, `PI_OFFLINE=1` and disabled model refresh.
Scratch agent and project settings begin with `packages: []` and `extensions: []`.
Allow normal native discovery; no `--no-extensions` or explicit OSGK extension
path. If the established paired method needs a temporary diagnostic observer,
disclose `observer\source-info.ts` as an explicit non-OSGK input in both processes
and qualify its exact command before execution. Its creation and loading are
part of the proposed scope, not an inherited provider injection.

Capture full launch provenance, cwd, versions, source hashes, settings, trust,
agent directory, package availability and all host-specific inputs. Preserve
complete SDK instance inventories and errors before assertions; capture host
tool sourceInfo through the temporary native command. Compare matching tuples,
including non-OSGK resources and offline omissions. Expected SDK counts are one
own OSGK entry per consumer and zero in the unrelated fixture. Tool names alone
do not establish host cardinality. Unknown equivalence, loader errors, an
unsupported route or a required model/credential/network effect stops the run.
Use at most three host startups and three matched SDK resource/session captures,
five minutes per process, then dispose only those created resources. No real
model call, global cutover, existing-session resumption or production claim.

Preserve results in this change before cleanup. The proposed cleanup is confined
to the exact new root after verifying resolved paths and removing its internal
junctions safely; any platform refusal is recorded and left for the owner.
Creation, trust, observer loading, resource factories, native commands/session
capture and cleanup require this concrete additional scope to be authorized.
The current correction approval supplies preparation only, so none was run.

Writing reconciliation: README's startup prerequisite was rewritten for source
operators, retaining selector and legacy-filter conditions. The testing guide's
updater rationale now explains committed/integrated-state protection. The task
progress note was rewritten for maintainers to separate valid partial evidence
from remaining requirements; task wording is unchanged. This correction record
and proposed observation were rewritten for the owner around results, exact
effects and stopping conditions. Raw test output and historical records remain
unchanged. No protected-plan meaning was altered.

Checkpoint selection: owner-approved correction after the human review; source
mutation owner is Execute. Preserve review-record predecessor `21b9c6af`
(`review: record isolated bundled Pi delivery findings`) and its reviewed
delivery `6579b136`; both are relied upon. Create one local successor with
`execute: correct ignored entry preparation and Pi diagnostics`. Its exact paths
are the two production modules, two test files, README, testing guide, tasks,
this execution record and the correction JSON packet. No incoming Review-owned
record or unrelated dirt is included. Strict OpenSpec validation and whitespace
checks pass; current files match the 49-pass run hashes. Apply reports 22/26,
with tasks 1.6 and 5.1–5.3 pending. The bare PowerShell OpenSpec shim was blocked
by execution policy; the qualified `openspec.cmd` passed without policy changes.
The source settings hash remains
`2e2b8cef7b7e5ddcb492c1e343a1e137c6d438ac6a1559fd9099508365d3dadc`.
Return this bounded correction automatically to Review Preflight; incomplete
delivery cannot enter acceptance. No amendment, publication or completion.

## Approved Windows paired host observation

The owner approved the concrete additional scope above. The resulting
[complete packet](windows-paired-host-observation.json) preserves every result,
the frozen claims and inputs, apparatus, preparation commands, errors, actual
launch environment, host events and unfiltered SDK inventories. The observation
used exactly three Pi startups and three SDK resource captures under
`C:\Dev\osgk-win-host-proof-21b9c6af`. No source or real host configuration changed.

The installed Windows Paseo package is **0.11.1**, not the earlier Linux 0.8.0.
Its installed `PiCliRuntime` and `buildPiLaunch` were imported through the shipped
Electron Node runner environment, without modifying or copying the provider.
The supported spawn callback recorded and forwarded the builder's exact launch
to a real Pi **0.84.4** child. This is direct runtime-level host evidence, not
a desktop-created Paseo session, provider model run or governing replacement.
The earlier 0.8.0 evidence remains separate; this run establishes only its
observed Windows version combination. No broader version guarantee is inferred.

Consumer A was installed from local candidate v99.0.1 (`a26f7af8`) and upgraded
through the ordinary candidate updater to v99.0.2 (`8d74cf5a`). Consumer B was
installed at v99.0.1. These are fixture identities, not published releases.
Both have independent installed manifests and bundled copies; their extension
implementation bytes are unchanged. The unrelated repository has no Kit.
No separate OSGK package was installed or selected. Candidate build/install/
upgrade commands and digests are retained in the packet.

| Fixture | SDK OSGK instances | Other SDK instances | Loader errors | Host sourceInfo |
| --- | ---: | ---: | ---: | --- |
| Consumer A | 1 | 2 | 0 | Own bundled entry |
| Consumer B | 1 | 2 | 0 | Own bundled entry |
| Unrelated | 0 | 2 | 0 | No OSGK tool |

The two other instances are the explicit diagnostic observer and the hidden
CLI `llama.cpp` built-in. The matched SDK loader includes that same built-in
factory; neither was filtered from the recorded array. All instance paths,
sourceInfo, tools and handlers are retained before assertions. Instance
cardinality is directly observed only in the SDK process. Actual host tool
sourceInfo and known matching inputs support the paired inference; no direct
Paseo instance census is claimed.

Each pair used identical cwd, Pi package, agent directory, settings, trust,
source bytes and explicit observer path. Before/after snapshots matched.
Both settings layers had empty package and extension selectors. Only the three
fixture projects were trusted. Normal discovery remained enabled. Pi received
an isolated home/profile, temporary/configuration directories, offline mode and
no credential/provider injection. The installed host removed Electron launch
variables and supplied Windows account/system metadata; the effective environment
is preserved and was passed unchanged to the corresponding SDK process.
Pi 0.84.4's inspected ModelRuntime disables model network when PI_OFFLINE exists.
No model/provider call, package acquisition, existing session or global cutover
was exercised. Offline model refresh omissions are explicit, not loading proof.

Two apparatus issues were preserved rather than erased. A pre-launch path check
compared backslashes with forward slashes and stopped before spawning Pi; it was
corrected using resolved path equality. Consumer A then captured the registered
observer output successfully, but an assertion expected `agentInvoked`, a field
Pi 0.84.4's RPC response does not return. Its original stopped record remains.
Inspection of the installed RPC and AgentSession code confirmed the registered
command returns before model handling. The captured run had no agent-start
event, zero messages, no streaming and exit code 0. That capture was reused,
not restarted. The subsequent two captures checked those actual observables.
All three host children closed and exited with code 0; all SDK processes exited.

Parent-relative proof reset: after the response-field mismatch, the parent
question was whether each final consumer loaded its own source. That source
observation already existed, so repeating startup or expanding the apparatus
would add no useful evidence. Reuse plus the supported RPC source and matched
SDK capture resolved the question within the original three-start limit.
No new reusable observation framework or production code was introduced.

Tasks 5.1 and 5.2 are complete within the documented installed-candidate,
runtime-level and no-model conditions. Earlier native confirmation/session
binding evidence is reused because its extension/protocol/guard bytes did not
change; this run does not promote synthetic provider evidence to real inference.
Task 5.3 remains incomplete at its exact host-equivalence boundary: the earlier
cutover selected additional unrelated resources and different settings. This
fresh empty-selector pairing cannot retroactively establish the same tuple for
that earlier run. Its successful SDK cutover remains valid partial evidence.
Task 1.6 remains excluded. Progress is 24/26, not acceptance readiness. Existing
Windows skips and unobserved old-session resumption remain unchanged.

Writing reconciliation: this result section and the task progress note were
rewritten for the owner and maintainer around observed results and remaining
decisions. The host-version distinction, original errors, resource identities,
cross-process inference and exact incomplete tasks were retained. The raw packet
was preserved without rewriting. No accepted plan or proof obligation changed.

Cleanup was attempted only after the complete packet was preserved outside the
disposable root. Automatic approval review rejected the native PowerShell command
as “blocked by policy” before execution. The new root and its two internal
dependency junctions remain; no alternate-shell or deletion retry was attempted.
The previously owner-managed roots were not touched. This is a cleanup limitation,
not a failed extension observation. A subsequent combined record-writing/check
command was also rejected before execution; the record was instead edited with
the normal file-edit tool, and validation was run separately. No deletion occurred.

Checkpoint selection: owner-approved observation continuing Execute. Preserve
relied-upon predecessor `8d74cf5a9649388a82d6b2658a21206990566eb9`; it is also the
current fixture candidate's immutable source. One local successor will contain
only tasks.md, execution-evidence.md and windows-paired-host-observation.json,
with message `execute: preserve Windows paired host observations`. Validate
strict OpenSpec structure, progress, complete packet and whitespace before commit.
All frozen source hashes still match, including excluded settings; no product
code changed. Return this bounded packet automatically to originating Review
Preflight. Remaining settings authority and exact cutover proof prevent acceptance.

## Approved post-cutover host pairing

The owner approved the remaining cutover pairing after `19ac6f78` and then
directed continuation. The [complete packet](windows-cutover-paired-observation.json)
preserves the frozen claim, predictions, limits, original settings/resource
identities, setup commands, all four actual host launches and complete unfiltered
SDK inventories and errors. This finishes task 5.3's missing paired proof within
its bounded fixture claim. Progress is now **25/26**; task 1.6 remains excluded.

The observation reproduced the preserved post-cutover state in four new
`projects/cutover-*` fixtures under the existing approved
`C:\Dev\osgk-win-host-proof-21b9c6af` root. It used a new `agent-cutover` directory
and copied the retained unrelated global direct extension and local package.
Original project settings were copied exactly; the agent package path was
relocated to the copied package under the same root. Entry, implementation,
protocol, guard and consumer install-state hashes matched the original cutover
fixtures. The source exception retained canonical origin and lacked fabricated
consumer state. Only the four new projects received scratch trust.

| Reproduced post-cutover fixture | SDK OSGK instances | Other instances | Loader errors |
| --- | ---: | ---: | ---: |
| Dependent A | 1, own bundled entry | 4 | 0 |
| Dependent B | 1, own bundled entry | 4 | 0 |
| Source exception | 1, own source entry | 4 | 0 |
| Unrelated repository | 0 | 4 | 0 |

The other four instances are the two retained unrelated resources, diagnostic
observer and hidden CLI built-in. All paths and metadata were preserved before
classification; the expected complete set was compared with the full array,
including hidden and command-only instances. No legacy entry appeared. Actual
host OSGK sourceInfo matched each intended entry; both unrelated commands remained
registered in all four host processes. Input/source snapshots matched before and
after each pair, and the SDK used the actual host's effective environment.

Four host startups and four SDK resource captures completed with no failures.
All host sessions closed and their children exited with code 0. There were no
agent-start events or prompt messages, real model calls, credentials, package
downloads or global host changes. The installed Paseo runtime remains 0.11.1 and
Pi remains 0.84.4. The existing qualified runner was adapted only for fixture
paths and the new agent directory. No production code or permanent diagnostic
surface was added.

This is a fresh, relocated reproduction of the final cutover configuration.
It does not claim that the original SDK process was a Paseo process. The original
supported package removal, filter/direct-resource retirement, quiescence,
unrelated-settings preservation and synthetic native session/source checks remain
in windows-cutover-observation.json and are reused without repeating migration.
The new pairs provide actual runtime-level host provenance under matched final
inputs. Cardinality is directly observed in SDK processes and inferred for the
matched host selection; exact same-process enumeration, desktop provider/model
behavior and resumption of pre-cutover sessions remain unobserved. Existing
Windows skips are unchanged. No broader version or production claim is made.

The source settings hash remains
`2e2b8cef7b7e5ddcb492c1e343a1e137c6d438ac6a1559fd9099508365d3dadc`.
The existing disposable root remains owner-managed after its prior automatic
cleanup rejection. Three additional dependency junctions are wholly internal to
that root. No cleanup workaround or retry was attempted.

The only remaining implementation decision is the explicit source-settings
exclusion. The bounded proposed edit is to remove
`../.openspec-kit/pi/package/extensions/index.ts` from the source
`.pi/settings.json` extensions array, yielding `extensions: []` for ordinary
discovery. Preserve the legacy `autoload:false` package declaration and all other
settings; its existing documented retirement condition still applies if its
matching global base is removed. This edit does not authorize Pi startup, trust,
global package administration or changes to existing sessions. The excluded file
has not been edited; a general continuation does not revoke its explicit exclusion.

A bounded read of the designated global settings found an OSGK package selector
at v1.12.0; the source declaration is v1.12.1. Inspected Pi 0.84.4 package-manager
identity ignores Git ref and matches host/repository, so the declaration still
has a matching global identity. Read-only compatibility inventory classified it
as a global-base-dependent filter and reported the direct source selector.
Clone ref/effective resource filters, launch inheritance and live source startup
remain unqualified. The proposed source edit therefore preserves the filter and
its retirement condition; it neither removes the global package nor certifies
the real source host. No private credential file or other project was scanned.

Writing reconciliation: this observation result, the progress note and the owner
handoff were rewritten around the completed proof and one remaining decision.
Fixture relocation, exact retained resources/settings, process counts, original
evidence reuse, SDK/host distinction, Windows skips and source-settings authority
were retained. Raw captures were not rewritten. No plan meaning was changed.

Checkpoint selection: Execute owns this approved evidence/progress batch. Preserve
relied-upon predecessor `19ac6f7854e86b9761590d66051494c7a1bb1292` and the immutable
original migration/source checkpoints. After strict OpenSpec validation and
whitespace/packet checks, create one local successor with only tasks.md, this
record and windows-cutover-paired-observation.json, using
`execute: preserve matched Windows cutover host evidence`. Return automatically
to originating Review Preflight; the remaining excluded task prevents full
delivery review or acceptance. No amendment, publication or completion.

## Explicitly approved source settings reconciliation

The owner approved removing the duplicate direct extension selector from
`.pi/settings.json`, yielding `extensions: []` while preserving every other
setting. This exact approval supersedes the earlier exclusion for that edit only.
The legacy package suppression, provider/model/tools, compaction/retry and other
settings remain byte-unchanged. No global configuration, trust, package or live
session was modified, and Pi was not launched in the source checkout.

Task 1.6 is complete. An independent parsed comparison against the predecessor
verified that the only changed value is the extensions array. The read-only
source guard identifies this exact checkout as source-development, without
consumer state or fabricated release identity. Compatibility inventory reports
the remaining project declaration as a global-base-dependent filter, no direct
project selector and no malformed inventory. Actual launch inheritance and live
loading remain unobserved for the real source host. The guide's existing filter
retirement condition remains mandatory before startup after removal of its
matching global base.

README now describes the tracked empty selector array and normal discovery,
with package/host-input qualification before startup. The existing source
exception and paired cutover observations already exercised the same empty
selector shape, and extension/protocol/guard bytes are unchanged. Those bounded
results are reused; this settings edit does not qualify an existing live host.
No additional extension test, resource load or model call was needed.

Writing reconciliation: README's source setup passage was rewritten for source
operators to describe the resulting configuration at the point of startup.
The progress note and this result were rewritten for maintainers and the owner
to distinguish completed implementation from Review and Human Acceptance.
Identifiers, legacy-filter conditions, live-host limits and exact authority
were retained. Historical exclusion/failure/partial-progress records remain
unchanged and are superseded only by the explicit later result.

Checkpoint selection: Execute owns the exact approved settings correction and
its directly affected documentation/progress record. Preserve relied-upon
predecessor `b4e449fa523b03a17ab81ea4d59e00af428a9dc3`; create one local successor
with `.pi/settings.json`, README.md, tasks.md and this execution record, using
`execute: reconcile source extension selection`. Verify strict OpenSpec, parsed
settings preservation, source classification, full Apply progress and whitespace.
The frozen result then returns automatically to originating Change Review
Preflight as the bounded correction to PSP-CR-S1-03 and final task 1.6. Paired
host evidence also supplies the outstanding PSP-CR-S1-04 receipt. All initial
plan/delivery/review checkpoints and original errors/skips remain preserved.
No new isolated reviewer, publication, Human Acceptance or completion is implied.

## Authorized editorial correction after owner guide feedback

Human Review Stage 2 qualified PSP-CR-H-01 as an implementation-only editorial
correction under the owner's direct requests. Execute receives exactly that
Review's findings/evidence assessment for the same-context batch; it does not
edit the protected H-02 through -04 proposals. The guide now describes the bundled
extension positively, uses a plain OpenAI sign-in prerequisite, offers optional
project-local Pi Web Access and gives a concise Git repository/remote/initial
commit instruction. The authentication contract remains because reviewer model
access and optional web research are separate capabilities.

The Node prerequisite now distinguishes updater Node 20 from Pi 0.84.4's Node
22.19.0 floor, supported by installed package metadata and upstream changelog.
Paseo's paragraph/Step 7 now distinguishes observed Linux 0.8.0 and Windows
runtime 0.11.1 from host-route qualification. The exact Pi 0.84.4 runtime contract,
current conditional integration route, trust and full canonical legacy procedure
are preserved pending the protected-plan correction. No package was installed,
credential used, extension loaded or host started.

Writing reconciliation: the guide's introduction, prerequisites, optional research,
new-project instructions and bundled-extension introduction were rewritten for
project owners. The rewrite states actions and requirements directly, consolidates
the research recommendation at prerequisite selection, and retains trust/effects,
initial-commit/remote, restricted-review and actual-loading conditions. The
remaining structural defects are explicitly H-03/H-04 planning proposals rather
than silently removed procedures. Updated prose agrees with the implementation;
the proposed minimum version is not represented as current support.

Validation is direct inspection of the complete changed setup routes and links,
primary-source command/version checks, strict OpenSpec validation and whitespace
checking. No implementation or executable test changed, so prior focused and
host evidence is reused within its exact conditions. Documentation presence is
not tested as a proxy for usability or procedure. Human Acceptance is held for
the requested policy/Documentation Plan decision.

Checkpoint selection: preserve substantively reviewed predecessor `3c66aeb1`.
Execute owns this bounded guide correction and execution record; the incoming
Review-owned findings/evidence content was qualified before mutation and included
without changing its dispositions. The exact combined paths are
install-or-upgrade.md, execution-evidence.md, findings.md and evidence.md. After
validation, use one successor `execute: clarify installation prerequisites`,
then return automatically to originating Review Preflight. No plan/runtime or
host effect is included. Protected proposals require the qualified planning
confirmation recorded in findings.md before Change Update.

## Approved minimum-runtime implementation

The owner approved the concrete source/documentation/deterministic-test scope after stable Plan Review at 550c391892570c36fa385993a75c0d8dc049033e. Admission used fresh Governance, OpenSpec 1.8.0 healthy preflight, Apply ready with 27 tasks and actual-session Paseo placement at that full checkpoint. The change worktree was initially clean; canonical C:/Dev/openspec-governance-kit remains clean on main. No amendment, new governed workspace, replacement agent, host launch, global change or publication.

Implementation uses one shared stable numeric comparison in .openspec-kit/lib/pi-version.mjs with minimum 0.84.4. Extension reviewer admission, native Bash envelope admission, action-context reading and read-only diagnostics use it. Protocol schema/revision advance together to v4 with minimumPiVersion, while native envelopes and diagnostics preserve actual piVersion. Mixed revisions, old exact fields, invalid/older/prerelease versions, source/profile/provider/session/history/containment failures remain refused. Diagnostics schema advances to v3 because its exact-version field changes to a minimum. Source/consumer qualification and release required assets bind the new helper; release binding rejects an inconsistent helper floor or missing managed helper. No new dependency, adapter, registry or version matrix.

Plan-relative comparison: retaining four duplicated equalities would contradict the approved upgrade policy; four separately implemented comparisons would risk drift. One small helper and existing guards are sufficient. The extra helper ownership checks protect the new distributed dependency through existing manifests/source Git evidence, without new state. Existing global package/settings/trust/session controls and source .pi/settings.json are unchanged. Its legacy filter remains conditional on the documented matching global base and must be retired before startup after removal; the isolated fixture replaces source settings rather than activating that combination.

Documentation now starts the human guide with the integrated prerequisites/install/startup path, minimum stable Pi, ordinary OpenAI sign-in and optional project-local Pi Web Access. Per-project trust remains Pi's normal prompt. The dedicated distributed pi-integration-agent.md owns designated diagnostics, startup qualification and all six legacy transition/recovery phases. It preserves conditional filters, independent direct resources, dependents, grouped authority, quiescence, unrelated settings, source exceptions, errors/inventories, direct SDK versus paired host evidence, partial outcomes and recovery. Canonical consumers and indexes point to the proper owner. No accepted specifications or upstream generated skills changed.

Writing reconciliation: actual install-or-upgrade.md prerequisite/Pi/startup/problem passages were rewritten for project owners; the new agent runbook was reorganized around inspect -> approved startup -> one-time transition, consolidating duplicated diagnostics/startup explanations. The extension README was rewritten to explain bundled installation positively. Kit README and source/runtime/release/setup/test documentation and docs/README.md received precise owner/navigation updates; existing technical safeguards and immutable historical observations were retained where needed. The isolated-agent-profiles link was repaired for the moved owner. The complete transition phase contents were compared with the previous canonical guide and approved local transition draft. Commands, trust/effect boundaries, dependency ordering and failure/recovery meaning are retained. Local link/anchor inspection passed (63 links before the additional index row; its exact target exists), and whitespace checks passed.

Deterministic fixture: C:/Dev/osgk-win-host-proof-21b9c6af/minimum-tests-550c3918/source is a disposable detached local clone with candidate files, canonical origin metadata and a tracked helper. Internal node_modules junctions point only to the previously copied 0.84.4 dependencies under the same disposable host root. All temporary projects/sessions/configuration and logs stay below minimum-tests-550c3918; empty scratch agent/project packages and extensions replace source settings. Child environment is rebuilt from necessary Windows executable variables, with isolated HOME/USERPROFILE/TMP/TEMP/TMPDIR, PI_CODING_AGENT_DIR, PI_OFFLINE=1, PI_SKIP_VERSION_CHECK=1, no inherited credentials or Pi/Paseo/provider injection and no global Git config. Existing Git Bash bin is added to the child PATH only. No setx, downloads or real model calls.

First run preserved a failing result: the clone's local-path origin was correctly refused and one static v3 assertion was stale. Fixture origin was corrected to the canonical remote without fetching; the assertion now expects v4. Its ten platform tests passed. The subsequent Pi/distribution/updater/release run passed 65/65 with no skip; selected release follow-up passed 3/3 after adding missing-helper and inconsistent-helper-floor negative cases. First native SDK run retained 23 passed / 32 failed / 4 skipped, caused by unavailable Bash in the sanitized child PATH. Read-only inspection located the installed Git Bash; adding its existing bin path resolved the setup failure without product changes. Complete initial/follow-up stdout and errors remain in results-*.log under the fixture root. No source-checkout Pi was launched.

Task 6.1 remains pending: deterministic eligibility tests and baseline SDK fixtures do not establish normal-discovery loading on the revised baseline/newer host. Locally available package metadata reports Pi 0.84.4 and 0.85.1, both Node >=22.19.0, available CLI/SDK/Jiti/typebox files and declared required public exports. This is readiness inspection, not import/API/loading proof. Current Node is 24.20.0. Existing Paseo 0.11.1 Windows evidence remains historical; new actual runtime observation must record its current identity and limits. Human Acceptance and Change Review remain pending; no completion route entered.

### Proposed task 6.1 Windows observation scope

Absent absolute root: C:/Dev/osgk-pi-minimum-550c3918 (absence inspected before proposal). Approve one creation and observation batch under that root: dependencies/pi-0.84.4 and dependencies/pi-0.85.1 copy the already installed corresponding Pi packages/dependencies; projects/pi-0.84.4 and projects/pi-0.85.1 contain detached disposable candidate checkouts; agents, home, tmp, observer, sessions and results contain all isolated configuration, temporary files, no-model sessions and captures. Any fixture junction target stays within this root. Preserve source and all existing host configuration. No second occupied governed branch checkout, foreign worktree or replacement destination agent.

Approve exact per-project trust for those two disposable project roots in their new scratch agent settings only; packages:[] and extensions:[] in both scratch settings levels, with normal native local discovery enabled. Rebuild child environments as above, clear inherited credentials/provider/Pi/Paseo inputs, PI_OFFLINE=1 and model refresh disabled. No --no-extensions, no explicit OSGK/legacy -e path. If a non-OSGK temporary source-info observer is needed by the existing paired method, disclose/use only root/observer/source-info.ts in matched CLI/SDK inputs and identify its separate instance.

At most one actual installed Paseo PiCliRuntime no-model startup and one matched public native SDK resource/session observation per version (four processes/observations), with a 90-second ceiling per process and an overall 10-minute ceiling. Capture complete unfiltered SDK extension inventory/errors before assertions, actual Paseo launch/sourceInfo, versions/cwd/settings/trust/package/explicit-path equivalence, native source/session/context binding and cleanup/error outcomes. Synthetic diagnostic/session/tool activity may run only inside the fixtures; no provider/model request or real credential. Built-ins/observer differences are recorded, not suppressed. SDK cardinality is direct only for its own process; paired host conclusions remain inference. Missing interfaces, resource errors, unexpected acquisition, unequal inputs or timeout terminate the relevant observation without an adapter, weakening, downgrade or blind retry.

Cleanup authority covers stopping these test children and deleting only this verified disposable root after capture, with retained residue reported if safe cleanup is blocked. No deletion of prior owner-managed roots or alternative-shell workaround. Preserve complete evidence in this change before assertions and cleanup. Downloads, credentials, real model calls, global upgrades/settings/trust/session administration, legacy cutover, publication and completion remain excluded. The candidate is the immutable execution successor containing this proposal, to be identified by its full hash in the handoff.

Final native SDK regression result: 59 tests, 55 passed, zero failed, four Windows skips; 288249 ms. Skips are two oversized Windows command-line cases, POSIX child-absence/cancellation and unavailable file-symlink privilege. No skipped case is called passed. Final deterministic delivery checks total ten platform passes and 65 combined Pi/distribution/updater/release passes plus 55 native passes, with the additional three selected release checks passing. The Bash correction affected only disposable test child executable discovery.

Execution stop: all reopened source/documentation/deterministic verification tasks are delivered; task 6.1 awaits the separately excluded concrete host-observation authority above. Create one execute successor preserving reviewed 550c3918 and every published checkpoint. Do not enter completion or represent unfinished delivery as Change Review/acceptance ready. Existing minimum-tests root and prior owner-managed host roots remain retained; no whole-root cleanup was attempted.

Final staged-scope inspection exposed a trailing blank line in the new runbook that the earlier tracked-only diff check had not included. Removed it before terminal handoff; staged whitespace validation then passed. The initial local execution commit had no publication, review, transfer or other reliance, so the same authorized run may consolidate this formatting correction safely. All previously relied-on checkpoints remain untouched.

## Latest stable Pi observation: 0.84.4 and 1.1.0

Owner source: ?Can u install the latest pi and test that one instead. I authorize the test but is more useful to go to the latest.? This approves the concrete task 6.1 disposable observation and adds acquisition of latest Pi/dependencies, replacing proposed local 0.85.1. It does not authorize a global upgrade, real credentials/model calls, legacy cutover, publication or completion. Existing exact ef9769a2 candidate and source/global settings remain unchanged. Fresh Governance and OpenSpec 1.8.0 diagnostics passed; actual-session Paseo placement matched the clean full candidate checkpoint.

Primary version source was the official npm registry latest endpoint, https://registry.npmjs.org/@earendil-works/pi-coding-agent/latest, inspected October 11, 2026: 1.1.0. Release changelog https://raw.githubusercontent.com/earendil-works/pi/v1.1.0/packages/coding-agent/CHANGELOG.md dates that release October 7 and identifies intervening API changes. Registry/installed package metadata require Node >=22.19.0; actual Node 24.20.0 meets it. Source inspection informed the need for real loading/native checks but was not used as local proof.

Installed exactly @earendil-works/pi-coding-agent@1.1.0 through npm into the approved root's dependencies/pi-latest, with --ignore-scripts --no-audit --no-fund --save-exact and the public registry. Isolated npm user/global config, home, cache, prefix and temp paths kept downloads and configuration below the disposable root. Installation exited 0 with 121 packages; its Windows shim diagnostic ?The syntax of the command is incorrect? and npm deprecation/update notices are preserved, not hidden. No npm self-update ran. Installed version and package-lock integrity exactly match registry SHA-512. Baseline 0.84.4 dependencies were copied from the existing approved fixture root. Global Pi remains unchanged.

Two detached candidate clones at ef9769a2 used projects/pi-0.84.4 and projects/pi-latest, exact per-project scratch trust in separate agents, packages:[] and extensions:[] at both settings levels, isolated HOME/USERPROFILE/APPDATA/LOCALAPPDATA/XDG/TMP/TEMP/compile-cache paths and credential-free child inputs. PI_OFFLINE=1 prevents model refresh and PI_SKIP_VERSION_CHECK=1 suppresses update checks. Source settings were replaced only in the fixtures; native discovery was enabled. The only explicit extension path was the separately disclosed non-OSGK observer, identically supplied to paired processes. No --no-extensions or explicit OSGK/legacy injection manufactured the result.

Exactly four bounded observation processes ran: one installed Paseo PiCliRuntime RPC startup and one matched native SDK loader/session/Bash observation per version. Paseo executable metadata is 0.11.1 (product 0.11.1.0); the actual installed ASAR provider builder and its launch output were used unchanged. The builder restored only benign Windows identity environment keys; no credential/provider injection appeared. SDK processes received the actual corresponding host environment. All four exited 0; both host sessions closed, with zero agent_start/model messages and no streaming. Setup and observations took 471258 ms, below the disclosed 10-minute ceiling; every observation stayed below 90 seconds.

Complete unfiltered SDK extension and error arrays were saved before assertions and copied with actual launch/provenance/native output into windows-minimum-pi-observation.json. Pi 0.84.4 had three SDK instances: observer, one intended project OSGK entry and hidden llama.cpp. Pi 1.1.0 had six: observer, one intended project OSGK entry and hidden llama.cpp/codemode/tool-search/MCP built-ins. Both arrays had zero loader errors. Actual Paseo osgk_isolated_review sourceInfo points to each project's auto-discovered entry. Matched settings, trust, cwd, actual version, agent directory, source hashes and explicit paths remained unchanged through capture. No competing OSGK instance or unexplained input was identified.

The public SDK session used the normally discovered extension's Bash tool to read native context through the existing helper. Both contexts were verified, reported their actual version (0.84.4 / 1.1.0), and matched their actual SessionManager ID. These ephemeral sessions force fresh context; they do not prove persistent resume/reopen. No provider/model call occurred; host model state was unconfigured/unknown. OSGK's latest-version read-only child guards were separately inspected against installed DefaultResourceLoader/createAgentSession: no inherited factories/extra extension paths enter the child, its supplied loader is retained and read/grep/find/ls selection remains fixed. This inspection is not a real provider-backed child review or main-agent model-compliance proof.

Outcome: supported within these observed Windows loading and native-context conditions for minimum 0.84.4 and current latest stable 1.1.0. SDK cardinality is direct evidence only for its SDK process; actual Paseo tool provenance is direct, and paired cross-process cardinality remains matched-input inference. No universal future-version or real provider/model/instruction-delivery claim. Earlier four Windows deterministic skips and SDK/Paseo limitations remain explicit. Full arrays/errors and package-lock integrity are preserved. Unnecessary LOGONSERVER/USERDOMAIN/USERNAME values alone were redacted in durable environment evidence; their key presence and all SDK instances/errors remain unchanged.

Cleanup: all test processes exited. One explicitly guarded native PowerShell deletion request for only C:/Dev/osgk-pi-minimum-550c3918 was rejected before execution by automatic approval policy (?blocked by policy?). The root remains retained; no cmd/Node/other-shell workaround or prior-root deletion occurred. This is cleanup residue, not an extension compatibility failure. No cleanup success is claimed.

Task 6.1 is complete for its bounded observation and cleanup-outcome obligations; the ledger is 27/27. The owner requested the test under the original restriction against entering completion/review, so this return reports the execution result without new Review, Human Acceptance, archive or completion effects. A future owning Review consumes ef9769a2 source, this exact observation artifact and the execution successor; prior checkpoints remain untouched.

Writing reconciliation: this result was rewritten for the owner and fresh executor to lead with latest-version qualification, then exact acquisition/isolation, direct versus inferred evidence, native/session limits and blocked cleanup. Versions, integrity, instances, errors, approval boundaries and honest stopping remain precise. The historical proposed 0.85.1 scope is retained as history and explicitly superseded only by this owner-approved latest selection.

## External review correction: package containment and fallback schema

Execute received qualified CR-S1-01/02 realization and exact incoming findings/evidence content from Stage 2 at published 43044504. Prior owner iterative same-plan source/test authority covers this bounded correction; the external packet itself grants none. Initially only those two qualified Review records were dirty. Preserve the published checkpoint and source/host observations. No plan, requirement, roadmap, release or protocol revision changes.

CR-S1-01: child setup now creates a fresh native SettingsManager.inMemory with packages/extensions/skills/prompts/themes empty and passes the same object to both DefaultResourceLoader and createAgentSession. The default dependency boundary imports the supported factory. Auth stays with the existing ModelRuntime, exact provider/model/reasoning/profile/packet/cwd remain fixed, read/grep/find/ls and no-resource flags remain, and output/runtime, timeout/cancellation/disposal safeguards are unchanged. User/project settings and independent packages are untouched. One short agent-runbook passage explains containment and retained authentication; the human guide is unchanged.

CR-S1-02: optional updater catch now reports compatibility schema v3 and its existing test asserts current schema/indeterminate/unobserved loading while preserving the successful operation and checkpoint. This changes no updater acquisition, prepared-worktree, collision or integration behavior.

The existing Pi harness uses real native SettingsManager.inMemory and a resolver-order dependency-injection fixture with missing npm and Git parent selectors. It records possible acquisition before load-disable flags, verifies empty global/project selections, zero attempted acquisition, SAME loader/session settings object, unchanged parent snapshot and fixed tools. It does not actually install missing packages or run a model. Before source corrections, two focused tests failed: unexpected-missing-package-acquisition and fallback /v2 versus expected /v3. Complete red output is retained below the existing minimum-tests root.

After source fixes, the existing Pi/updater groups passed 51/51, zero skips, on copied Pi 0.84.4 dependencies. A focused follow-up of the package regression passed 1/1 after the mechanical dependency lookup improvement. On already installed isolated Pi 1.1.0, the full Pi group passed 26/26, zero skips. SettingsManager is native to each selected SDK; other model/session/resource behavior is simulated by the existing harness. To support the normal flattened npm install, Jiti lookup now uses createRequire resolution from the selected Pi package rather than assuming nested node_modules. The baseline nested layout also passes. No new generic harness or production compatibility adapter.

Baseline fixture remains C:/Dev/osgk-win-host-proof-21b9c6af/minimum-tests-550c3918; latest fixture is C:/Dev/osgk-pi-minimum-550c3918/correction-regression. Latest fixture is a detached disposable clone with canonical origin, candidate correction files and internal dependency junctions targeting the already installed latest dependencies inside that same approved root. Scratch empty project/agent selectors, isolated home/temp paths and rebuilt credential-free/offline child environment match the prior deterministic isolation. Test temp roots and logs remain under these roots. No global configuration, new download, host launch, real model, credentials, trust, root-cleanup attempt or retry of the blocked deletion. Existing root-level residue remains.

Evidence selection: test the changed child settings boundary and optional failure schema; reuse prior registration/provider/tool/cancellation/disposal assertions in the affected groups. No repeated release, full native/history suite or new Paseo loading observation is needed because these defects do not alter those mechanisms. Historical host proof stays tied to ef9769a2, never relabeled as startup proof for corrected bytes. Both native SDK imports and settings factories were exercised by the corrected regression; no paid/provider-backed child execution is inferred. Four prior Windows native-suite skips remain unchanged.

Writing reconciliation: agent-runbook containment text was rewritten for governing agents at the existing startup/interface qualification point: child package selection is separate, parent selections remain, and model auth remains required. Testing rationale now names simulated acquisition ordering, real in-memory settings and standard dependency lookup rather than introducing another inventory. Execution result explains red-to-green evidence and process limits. Exact technical identifiers and all trust/effect/manual boundaries remain.

Checkpoint packet: unchanged stable plan and exact published base 43044504; changed extension/updater code, existing Pi/updater tests, agent runbook/testing explanation and exact qualified findings/evidence/execution records. Both findings corrected, required affected checks pass. Tasks retain 27/27 implementation progress; stability and Human Acceptance remain Review-owned. One execute successor returns immediately to Change Review Preflight, not another external dispatch or publication.


## Continuity and returned Windows reconciliation — October 11, 2026

The owner requested resumption at a26f7af8 against accepted main baseline
339ddb72c323893610df33245b6554489cfd5511, preserving history and settings.
Inspection found an existing merge of exactly that baseline, with one import
conflict. The settings edit was owner-owned and excluded under the original
execution record. Merge 23e7bf5f preserves both inputs. Initial import resolution
omitted continuity's temporary-file imports; native regression exposed this
with 25 passes and 58 failures. Successor c09f0d76 restored those imports;
the corrected regression passed 83/83. No failed result is represented as passed.

The owner's follow-up said Windows work was complete. Existing remote-tracking
checkpoint eebd836899739b0641f11a12693754117c5bd514 supplied the actual return:
reviewed minimum-version/documentation correction, Windows host/cutover evidence,
27 completed tasks, contained child settings correction, and explicit historical
Human Acceptance. No fetch, push or publication occurred here. Merge f698ec39
preserves that entire lineage and the continuity lineage. Import and bounded
Bash conflicts were reconciled by retaining continuity transport plus the reviewed
isSupportedPiVersion guard. No plan was redesigned; Windows' prior Change Update
and Plan Review remain the authority trace for the revised stable plan.

The complete registerActionBash body equals accepted 339ddb72 after only the
reviewed exact-version-to-minimum-guard substitution. interfaces.mjs,
governance-family.mjs and the passive within-turn-reminder.md equal that baseline.
Invocation correlation, private admission, surviving uncertainty, qualified
replacement/suppression and ephemeral reminder timing are retained. No action,
controller, store or configurable framework was introduced.

Settings SHA-256 remains ca4bac1f3f4d90bc4c31a73025466f2c5d11841335afcd118295c68ecb270123.
Git initially refused merging over the dirt. An exact-path stash preserved it;
applying it after merge succeeded without a diff because the independently
approved Windows settings commit already contains the same empty array.
The original edit is therefore preserved byte-for-byte and absorbed by returned
history, not discarded. The named owner-settings stash remains as recovery.
The legacy suppression remains conditional; no source-host startup is qualified.

Final checks at combined f698ec39 plus generated identity refresh:
- Existing packaging/platform/distribution/release/updater/documentation fixtures:
  78/78 passed, no skips.
- Existing native continuity suite: 83/83 passed, no skips, including actual
  SDK context cardinality, transport, uncertainty/reopen and passive-source cases.
- OpenSpec 1.8.0 healthy preflight, actual Paseo session/worktree verification,
  strict validation and Apply: 27/27 complete.
- Generated catalog check and current diff whitespace passed. The initial merge's
  staged whitespace check flagged unchanged archived original patches imported
  from main; those historical bytes were preserved rather than silently edited.
- Continuity dependencies were initially missing here. A temporary node_modules
  link read already installed Pi 0.84.4 dependencies without downloads; it was
  removed after verification. No credentials, provider calls or real host load.

The complete Windows JSON inventories were inspected, including normal local
entry paths, loader errors and matched actual Paseo provenance. Isolation has
historical counts 1/1/1/0; paired cutover records the post-transition inputs and
full SDK arrays. Task 5.3 is complete under its approved representative fixture
conditions. Windows baseline/latest observations cover 0.84.4 and 1.1.0 at their
recorded source, not newly reconciled bytes. Four Windows native tests remain
skipped; actual provider/model behavior, latest persisted resume, direct
same-process Paseo census and unknown production-host migration remain unproved.
SDK census is direct only in its own process; matched host cardinality remains
inference. Prior automatic approval review rejected scratch deletion before
execution; retained Windows roots remain owner-managed, with no retry here.
Continuity's persistent live test is source-scoped evidence, not packaging
cutover or Windows proof. These limitations are unchanged, not waived or passed.

Writing reconciliation: this execution section and the owner handoff were
rewritten for the owner and receiving reviewer. The first draft framed Windows
as missing; the replacement leads with recovered delivery and confines remaining
gaps to actual unproved claims. The README conflict retains continuity's useful
correlation/reminder explanation while preserving the reviewed simple setup and
agent-runbook links; obsolete bridge terminology was removed. Exact checkpoints,
settings ownership, failures, Windows skips, cleanup, process limits and separate
acceptance/completion/rollout boundaries were retained. Generated HTML changes
only four source identities. These are editorial/mechanical effects, not plan
corrections or evidence of model compliance.

Frozen delivery packet: baseline eebd8368 plus accepted continuity 339ddb72;
combined result f698ec39 and this execution successor. New owned paths are this
record, extension README and generated catalog; merged changes retain their
original owners. Standalone target, no roadmap effect. All execution obligations
are complete; automatically enter bounded Change Review for reconciliation,
source/guard interaction, generated parity and evidence applicability. Historical
Windows acceptance remains authentic, but the owner requested explicit packaging
acceptance after the new stable combined review. Completion/archive, main merge,
release, publication and designated-host upgrades remain separate decisions.


## Approved three-host handoff preparation

Stable plan return bdaa8b882b0f7c40cc80b3db638f8c103a1c9f99 admits the owner-approved
support task: three copyable host handoffs under host-handoffs/, plus publication
of their exact successor to the existing branch. No live host observation or
model call occurred. Product baseline remains 35bc1574, with accepted continuity
339ddb72 and Windows return eebd8368 preserved. Tasks are 27/30, three pending.

Handoffs are sequential Linux VPS -> Windows laptop -> Windows remote desktop.
Each names canonical lineage, reviewed plan, frozen product, exact predecessor
receipt, task/report ownership, local grouped effect/model approval and honest
results. The final receiver returns automatically to originating Change Review
only after complete combined proof; partial host success is not completion.
Cross-host access requires exact non-force publication. Publication authorization
is the owner's “Approve” to the proposed handoff checkpoint; it grants no host
operations or rollout. Future receivers qualify evidence-successor publication
in their local approval batch when not already authorized.

Writing reconciliation: all three host handoffs and this execution passage were
rewritten for host agents and owner. The candidate initially repeated broad
“run tests” directions; final wording points to the canonical design's procedure,
then places receive/approval/observe/record/return in execution order. All four
writing targets preserve specific host identity, task, checkpoint and paths,
flexible diagnosis, exact local authority/model selection, source/process limits,
sequential commits and automatic final review. No new framework or product rule.


## Runtime-based reviewer selection correction

Stable plan/review `b704f18df2af901a5b9c58505efd4257c38754fa` qualifies the owner's approved removal of arbitrary reviewer model limits. Execute removes only STAGE_1_MODELS and replaces its membership test with exact nonempty/trimmed string validation; the existing fixed-provider ModelRuntime.getModel lookup still refuses unavailable IDs. Existing reasoning, auth, child settings, resource/tool/cwd/packet containment, protocol/source admission, observed provider/model, output, deadlines/cancellation and disposal remain unchanged. No host provider/catalogue or model substitution is added.

The existing native Pi fixture suite passed 26/26, zero skips; [complete output](evidence/three-host/linux-vps/correction/pi-tests.tap) includes an available gpt-6.1-sol and future runtime ID, unavailable/blank/padded IDs, invalid reasoning, runtime substitution and existing safeguards. The suite uses synthetic sessions/auth/runtime availability; it does not prove a real model call. An exact temporary node_modules link reused installed Pi dependencies without downloads and was removed afterward. Test-created roots cleaned through their existing after hook; the test output temporary file was removed after preservation.

Canonical profile guidance now defers model availability to the active sanctioned harness and retains exact owner choice and qualified reasoning options. Its Pi text retains trust/auth/source and one contained child; directly stale runtime integration wording and existing test rationale are reconciled. Same-context rewrite targets were those two guidance sections, the one runtime consumer, test rationale and this record: runtime availability replaces the old matrix explanation, preserving selection precedence, no substitution and unavailable-runtime stops. Tasks 8.1–8.2 have required bounded proof; 8.3 and the three host observations remain open.

Baseline comparison: the native lookup was already sufficient model admission, so removing the redundant list is smaller than extending the list or adding a catalogue. No other source behavior or architecture changes. Fresh exact OpenSpec preflight, strict validation, explicit scope and whitespace qualify this delivery successor. Automatically enter originating bounded correction Review before candidate freeze and resuming Linux proof; this is not whole-change completion or Human Acceptance.


### Generated catalogue metadata follow-up

Final generation check reported governance-actions.html drift after the reviewer source correction. Execute regenerated the canonical catalogue; the entire generated diff is four sourceIdentity replacements, from eb71bd28 to 52a2ab20. The latter exactly equals the corrected native action/receipt source identity observed during Linux’s real journey. No runtime, protocol, helper, profile or selection byte changes. This is the one newly exposed generated-consumer defect batch within the approved documentation correction, not a new protected-plan change.

Freeze the metadata-reconciled Execute successor as final product. Preserve the original corrected 0d02cd9b live captures with their own source identity; repeat ordinary candidate package/managed integrity and no-model normal loading against the final asset. Reuse real Governance/reviewer proof only after verifying runtime sources and native source identity are identical. Generated identity text is not provider/native proof. Task7.1 and task8.3 stay open until that final package/loading and evidence publication reconciliation exists. Original missing catalogue check is a recorded failure, not an earlier pass.
