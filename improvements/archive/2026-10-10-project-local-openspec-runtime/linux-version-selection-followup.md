# Linux follow-up: project-selected shared OpenSpec versions

## Result and recommendation

**CONDITIONAL.** One installed package per exact version outside Git checkouts can serve multiple Linux projects and linked worktrees. The tested selector chose 1.8.0 or 1.14.1 from each checkout's compatibility declaration, refused missing inputs without global fallback, and supported simultaneous read-only calls.

Prefer one shared installation per version for the requested multi-project Linux use case. Do not deploy it yet: automatic fresh-agent selection is UNVERIFIED, and OSGK still identifies the dispatcher instead of the package. Keep the existing global 1.8.0 operation until these seams are delivered through separately approved work. This is advisory evidence, not architecture acceptance or implementation authority.

## Provenance and reused evidence

- Assessment date: 2026-10-10. Host: Ubuntu ARM64, kernel 6.17.0-1020-oracle; Node 22.23.3, npm 10.9.7, Pi 0.84.4, Paseo CLI 0.8.0.
- Actual OSGK checkout: 12a04f0ebc8cfa685efccc4f7962760c2b5d45c3. Observed remote main: 6a98ab1ed31a58b3d46442acd45bd278ce6d33a3. The supplied merged checkpoint 8dcc6d7d5809756667450a8fa915538cb272ce66 is an ancestor of both. The packet, compatibility manifest, preflight and updater are unchanged between that supplied checkpoint and the tested checkout. The local merge is not this report's proposed publication parent.
- Qualified Dagster checkout: 4ace806d652cc6e4b3641188bc18cfae17c30ecb; observed remote master: 22d3dd262cc8f050430e3825a95325e1f237ce4a. Its actual compatibility declaration remains 1.8.0. Neither its pin nor its worktrees were changed.
- The owner separately approved one disposable test, with a 20-minute/512-MiB limit, exact package downloads, scratch writes and cleanup. No fresh agent/session, paid model call, real install/upgrade, repository write or publication was authorized.
- Reused [Linux F01-F10 assessment](linux-assessment.md) and relevant commands, package lock and failure records in [detailed evidence](linux-assessment-evidence.json). No F01-F10 rerun was performed. Existing package/prerequisite, CLI/template, explicit worktree-reuse, stale-lock, offline-cache and compatibility findings remain bounded to their recorded conditions.
- The established strict-validator result remains unchanged: 1.14.1 fails strict validation on all 21 copied OSGK specifications, with 249 long-description and two purpose warnings. No full validation or specification repair was rerun here.
- Neither PR #106 comment 6099071900 nor the new Windows follow-up was inspected. This Linux result was frozen before any cross-host comparison. It is not an independent review of the earlier Linux assessment.

On 2026-10-10, npm's latest tag and GitHub's latest stable release both reported 1.14.1. Sources: https://registry.npmjs.org/@fission-ai%2fopenspec and https://github.com/Fission-AI/OpenSpec/releases/tag/v1.14.1. No newer stable candidate was observed; the comparison remained exactly 1.8.0 versus 1.14.1.

## Test arrangement and executable identity

Sanitized paths below use <SCRATCH>, <HOME> and <OSGK_CHECKOUT>. They are not literal runnable paths. Reproduction requires fresh disposable-test approval and binding them to qualified locations.

The private scratch root had mode 0700, separate HOME/XDG/npm/Git configuration and caches, and no credentials. Installs lived in <SCRATCH>/runtimes/1.8.0 and <SCRATCH>/runtimes/1.14.1, outside Project A, Project B and their linked worktrees. Project A copied OSGK's real compatibility declaration. Project B changed only requiredOpenSpecVersion to 1.14.1; it did not claim a newly accepted OSGK compatibility contract.

One scratch-only resolver used git rev-parse --show-toplevel at invocation cwd, read .openspec-kit/config/openspec-compatibility.json, checked the exact requested version against the installed package, manifest and lock, resolved the CLI's real path, and refused an escaped runtime path. A bare openspec dispatcher called that same resolver and launched the known Node executable with the absolute package CLI. It neither installed packages nor searched globally on failure.

Observed CLI paths were:

- 1.8.0: <SCRATCH>/runtimes/1.8.0/node_modules/@fission-ai/openspec/bin/openspec.js
- 1.14.1: <SCRATCH>/runtimes/1.14.1/node_modules/@fission-ai/openspec/bin/openspec.js

The existing global command remained <HOME>/.local/bin/openspec, resolving to <HOME>/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js, package 1.8.0. Ordinary scratch calls excluded it from PATH; refusal tests also left it available behind the dispatcher.

Both published packages declare Node >=20.19.0. Package origins:

- 1.8.0: https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.8.0.tgz; integrity sha512-xtKj5hI/kBgxJjIsCk1r3LnPbwqS41/xnDy8JTtz1B78S0Ydj276GBR4BxYkd6WUpspPA07T0BjcgmUBYgl3zA==.
- 1.14.1: https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.14.1.tgz; integrity sha512-IU9ggB7UYMDU47S0R59NH2ngJp+CK2X/r1B8+QU2Fm8LLBPFatQRO1Ia7B8nO3FHbTE7xRXAIs9NcuUF8Beeag==.

The 1.8.0 lock was frozen before npm ci. The 1.14.1 dependency lock was reused from F02; only the scratch root package name was changed. Resulting lock SHA-256 values:

- 1.8.0, 77 entries: 0d4043fc2f7c243fab91f3ffd4b667750c1e0915c6d65e7dc0ba6e33d2857b4f.
- 1.14.1, 71 entries: b0824a5fc506f43f92287978a0726449223ac389e70f47fbdd61938dff7177e2.

npm's normal lock/integrity handling was used, not a separate signature or supply-chain audit. No unpinned top-level package, npx, npm exec, invocation-time download, global install or lifecycle script was used.

## S1-S7 results

### S1 — PASS: dual-version identity within tested conditions

Commands: node <npm-cli> install --package-lock-only --ignore-scripts --no-audit --no-fund for 1.8.0, then npm ci with those same safety flags in each runtime directory. All exited 0. Direct node <version-cli> --version was repeated twice per version; all four calls exited 0 and returned the requested version. Manifest and lock versions matched, and repeated selector identity observations named the same absolute CLI.

This proves two explicit installed identities on this host, not every dependency's provenance or concurrent provisioning safety.

### S2 — PASS: project-aware resolution within scratch scope

From both project roots and both linked worktrees, openspec --selector-identity, --version, status --change runtime-smoke --json, and instructions apply --change runtime-smoke --json all exited 0. Direct Node invocation of the dispatcher used the same resolver. Root and linked-worktree calls selected the same versioned installation, without project-local node_modules.

One shell changed from Project A to Project B's worktree and returned 1.8.0 then 1.14.1, exit 0. Selection follows execution cwd, not only startup cwd. Nested or external OpenSpec planning-store layouts were not qualified.

### S3 — PARTIAL: actual current command tool; fresh-agent selection UNVERIFIED

This running Pi-through-Paseo agent's supported command tool executed bare openspec --version, Status and Apply from both scratch project roots. Each exited 0. command -v and readlink -f identified <SCRATCH>/selector-bin/openspec; the dispatch trace identified the underlying versioned package CLI. Fresh noninteractive Bash subprocesses repeated these commands from both roots and worktrees, also exit 0.

These current-tool calls explicitly sourced a scratch environment prelude. They are actual tool execution, not merely a Python subprocess simulation, but they do not prove automatic normal startup. Without that prelude, the observed host shell selects global 1.8.0. No new Pi/Paseo agent, session, RPC client or model call was launched.

Pi 0.84.4 documents shellCommandPrefix and createBashTool's spawnHook. The current OSGK native bash override constructs createBashTool(ctx.cwd, {spawnHook: ...}) without passing commandPrefix. Therefore configuring Pi's shellCommandPrefix alone cannot be assumed to affect that override. The documented extension hook is a supported integration point, not an already-delivered OpenSpec selector or proof of all subprocess routes. Other custom command tools and explicit pi.exec calls are not automatically covered by a bash hook.

### S4 — PARTIAL: OSGK invocation works, package identity needs adaptation

The real unmodified preflight and its library dependencies were copied into the disposable projects. On their eligible change/runtime-smoke worktrees:

- node .openspec-kit/bin/openspec-preflight.mjs --change runtime-smoke, with dispatcher PATH: both versions exited 0 and reported ready, but executable was the dispatcher and packageIdentity was unknown.
- The same command with --executable <absolute-version-cli>: both exited 0 and reported the correct @fission-ai/openspec@version identity. The other structured/placement checks passed for these minimal fixtures.

The real exported resolveExecutable and portable run helpers used by the updater resolved the dispatcher and launched --version with the target cwd for each project, both exit 0. This exercised the updater's invocation requirement, not its install/upgrade transaction. No real updater command or OpenSpec init/update was called.

Minimum necessary adaptation: one project-aware resolver must return the selected absolute package CLI to preflight and updater, with target-root/cwd, manifest/lock and package checks. Preflight must not mistake dispatcher-path stability for underlying-package stability. The existing OSGK command hook must supply the dispatcher to bare shell calls while preserving its confirmation context. Setup must make the compatibility declaration available at the updater's integration point. The actual updater transaction and normal fresh-agent loading remain unqualified.

### S5 — PASS: shared reuse and simultaneous reads within tested conditions

Two new scratch linked worktrees were created, then the same worktrees were invoked again twice. Version calls exited 0 and reused the existing runtime installations. Simultaneous Status calls from A and B both exited 0 and selected different requested versions. No project or worktree needed its own package installation. Four scratch checkout cleanliness checks exited 0 with empty output.

This establishes concurrent CLI reads, not concurrent installers or writers. A real shared store needs one provisioning owner per version, staging before activation, and no replacement/removal of a runtime while a caller uses it. Runtime resolution must use the actual checkout root and execution cwd. The test did not implement a daemon, registry or provisioning lock manager.

### S6 — PASS: refusal and restoration within tested conditions

- Outside a Git project: exit 64, project-identity-missing.
- With Project A's compatibility declaration temporarily hidden: exit 64, project-compatibility-missing.
- With requested runtime 1.14.1 temporarily hidden while alternate/shared 1.8.0 and global 1.8.0 remained available: exit 64, requested-runtime-incomplete:1.14.1; no fallback.
- After restoring 1.14.1: exit 0, version 1.14.1.
- A direct existing-global version check exited 0, version 1.8.0.

Only scratch inputs were renamed and restored. F09's prior stale-lock/incomplete-install and offline recovery evidence was reused rather than repeated. Interrupted or simultaneous provisioning and malicious same-user modification remain untested.

### S7 — PASS: observations collected, not a benchmark or value proof

| Observation | 1.8.0 | 1.14.1 |
| --- | --- | --- |
| Install into empty version directory, seconds | 1.7855 | 1.4725 |
| Install peak RSS, KiB | 142172 | 142060 |
| Installed runtime directory, KiB | 17708 | 18440 |
| Warm selected version call, seconds | 0.4094 | 0.1063 |
| Warm selected call peak RSS, KiB | 94212 | 55032 |

The 1.8.0 lock-freeze metadata step took 3.2727 seconds. The scratch npm cache started empty; the later 1.14.1 install reused the same cache and may have reused common dependencies. It is not a second independently cold-cache measurement. Combined cache size was 29232 KiB. Total scratch allocation after tests was 67788 KiB, well below 512 MiB. The test phase finished in about 182 seconds; evidence preparation and cleanup also stayed inside the 20-minute envelope.

Costs were single-run wall-time and Linux maximum-resident-set observations using /usr/bin/time -v, not comparable performance benchmarks. Maintaining package identities, locks and agent/updater integration adds ongoing work. These tests prove that package copies can be avoided, not that the added maintenance costs less overall.

## Option 1/2/3 comparison and smallest Linux architecture

1. **Current global exact pin:** simplest ongoing setup for projects all using 1.8.0; current OSGK works without a new selector. It cannot independently serve projects pinning different versions through the same bare command. Keep it as the present operational baseline.
2. **Separate install in every worktree:** straightforward local manifest/lock ownership, but repeats roughly 17-18 MiB of installed packages per worktree and needs restoration in every fresh checkout. npm cache reuse saves downloads, not installed copies. It still needs reliable bare-command selection in agents.
3. **One user-scoped install per exact version:** avoids worktree copies and supports both versions simultaneously, but adds project resolution, shared-version lifetime/permissions, locks and supported-tool integration. It has greater maintenance complexity than a global pin. For many worktrees and genuinely different project pins, its reuse is technically useful; total maintenance savings are not established.

For the requested Linux multi-version use case, choose Option 3 with the smallest structure: a private user-owned versioned directory, frozen package manifests/locks, one checkout-root resolver shared by preflight/updater, and a process-scoped bare-command dispatcher supplied through the existing OSGK command hook. Provision only through a separately approved setup operation. Refuse absent/inconsistent versions before work; do not fetch during invocation or change user-global PATH. No daemon, service, custom package registry, application dependency edits or per-worktree installs are needed for the demonstrated case.

This choice is conditional on qualifying fresh-agent startup and the updater transaction. If that narrow integration cannot be supported without substantial extra machinery, retain Option 1 rather than expand the selector into a version-management platform. A bash hook alone is not a universal guarantee for every custom command tool.

## Security, cleanup and remaining decision

The test used isolated HOME/XDG/npm/Git settings, npm scripts disabled, update/telemetry switches disabled, a known Node executable and no copied credentials. The installed package trees remained outside all Git checkouts. No global configuration or actual project pin changed. A production directory should itself be mode 0700: this host's existing user data parent is group-writable, so parent location alone is not sufficient isolation. Same-user executable replacement remains outside the protection demonstrated here.

Test-owned packages, cache, selector, HOME/configuration and disposable Git worktrees were removed after evidence collection. Only sanitized report/evidence remain in <SCRATCH>/results. The real OSGK checkout is clean at its original checkpoint; global OpenSpec remains 1.8.0. No repository report, commit, push, PR comment or implementation change was created by this assessment.

The smallest next integration test is an explicitly approved fresh supported Pi/Paseo session loading the selector through the intended normal extension route, without a manual shell prelude, and issuing version/Status/Apply commands. Its launch, trust, credential and cost limits need their own preview; none was authorized here. The real updater transaction needs a separately approved disposable test as well. Do not interpret either unknown as a failed package-feasibility result.

The 249 overlong requirement descriptions and two purpose warnings remain a separate meaning-preserving upgrade obligation, including consumer-project applicability. Reuse the earlier mapping/splitting recommendation; do not repair accepted specifications during selector qualification.

Receiving workflow: treat this report as advisory evidence only. No architecture adoption, implementation, migration, acceptance or publication authority follows from it. Direct-main evidence return requires a separate explicit DIRECT decision and approval of this exact one-file report and remote effects.
