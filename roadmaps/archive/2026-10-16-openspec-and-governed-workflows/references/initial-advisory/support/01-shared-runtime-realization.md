# Item 1 — project-selected shared OpenSpec runtimes

**Status:** detailed prospective realization for a later Change Initiate. This is neither a shipping design nor an execution grant. Evidence E07/E08 supports the architecture in bounded prototypes; actual integration and release qualification remain delivery work. Source IDs resolve in [the source register](../sources/source-register.md).

## 1. Smallest complete outcome

An OSGK-enabled checkout identifies its accepted exact OpenSpec requirement. A supported invocation uses a qualified user-scoped installation of that requirement outside the checkout, with the same underlying package used by direct CLI calls, OSGK preflight, installer/updater and the supported agent command route. Fresh and resumed worktrees do not install another package copy. Missing, mismatched or incomplete installations refuse before work with a concrete preparation/recovery instruction.

The change is useful while all real projects still require 1.8.0: it establishes independent selection and removes dependence on one mutable global OpenSpec command. Prove 1.8.0/1.14.1 coexistence in separately authorized disposable fixtures. Do not confuse selecting a candidate binary in such a fixture with accepting it for real governed project mutation.

Preserve the existing global 1.8.0 installation and old consumers. The final user journey should not require manually sourcing a shell prelude every time an agent runs a task.

## 2. What the evidence establishes

E07 reports two Linux runtime installations outside project roots, selection by the checkout’s compatibility declaration, calls from both projects and linked worktrees, simultaneous read-only calls, and refusal without fallback when a requested runtime is hidden. Its actual current Pi tool used a prepared environment. No fresh session or full installer transaction was run. Preflight worked with explicit CLI selection, but dispatcher selection obscured package identity.

E08 reports the equivalent Windows arrangement across PowerShell, CMD and Git Bash, worktree reuse and a bounded fresh native Pi session with seven successful probe calls. A prototype extension used `createBashTool`/`spawnHook`. This was not the released OSGK extension, a fresh Paseo-managed session, Codex or every shell tool. The report also records failures: function/cwd shadowing, global fallback when the dispatcher was unavailable, CRLF lock hashes, preflight exit-zero/no-report through a junction, and incomplete package identity until a scratch adaptation selected the package directly.

Windows tested a provisioning marker, refusal of a second writer, an interruption after the CLI disappeared, pinned recovery, and continued access to the other version. That is useful but not a crash-safe production installation protocol. Linux proved simultaneous reads, not concurrent installers. Neither report proves resistance to malicious modification by the same operating-system user.

These findings are sufficient to choose a bounded implementation approach. They are not grounds for a new broad feasibility programme or claims that production support already works.

## 3. Proposed design decisions and their limits

### 3.1 One existing version authority

Use the selected project’s `.openspec-kit/config/openspec-compatibility.json` and its `requiredOpenSpecVersion`. Do not invent a second per-project selector file because a prototype used one. Read the actual command execution root, not only the agent’s startup root. A command that changes into another qualified project must not keep the former project’s pin.

Installer integration must deliberately distinguish the installed project contract from the incoming release contract at the point it prepares a candidate. It must not select the operator’s unrelated checkout or update real project metadata merely to make preflight pass. Preserve existing Git placement, OpenSpec root/store selection and owner authority as separate facts; a discovered file is not permission.

### 3.2 User-scoped shared storage, not a host service

Prefer a short private directory under an appropriate user data location on each host. Each qualified runtime has an exact OpenSpec package version and a frozen dependency set. Host user accounts are not a shared administrator-managed service. The actual path remains a supported host detail, not a public requirement tied to the advisor’s machine.

A semver alone does not uniquely identify transitive dependencies. Preserve a manifest/lock identity with the qualified package and Node requirements. If the same OpenSpec version is later rebuilt with a different lock, treat it as a distinct reviewed dependency generation or explicitly reject the collision; never overwrite a used installation merely because its version label matches. Prefer the simplest path/receipt convention that represents this; no database, universal registry or daemon.

Do not require Linux and Windows lock hashes to match blindly. The feasibility tests used separately frozen manifests/locks with different root naming and conditions. Select and qualify the delivered lock policy. If byte hashes are used, declare private LF attributes and canonical hash inputs so Windows line-ending conversion does not become an accidental failure. Do not weaken identity checks by accepting arbitrary changed bytes.

### 3.3 One resolver, shared by callers

The resolver should return enough actual identity for callers to launch and report the selected package: qualified checkout/root, accepted requested version, absolute package/CLI path, exact Node executable or qualified Node requirement, and the relevant manifest/lock identity. Keep diagnostics out of normal agent instruction payloads unless a decision requires them.

Use explicit Node plus an argument array for the known JavaScript CLI where that is the simplest cross-platform path. Preserve exit codes, stdout/stderr, cancellation and the caller’s intended working directory. Do not turn a thin resolver into a task engine or reimplement OpenSpec commands. Use the existing restricted Windows `.cmd` serializer only for calls that actually require it; do not widen its grammar merely to launch a JavaScript file directly.

Preflight must identify the underlying package, not only a stable dispatcher filename. A complete successful structured report is required; exit zero with empty output does not qualify admission. Recheck identity at the existing meaningful boundary without adding an expensive full dependency scan or setup at every task.

### 3.4 Supported bare-command route

Generated `openspec-*` skills are upstream-owned and call bare `openspec`. The supported agent boundary must arrange selection without editing those generated skills. Reuse the existing Pi Bash tool integration rather than introducing a parallel tool, and preserve `OSGK_PI_ACTION_CONTEXT`, native tool-call identity, output handling and confirmation semantics.

The Linux report shows that `shellCommandPrefix` alone cannot be assumed effective because OSGK already constructs `createBashTool` with its own `spawnHook`. A Bash hook does not automatically cover `pi.exec`, arbitrary custom tools, PowerShell functions or every spawned subprocess. Inventory the actual relevant call paths, including R05’s direct Status/Apply suppliers, and define support honestly.

PATH is a routing convenience, not a universal guarantee. A missing dispatcher may allow global fallback; functions and CMD cwd lookup may precede it. Ensure the promised supported invocation boundary selects the guard and refuses when it cannot. Do not attempt to solve arbitrary malicious shell rewriting or build a general shell parser. Explicit package invocation is a credible fallback for supported manual/maintenance calls, with its limitation stated. Any change to previously supported client behaviour needs its own conscious decision, not a silent loss of support.

### 3.5 Explicit provisioning and bounded recovery

Provision or repair only through a separately authorized setup operation. Prefer one pinned manifest/lock and the normal package manager. Installation must not occur incidentally inside `status`, preflight, Apply or a missing-command recovery branch. Package download, cache writes and any credential use must match the approved envelope.

Keep known-good runtime generations usable while preparing another. Stage and qualify an incomplete new installation before making it eligible; one writer owns a generation. Concurrent readers of complete runtimes may continue. Use the smallest local mechanism justified by the selected staging scheme. Do not create automated global garbage collection, lease services or a cache manager for this first version. Retaining old known-good versions until explicit later cleanup is a simpler credible baseline.

On interruption or ambiguity, report the incomplete generation, exact safe next step and preserved working versions. Do not erase a shared runtime that another project needs. Repair of one version should not block use of another. Never present a package-manager success message as sufficient OSGK admission.

### 3.6 Coexistence with older kits

Each repository has a local kit contract, but the Pi extension can be installed at user level. The new extension must not blindly assume every project carries the new shared-runtime fields. Qualify an old-kit / 1.8.0 case, including the owner’s Dagster arrangement, before claiming backward compatibility.

Do not mutate Dagster, global OpenSpec, its project-owned manifests, live ETL configuration or running agents in order to prove coexistence. A suitably faithful disposable consumer plus current read-only identity evidence can answer much of the question. Any live host activation or fresh session has its own approved boundary.

## 4. Necessary accepted-contract changes

R09 and R10 expressly require global OpenSpec resolution and prohibit private launchers/bundled runtimes. This is a real behaviour-contract change. The plan must name and amend the exact affected requirements and preserve their unrelated scenarios: safe Windows invocation, runtime identity, bootstrap versus existing-change admission, schema/template provenance, unsupported state handling, Git placement and truthful evidence.

Do not use `skip_specs` to label this a configuration-only refactor. Inventory additional accepted owners from actual behaviour changes, not only from deltas already drafted. Keep Item 1’s new/modified normative descriptions compact where feasible; do not indiscriminately split unrelated long requirements here. The later migration re-inventories the resulting accepted baseline.

## 5. Prospective mutation manifest

This is a responsibility map, not an authorized file list or an instruction to change every file.

| Surface | Why it may change | What must remain |
|---|---|---|
| R01 compatibility contract | Runtime identity/selection input while retaining real 1.8.0 requirement | One authoritative pin; no silent candidate activation |
| R02 preflight | Shared resolver, actual package identity, complete result validation | Existing readiness, root, placement and refusal semantics |
| R03 updater | Incoming-versus-installed runtime, explicit preparation and generation consistency | Exact bundle provenance, isolated worktree, project ownership, recovery |
| R04 Pi extension | Qualified command-boundary selection composed with native Bash | Current Governance context and old-kit support |
| R05 suppliers and discovered subprocess consumers | Avoid checking one executable but running another | Single authoritative OpenSpec outputs; no new task parser |
| Small runtime resolver/setup source under existing kit ownership | Centralize one narrow capability | No generalized service or invocation-time install |
| Managed manifest/lock or small immutable runtime descriptors | Reproducible provisioning | Application root manifests and installed dependency trees remain separate |
| R06/R17 and relevant install-state ownership | Ship only managed source/metadata needed for runtime support | Do not vendor `node_modules` or create untracked ownership ambiguity |
| R07/R08 and relevant existing source-maintainer guide | One real install/use/recovery journey | Plain instructions, one owner, no duplicate operator manual |
| R09/R10 plus directly affected accepted owners | Replace global-only contract intentionally | Full applicable obligation/scenario preservation |
| R14–R16 and existing native action tests | Prove named integration and preserved boundaries | Focused coverage; no parallel test platform |

If the smallest implementation fits fewer surfaces, remove the rest with a reason. If another file is necessary, name the behaviour and existing owner before expanding scope.

## 6. Plan the working increments, not a giant checkbox

The future change plan should establish a thin usable path before difficult integration. Natural working results are: exact project-to-runtime resolution; refusal and identity reporting; consistent direct/preflight/supplier invocation; supported native command-tool selection; explicit preparation and worktree reuse; installer/old-consumer integration; and final end-to-end qualification. These are planning inputs, not a frozen task list.

Within each result, give each materially distinct responsibility its own checkbox and place its necessary tests/docs there. Do not create a checkbox such as “implement runtime selection, installer, both hosts and recovery.” A focused implementation task can include its own simplest proof; separate combined tests only when their claim spans tasks. Reference this brief’s exact sections so the executor does not decide architecture anew.

Resolve consequential design choices before the plan is stable. Routine function names, fixture organization and command ordering may remain local where they cannot change the agreed outcome, security or proof. Do not freeze a disposable test’s root name, sentinel text, exit 64 versus 70 or allowed seven-command list as a product requirement.

## 7. Definition of done and remaining proof

The item is complete only when actual implemented source, not a throwaway prototype, supports the documented installation/use/recovery route on qualified Linux and Windows. Verify correct package selection in fresh and reused worktrees, refusal rather than global fallback, a complete identity-bearing preflight report, the real installer transaction in a safe analogue, and preservation of old-kit / 1.8.0 consumers.

Qualify a fresh supported Pi-through-Paseo session through the production-intended extension path on each supported host where that route is claimed. Windows’s prototype fresh native Pi result reduces uncertainty but does not replace this. Linux’s manual prelude is not automatic startup proof. No unapproved Codex/Work/model dispatch is part of this package.

Use existing tests and retained host observations for unchanged claims. Where new calls materially alter the tested path, repeat only the needed proof. A negative control should show the guard was actually reached and that fallback did not quietly succeed. Preserve failed-probe corrections; do not count a test that interrupted npm before removal as partial-install refusal.

## 8. Recovery and stops

Before activation, retain the working global 1.8.0 path and enough state to restore the previous kit integration. A repository rollback and an environment rollback are different: switching Git does not restore an untracked runtime or a user-level extension. Record both. Do not delete runtime generations automatically at completion.

Stop and return the smallest consequential decision if reliable supported command selection requires a new general shell/runtime platform, if old consumers cannot remain usable, if the delivered dependency generation cannot be reproduced, or if preserving a required host route needs unapproved configuration/credential effects. An ordinary failing fixture or a missing setup fact is not by itself a reason to reopen the whole architecture.

## 9. Detail still legitimately owned by initiation

Choose actual host data paths, the narrow setup entry, runtime-generation identity convention, protection against concurrent setup, exact native tool coverage, and the transition through installed/incoming contracts. These need source and current-host qualification; they are not settled by prototype marker files. Present one bounded protected-meaning decision where needed, not a series of small approvals.

Reference the accepted roadmap, attached owner instructions and E01–E12. Preserve this supported reasoning; reopen only conclusions invalidated by a material source/host change. Item 1 is not permission to rewrite all specifications, upgrade to 1.14.1, migrate Dagster, launch a new delegation framework or complete the two workflow improvements.
