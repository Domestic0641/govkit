## Context

See [proposal](proposal.md#why) for the need and [planning context](planning-context.md) for authority, evidence and overlap. Current 1.8.0 preflight resolves PATH, rechecks the executable and reports best-effort package identity. The updater imports its portable runner but discovers bare openspec independently. Governance-qualification suppliers spawn bare Status/Apply themselves. Pi's native createBashTool hook currently only supplies OSGK_PI_ACTION_CONTEXT. These existing call sites need integration, not a new execution framework.

## Goals / Non-Goals

One actual package identity serves selected-package callers and the supported native Pi Bash route. Retained Codex generated bare calls keep their legacy/global 1.8.0 admission; they are not guaranteed to use the shared generation. Preserve upstream artifact, schema, task, generated-skill and lifecycle ownership, Git placement, meaningful preflight boundaries and separate setup approval. A user approves setup once for a needed generation; the system performs reproducible preparation and selects it on ordinary calls. It must not shift per-worktree extraction or per-task environment setup back to that user.

No general package/version manager, arbitrary shell parser, invocation-time download, real candidate activation, old-project upgrade requirement, global retirement, telemetry work or future delegation. Task groups are working increments, not owner acceptance gates.

## Decisions

### 1. Pin and dependency generation

Keep requiredOpenSpecVersion as the only project version authority. Add a versioned shared-runtime contract marker and exact descriptor reference to kit compatibility metadata; it selects a dependency generation, not a second version pin. A descriptor names package/version, Node engine, manifest and lock digests and supported host policy. Descriptors/manifests/locks live under .openspec-kit/config/openspec-runtimes/ and are ordinary managed payload. All version declarations must agree.

Use immutable store directories keyed by exact version plus full qualified manifest/lock digest. Paths are a host detail, not protected fixture naming. A rebuilt lock is a distinct reviewed generation; collisions refuse, never replace an active generation. Hash canonical delivered LF bytes of manifest and lock, with private LF attributes and explicitly described hash inputs. Prefer one qualified lock usable on both hosts; if npm platform conditions require different qualified locks, descriptors name each separately. Do not compare independent historical root aliases/locks as if they were byte-identical. Candidate descriptor/lock bytes are prepared and qualified during approved delivery; current historical hashes are evidence, not a shipping lock prescription.

### 2. Private store and narrow setup

Linux: XDG_DATA_HOME/osgk/rt or ~/.local/share/osgk/rt. Windows: LOCALAPPDATA/osgk/rt. Canonicalize roots, verify ownership/privacy for supported hosts and ensure selected files stay within the qualified generation. POSIX store mode is 0700; Windows uses user-private access without machine-policy changes. Do not rely on a private-looking parent name or promise same-user tamper resistance.

Windows store privacy uses fixed Windows PowerShell/.NET ACL operations with no profiles or execution-policy bypass. Paths travel as data, not interpolated script text. Read-only admission may inspect ownership/access; separately approved preparation may initialize only a newly created owned store. Existing unsafe ACLs refuse without implicit repair. Missing or unusable PowerShell refuses. OpenSpec itself still launches only through Node argv or the retained restricted CMD adapter, never PowerShell. Qualify current-user privacy without claiming protection from SYSTEM, Administrators or same-user processes.

Expose ./osgk runtime prepare and osgk.cmd runtime prepare over one Node setup entry; the operation defaults to the invoking project contract. For a blank target or older kit, the verified incoming bundle provides an executable entry to the same preparer before payload application. It reads verified incoming descriptors/profile, not the installed target pin or operator cwd; approved preparation writes only its external store/cache, never the target or global installation. Missing generation stops with this executable guidance; separately approved preparation is followed by fresh updater admission. Exact entry flags are mechanical. This incoming-contract input is not an ordinary invocation alternate selector. Normal calls never call setup. Use npm ci --ignore-scripts --no-audit --no-fund with qualified metadata and approved cache/network settings.

Use one exclusive generation-scoped writer marker, unique staging directory and publication by same-store rename only after actual package/version, Node, lock and harmless CLI/contract checks succeed. Write one small external receipt binding the immutable descriptor, actual package/CLI and completed preparation. Do not publish a readiness marker before checks. Readers use only complete generations, never staging. On interruption, retain owned staging and report recovery; a live/unknown writer is never automatically stolen. After confirming the writer is gone, separately approved recovery may discard only that exact incomplete staging and retry pinned preparation. Do not delete complete generations; repairing a damaged generation prepares a qualified replacement and refuses ambiguous replacement while in use. Existing known-good other versions remain usable. No daemon, database, global GC, leases or per-task dependency-tree scan.

### 3. One resolver and explicit Node argv

Implement a narrow kit-owned resolver under .openspec-kit/lib/openspec-runtime/ and thin setup/CLI entries under .openspec-kit/bin/. Function/file names may vary without reopening protected meaning. Return canonical project/root, required version, descriptor/manifest/lock identity, actual package/CLI and qualified Node executable. Validate descriptor, receipt, installed package manifest and CLI presence/identity at admission; no full transitive scan on every task. A receipt does not protect against malicious edits by the same operating-system user.

Invoke the known JavaScript CLI with process.execPath or an explicitly qualified Node executable and an argument array; propagate intended cwd, env, streams, exit codes and abort handling. Keep the restricted Windows .cmd serializer unchanged for non-JavaScript callers. An explicit maintenance entry ./osgk runtime exec -- <OpenSpec argv> uses the same resolver; it is not a task engine or OpenSpec parser.

Integrate preflight first and require complete report objects from its consumers. Recheck actual package/generation identity at the existing before/after meaningful boundary, not the stable dispatcher's path. Keep Doctor, root/store resolution, bootstrap versus existing change, schema/template provenance and strict validation semantics intact. Caller identity follows the table below; runtime identity does not replace OpenSpec planning-root/store logic or confer Git placement authority.

| Caller | Package authority | Project execution context |
| --- | --- | --- |
| Native Pi Bash | Qualified project at each invocation PWD | Actual invoking cwd; select again after cd |
| runtime exec / suppliers | Qualified explicit target/root if offered, otherwise intended project cwd | Same qualified project; refuse unsafe or conflicting identity |
| Preflight --root | Qualified explicit inspected project root, otherwise invoking project | Same target for package and Doctor/Status/Instructions; caller placement remains independently qualified |
| Updater | Verified incoming descriptors/profile | Qualified isolated target; installed pin and operator cwd cannot substitute for incoming version |

### 4. Native Bash composition and support

Compose the existing createBashTool spawnHook with a bounded shell initialization that defines the guarded openspec command in the spawned native Bash process. The guard resolves project identity at each invocation's current PWD and calls the explicit Node runner. Establish the guard before executing the user's command, remove inherited openspec function shadowing and fail if guard resources are missing; PATH-only prepend is insufficient. A child Bash route is covered only when it inherits the qualified initialization; an explicit environment-reset shell or custom tool is outside the automatic claim and must use runtime exec. Do not parse arbitrary command strings or defend deliberate same-user function redefinition.

Preserve OSGK_PI_ACTION_CONTEXT, toolCallId, overflow handling, cancellation and typed confirmation transport. Check this seam cheaply through the existing native SDK fixture early, then qualify ordinary fresh Pi/Paseo loading on both hosts. User-supplied shadow definitions, direct CMD/PowerShell functions, pi.exec and arbitrary subprocesses are not silently classified supported. Windows selection in the native Git Bash route still launches the actual JS package with Node argv; CMD cwd lookup is avoided on that selected path.

Keep Codex selectedTools and generated discovery intact; this change does not introduce a Codex command interceptor or fork its skills. The automatic changed-cwd promise is the qualified Pi Bash boundary. Explicit runtime exec supplies package-bound maintenance/direct use elsewhere. Route guarantees are explicit: preflight, updater and direct suppliers bind the selected package; native Pi Bash binds automatically; runtime exec binds explicit maintenance elsewhere. Retained Codex generated bare commands keep legacy/global 1.8.0 behavior, not shared-generation or automatic cross-version binding. Item 3 must revisit Codex before claiming newer-pin operation. Existing client claims outside that boundary retain their current admission guarantee, not an invented continuous binding. A demonstrable loss of an existing qualified client behaviour stops for a conscious support decision, not a silent narrowing.

### 5. Installer and old contract transition

Identify the new contract by a declared revision/marker, not presence of an arbitrary file. Old recognized contracts follow their accepted global route; malformed new metadata refuses and never falls back to old mode. The updater's verified incoming bundle contains runtime descriptors and profile inputs available before target mutation. Select/qualify incoming package from those inputs, while recognition compares installed managed inventory. Never edit a target pin to make preflight pass. If preparation is missing, disclose the separate setup command and stop; do not install as an updater side effect.

For a genuinely blank OpenSpec target, use this first-root sequence:

1. Verify incoming source and qualify the exact prepared package before creating the owned inactive installer worktree.
2. Under separate setup authority, run public `init --tools none` only to establish initial root structure/configuration. It must create no tool workflows or change. Refuse ambiguous, partial, pointer-backed or existing unhealthy roots instead of calling them blank.
3. Require fresh complete incoming-package bootstrap preflight against that actual isolated root before selected-tool initialization, and successful final admission before installed-state success or a preparation commit. Retain exact failure residue; leave the active checkout/global state unchanged.

Existing initialized targets require complete incoming-package admission before public update/generation. This installer prerequisite adds no ordinary preflight mode and never turns failed Doctor health into a pass.

Reconcile runOpenSpecIntegration with incoming selectedTools and the tracked custom skills-only profile, isolated XDG_CONFIG_HOME/CODEX_HOME and public init/update calls. Do not silently use the global core profile. Preserve unchanged-integration fast paths, isolated target preparation and recoverable failures. Prove a complete actual local candidate transaction, not an updater-equivalent command.

For the user-level Pi extension, contract detection must preserve otherwise compatible old-kit operation without importing new helpers into an old checkout. New-kit missing helpers refuse. Retain global 1.8.0 throughout. Before hook edits, record the accepted extension source/integration identity and the faithful old-kit fixture version/contract. Before candidate bundle proof, qualify the existing release-binding rule. The overlap branch was inspected at 235435a6 but is not integrated into this baseline. If accepted source is unchanged, proceed; material replacement pauses only overlapping code/proof for normal plan response. Do not adopt unaccepted activation designs or create a coordination gate.

## Risks / Trade-offs

- Shared availability affects several projects → immutable generation identities, staging, explicit repair and retention of working versions.
- Shell hooks have finite coverage → boundary declared above, guard-negative controls and actual fresh loading; no universal PATH claim.
- Windows ACL qualification requires usable Windows PowerShell → fail closed when absent/unusable; never bypass policy or repair existing permissions during invocation.
- Windows LF and alias handling can hide failure → delivered LF hash inputs, canonical selected package and complete-report admission; fix only the selected promised route, not all aliases/long paths.
- User-level extension changes can affect old kits → faithful old-kit fixture and fresh native proof before any approved activation; hold activation on incompatibility.
- Incoming and installed metadata can disagree → independently owned recognition and selection plus exact incoming transaction evidence.
- Candidate locks are not historical host locks → explicit qualified descriptors and no claim of signed provenance or recovered deleted bytes.

## Migration Plan

1. Deliver/qualify candidate code without changing this governing session's runtime sources or host installation.
2. Prepare runtime generations only within a separately approved envelope; real OSGK pin remains 1.8.0.
3. Qualify actual incoming installer/profile and new extension alongside old-kit/global operation using disposable consumers.
4. After independent review and acceptance, any real setup/extension activation remains an expressly authorized operation, not automatic completion work.

Git rollback restores repository bytes, not host store/extension state. Retain old global and complete shared generations; record a separately authorized environment rollback for any later activation. No automatic shared deletion at completion.

## Documentation Plan

Canonical operator owner: .openspec-kit/docs/openspec-integration.md, runtime setup/use/recovery and bounded command-route sections. Audience: owners and agents who must select/prepare/refuse safely. Use the section draft [runtime journey](runtime-guide-draft.md#canonical-runtime-journey); retain its protected scope, approval boundaries, legacy distinction and refusal meaning. Ordinary command examples/path substitutions and editorial linking are allowed; changing the supported boundary, global fallback, preparation authority or recovery guarantees returns to planning. Proof: follow the real candidate route and check failed/missing-state instructions and links (task 2.3 and 7.1).

Installer consumers: .openspec-kit/docs/install-or-upgrade.md and docs/toolkit-setup.md retain local prerequisites/incoming-contract consequences and link to the canonical runtime journey, not a second operator manual. Draft [installer entry](runtime-guide-draft.md#installer-entry). Verify local candidate installation and documented entry links (task 6.3).

Orientation consumers: .openspec-kit/README.md and root README.md link to the canonical runtime route, distinguish package trees from distributable source and retain source-extension setup/trust limitations. Draft [orientation](runtime-guide-draft.md#orientation). Other entry links change only if needed to navigate the selected route. Proof: payload/links and complete reader-path inspection (task 7.2).

Testing maintenance: docs/testing.md records changed resolver/preflight, native command, setup and installer group risks, total burden, triggers and limits; scripts/test-inventory.mjs owns membership. Use proposal Proof Method Gate and design decisions, not historical prototype seven-command allowlists. Proof: inventory executes selected groups and no redundant fixture platform appears (task 7.3).

Current generated openspec-* skills, roadmap rules, general standards, unrelated operational guides and live project configuration: NONE; ownership and behaviour remain unchanged. Retained advisory files are supporting drafts, not replacement operator documents. Full support and scope mapping live in planning-context.md; no independent checklist artifact is created.
