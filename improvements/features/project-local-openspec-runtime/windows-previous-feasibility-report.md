# Windows feasibility report — host-tested result

**Yes: I ran real Windows host tests after your approval.**

**Recommendation: CONDITIONAL.** Project-local OpenSpec works in the tested Windows setup, including generated-command calls through this agent’s command tool. However, two release conditions remain:

1. Reliable local selection must be built into the supported invocation boundary—not assumed from PATH.
2. **OpenSpec 1.14.1 fails strict validation of all 21 accepted OSGK specifications.** That specification debt must be addressed before adopting the candidate without weakening safeguards.

## Authority, checkpoints and environment

Your “I approve the full test” authorized the previously previewed disposable envelope. It did not authorize implementation, real-project changes, publication or another agent launch.

### Inspected checkpoints

| Source | Checkpoint |
|---|---|
| Actual canonical checkout; unchanged throughout | `a78eeff78fee987cce610a730775bcf48774a460` |
| Frozen Windows assignment | `94692225da2f0275575db6ff0c292de10514a7f0` |
| Historical reference | `b62412d08a1814bde9fa20f4359113f9c8baa2c0` |
| Published improvement branch, verified during initial assessment | `a3b9f1fe868464f77a709feed97392489aaf56ba` |
| OpenSpec `v1.8.0` | `d57889664cab4f2f061d236ec3ff82a5578701bb` |
| OpenSpec `v1.14.1` | `87c3595ace6a2e22957f39ebe5b74c2f2316e0cb` |
| Final disposable fixture commit; subsequently deleted with scratch repository | `cebd4bd442a802f9df2b4adac497394242bea995` |

Repository: `Domestic0641/openspec-governance-kit`. Actual branch: `main`. Working state remained clean.

The frozen assignment was read completely. It was unchanged at the published checkpoint. **The Linux report was not read.**

### Sanitized host

- Windows Server 2016 Datacenter, build `14393`, x64.
- Windows PowerShell Desktop `5.1.14393.8330`; CMD available.
- Actual agent command tool: Bash-compatible Git-for-Windows environment.
- Node `24.13.0`; npm `11.6.2`; Git `2.52.0.windows.1`.
- Existing OpenSpec: `1.8.0`, under `<HOME>\.local\node.js`.
- Pi/Paseo context present; actual startup remains the primary repository checkout.
- Effective `core.longpaths=true`, `core.autocrlf=true`.
- Existing host environment contains `NoDefaultCurrentDirectoryInExePath=1`.

Registry metadata identified **1.14.1 as the current stable candidate**, not an unqualified `latest` install. Exact versions were installed using complete npm lockfiles.

## Test containment

All authored test files, installations, configuration, cache, fixtures and disposable Git state stayed under:

`<TEMP>\osgk-windows-local-runtime-20260720-01`

The test tree included paths with **spaces and `ü`**.

Child processes received separate scratch HOME/config/data/temp locations and an isolated npm cache. npm user/global configuration files were empty scratch files. Install scripts, audit, funding prompts and OpenSpec telemetry were disabled.

No global installation, permanent PATH change, Windows setting, registry change, real managed-worktree mutation, service operation, model call or publication was performed.

## F01–F10 evidence

**Observed** below means observed on this Windows host. Proposed launcher behaviour is identified separately from existing OSGK functionality.

| ID | Classification | Commands and actual findings | Limits |
|---|---|---|---|
| **F01 — Host and executable identity** | **Observed on host** | Windows/PowerShell inventory, `Get-Command openspec -All`, `where.exe openspec`, tool versions, OSGK resolver and `--version`. Existing resolution returned **1.8.0** before and after testing. Installed scratch package metadata and direct Node calls returned their exact pinned versions. | Other Windows releases were not tested. |
| **F02 — Local installation and provenance** | **Observed on host** | For both versions: `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`, then `npm ci` with the same restrictions. Both succeeded. Lockfile version **3** recorded exact package versions, registry URLs and integrity values. Candidate installation contained **70 packages**. | npm installation/integrity handling was exercised; upstream attestations were not independently audited. |
| **F03 — PowerShell/CMD/subprocess selection** | **Observed on host** | Controlled process-local PATH selected **1.14.1** through PowerShell, CMD, the proposed guarded launcher and OSGK’s portable `.cmd` runner. Native npm `.cmd` also succeeded using OSGK’s correct serialization. Spaces/Unicode paths worked. | PowerShell functions can shadow the command. CMD cwd shadowing occurred when the host’s protective environment variable was absent. PATH alone is insufficient. |
| **F04 — Generated bare commands** | **Observed on host; fresh-session integration not tested** | Both versions generated **10 skills** with the same names; all ten files differed between versions. This actual agent’s command tool ran bare `openspec --version`, `status` and `instructions apply` from the disposable worktree with process-local setup. Candidate returned **1.14.1**, complete planning status and correct tasks. PowerShell/CMD command forms also worked with correct serialization. | This proves explicitly prepared calls in the current session—not automatic runtime setup in a newly started Paseo agent. No additional agent was launched. |
| **F05 — Updater/preflight consistency** | **Observed on host / Source-supported only** | Scratch copies of existing preflight and its dependency ran against a test compatibility contract pinned to **1.14.1**. Bootstrap and ordinary non-primary-worktree preflight passed from canonical paths. Primary placement refused with `governed_placement_missing`. The updater-equivalent `update --force` invocation succeeded; Apply skill content remained unchanged. | Full OSGK install/upgrade transaction was not run. Preflight reported `packageIdentity: "unknown"` for launchers. Root aliases exposed existing defects. |
| **F06 — Worktrees, footprint and startup** | **Observed on host** | Created one ordinary disposable Git worktree. Missing dependencies refused. Fresh `npm ci` succeeded. Reused runtime access required no reinstall. Git CRLF conversion initially broke the byte-exact lock check; explicit LF attributes and checkout repaired it. | Not a managed Paseo worktree. Longest installed dependency path was **211 characters** here; deeper roots remain a risk. |
| **F07 — Contracts and task behaviour** | **Observed on host** | Doctor healthy; package schema/templates resolved. Status, Apply and Archive instructions worked. Both versions counted **3 tasks**, including an indented checkbox: initially **1 complete, 2 remaining**. Candidate additionally returned correct `sourcePath` and one-based lines. Missing artifacts returned `state: blocked`. Candidate scratch archive succeeded and added one requirement. | Minimal spec-driven fixture, not exhaustive schema/store/archive-failure coverage. |
| **F08 — Normal/strict validation** | **Observed on host** | Validated verified, byte-identical copies of all **21 accepted specs** with both versions, normal and strict. Results below. Small smoke change passed normal/strict under both versions. | No specification revision performed. |
| **F09 — Failure and recovery** | **Observed on host; proposed guard** | Guarded launcher refused missing package, wrong version and lock mismatch with exit **70**, despite global 1.8.0 remaining available. `npm ci` rejected manifest/lock disagreement. Interrupted `npm ci` left runtime unavailable; a subsequent pinned `npm ci` recovered it. Unsafe serializer arguments were refused. | These local-only checks are a disposable prototype, not shipped OSGK enforcement. Unguarded npm-bin PATH demonstrably fell back globally. |
| **F10 — Operator burden** | **Observed on host / Proposed** | Initial installs, fresh-worktree provisioning, repeated access and interruption recovery were timed. Seven focused existing resolver/serialization tests passed. | Timing samples are observations, not a benchmark. Automatic provisioning and fresh-session operator journey remain proposed. |

## Decisive validation result

The comparison excluded the separately created smoke capability.

| Accepted OSGK specs | 1.8.0 | 1.14.1 |
|---|---:|---:|
| Normal validation | **21 passed** | **21 passed** |
| Strict validation | **21 passed** | **0 passed; 21 failed** |
| Long-requirement findings | **249 INFO** | **249 WARNING** |
| Placeholder-purpose findings | None reported | **2 WARNING** |
| Errors | 0 | 0 |

Candidate placeholder warnings affect:

- `governed-review`
- `openspec-runtime-integration`

The practical difference is consequential: long requirements that were informational under 1.8.0 become warnings under 1.14.1, and strict validation rejects warnings.

**Normal validation passing does not make this upgrade compatible with retained strict gates.**

### Evidence corrections

Some early probes were invalid and were not counted as successful qualification:

- Initial bulk validation discovered **zero specs**. I corrected the fixture, verified all 21 copies byte-for-byte, and repeated the comparison.
- Initial raw Node-to-CMD quoting produced launch/quoted-argument errors. Correct native serialization passed.
- Initial npm configuration reused one file for both user/global config; npm refused it. Separate scratch files fixed setup before installation.

## Windows-specific failures exposed

### 1. PATH does not guarantee local-only selection

Observed counterexamples:

- A PowerShell function named `openspec` returned `SHADOW`.
- CMD selected a cwd `openspec.cmd` when `NoDefaultCurrentDirectoryInExePath` was absent.
- Removing local npm launchers allowed an unguarded bare command to return global **1.8.0**.
- Omitting local process setup likewise selected global **1.8.0**.

The guarded wrapper refused missing/mismatched local runtime **when that wrapper was selected**. It cannot prove that a shell selected it merely because its directory was added to PATH.

### 2. CRLF affects byte-exact lock identity

Fresh checkout converted the lockfile, causing the prototype’s byte-hash check to refuse an otherwise successfully installed runtime.

Explicit LF attributes restored identical lock bytes and successful access. A private runtime can carry its own `.gitattributes`; no global Git change is needed.

### 3. Root aliases affect existing preflight

Short-name paths produced `doctor_root_mismatch` or `context_unresolved`. Canonical long-path invocation passed.

A junction-based preflight invocation returned exit zero with **no report**. That is **not a pass**: the existing entry-point path comparison can prevent its main routine from running through an alias. The direct CLI worked through the junction.

These require explicit qualification or correction; they must not become silent bypasses.

### 4. Launcher package identity is incomplete

Successful existing preflight reported `packageIdentity: "unknown"` for the launcher. A local-runtime design should identify the actual package and CLI target, not merely the wrapper file.

## Measured setup and recovery costs

Single observations:

| Operation | Elapsed |
|---|---:|
| 1.8.0 lock generation | 10.6 s |
| 1.8.0 installation into initially empty scratch cache | 22.2 s |
| 1.14.1 lock generation | 2.5 s |
| 1.14.1 installation, partly warmed shared scratch cache | 11.1 s |
| Candidate project-local provisioning | 12.4 s |
| Disposable worktree creation | 0.53 s |
| Fresh-worktree provisioning | 19.1 s |
| Successful reused-worktree version access | 0.33 s |
| Interrupted-install recovery | 12.9 s |
| Candidate bootstrap preflight | 9.7 s |
| Candidate ordinary preflight | 11.2 s |

Installed candidate footprint in the worktree: **2,258 files, 11,620,116 bytes**.

Each worktree needs its own dependencies. Reuse is inexpensive once qualified; provisioning is materially more expensive and should not run implicitly at every preflight.

## Smallest viable route

Prefer a private `.openspec-kit/runtime/` containing:

- exact manifest and full lockfile;
- private LF attributes;
- ignored worktree-local `node_modules`;
- one shared root-specific resolver for installer and preflight;
- supported shell launchers with explicit local-only refusal.

Preserve generated upstream skills unchanged. Qualify the actual invocation boundary so their bare commands select the intended local launcher.

**Separate local-runtime delivery from the version upgrade.** Moving the accepted **1.8.0** contract locally can avoid making 1.14.1 specification debt a prerequisite for removing global-version conflicts. Adopt 1.14.1 only after its migration gates pass.

Shared scoped installations save repeated extraction but introduce ownership, concurrency and availability concerns. Retaining the global pin avoids provisioning work but preserves cross-project conflicts.

### Candidate changes — advice, not implementation

- Shared local resolution in preflight/updater.
- Actual package/CLI provenance reporting and refusal.
- Private manifest, lock and LF attributes.
- Installation-state, release/distribution and collision handling for runtime metadata versus generated dependencies.
- Root-alias handling and reliable preflight report emission.
- Supported agent invocation/setup guidance.
- Separately qualified compatibility contract and generated-skill regeneration.

Application root manifests, existing global tooling, unknown files and installation provenance must remain protected.

## Consumer upgrades and specification revision

Consumer upgrades must explicitly disclose downloads, tracked runtime metadata, generated-skill changes and per-worktree setup. Missing runtime repair must remain an authorized preparation operation—not an incidental Change Execute action.

Bounded agent revision followed by meaning-preservation review is feasible, but **249 long requirements across 21 specifications is substantial migration work**, not cosmetic cleanup.

Use bounded batches that preserve conditions, scenarios, responsibilities and authority boundaries. Fix the two placeholder purposes explicitly. Revalidate each batch, then repeat the complete strict comparison. Do not weaken strict validation or mechanically split requirements merely to suppress warnings.

Planning and Change Execute improvements can remain separate on qualified 1.8.0. Any work relying on candidate-generated behaviour must wait for candidate qualification.

## Cleanup and residual state

Completed and verified:

- Disposable worktree removed using ordinary `git worktree remove`, without force.
- Disposable branch deleted after verification.
- Entire scratch repository, installations, npm cache, isolated configuration and test logs removed.
- Scratch root verified absent.
- Real checkout still clean at `a78eeff78fee987cce610a730775bcf48774a460`.
- Original worktree inventory unchanged.
- Original resolved OpenSpec still **1.8.0**.

Ordinary harness conversation/tool records remain. No evidence was recorded in the repository or published.

## Final recommendation

**CONDITIONAL for Windows project-local runtime feasibility.**

Real host evidence supports pinned local installation, controlled invocation, generated commands, ordinary worktrees, preflight and recovery. It does **not** justify shipping an unguarded PATH-based design or upgrading unchanged OSGK specifications to 1.14.1.

The remaining integration qualification is a separately approved test of automatic runtime selection in a fresh supported agent session. No such session was launched here.

**Receiving agent:** preserve these distinctions and findings before planning implementation. Recording, adoption, specification revision and publication remain separately governed.

*Rewrite reconciliation:* Recommendation, evidence explanations and next-step guidance were simplified; exact commands, identifiers, failures and authority limits were retained.

---

- **Phase:** None
- **Lifecycle position / gate:** External host testing complete; adoption not authorized
- **Approval evidence:** Owner-approved disposable test envelope
- **Mode:** Prompt-driven
- **Change / roadmap:** None
- **Branch:** `main`
- **Checkpoint / commit:** `a78eeff78fee987cce610a730775bcf48774a460`; clean
- **Next recommended action:** Receiver assesses this report for separately approved planning

**Control returned because:** Complete — approved disposable tests and cleanup finished; findings returned without implementation or publication.