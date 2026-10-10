# Windows Option 3 feasibility report

This preserves the complete returned assessment for the governing agent. It is advisory evidence, not approval to adopt a runtime or migrate specifications. The [recovered source evidence](windows-version-selection-evidence.json) contains scripts, corrections, retained outputs, source locators and evidence gaps. Approved cleanup deleted the full scratch logs, complete lockfiles, bulk-validation JSON and fresh-agent event stream; none is recreated as historical proof. The [complete previous Windows report](windows-previous-feasibility-report.md) is preserved separately and verbatim. The assessment and its final handoff below describe the completed test envelope, not this later capture and publication.

**Recommendation: CONDITIONAL.** Exact shared OpenSpec installations outside project checkouts worked on this Windows host, including automatic selection in one fresh Pi session.

**Dagster can retain 1.8.0 while OSGK selects 1.14.1 on the same host.** However, this is demonstrated prototype behavior—not an approved upgrade. Unchanged OSGK specifications fail strict validation under 1.14.1, and PATH-only selection remains unsafe.

## Basis, authority and preservation

Your approval covered the single disposable-test envelope. No actual OSGK/Dagster installation, global tooling, permanent configuration or GitHub content was modified.

| Input | Exact checkpoint |
|---|---|
| Requested merged improvement and OSGK test source | `8dcc6d7d5809756667450a8fa915538cb272ce66` |
| Actual OSGK checkout and independently observed GitHub `main` | `8a3b094e0e3bf7c338162622645533850d14a6ce` |
| Inspected Dagster `master` | `22d3dd262cc8f050430e3825a95325e1f237ce4a` |
| Upstream OpenSpec `v1.8.0` tag | `d57889664cab4f2f061d236ec3ff82a5578701bb` |
| Upstream OpenSpec `v1.14.1` tag | `87c3595ace6a2e22957f39ebe5b74c2f2316e0cb` |
| Disposable OSGK fixture | `41a70f45933e39ccc67ac5ff69f512f7e0f4a631` |
| Disposable Dagster fixture | `41132e5315e3c702713c24a8b297dc64a6448a28` |

The **complete previous Windows report remains unchanged** in [PR #106, comment 6099071900](https://github.com/Domestic0641/openspec-governance-kit/pull/106#issuecomment-6099071900). Full retrieval and independent final read-back agreed:

- UTF-8 body: **16,594 bytes**
- SHA-256: `379404ff04c3fdaf4c153616efa9fb1cc441f46dc0bc270a229ca032bf8b73ff`
- Last update: `2026-10-10T15:25:29Z`

Its historical findings are preserved, not replaced by these Option 3 results. The Linux assessment was not read.

All test effects stayed under:

`<SCRATCH>`

That tree has been removed.

## S1 — Exact shared installations and identity

**Observed.**

Host:

- Windows Server 2016 Datacenter, build **14393**, x64.
- Windows PowerShell Desktop **5.1.14393.8330**; CMD available.
- Actual command-tool environment: Git-for-Windows Bash.
- Pi **0.84.4**.
- Node **24.13.0**, npm **11.6.2**, Git **2.52.0.windows.1**.
- Existing global OpenSpec: **1.8.0**, under `<HOME>\.local\node.js`.
- Real-host `core.longpaths=true`, `core.autocrlf=true`.
- Existing `NoDefaultCurrentDirectoryInExePath=1`.

Created two installations, outside all fixture checkouts:

```text
<SCRATCH>\runtime\1.8.0
<SCRATCH>\runtime\1.14.1
```

Each had an exact manifest, complete npm lockfile and private LF attributes. Installation commands, run separately in each directory:

```text
node <npm-cli.js> install --package-lock-only --ignore-scripts --no-audit --no-fund
node <npm-cli.js> ci --ignore-scripts --no-audit --no-fund
```

Scratch HOME, configuration, data, temporary directories and npm cache were isolated. User/global npm configuration files were separate empty scratch files. OpenSpec telemetry was disabled.

| Identity | 1.8.0 | 1.14.1 |
|---|---:|---:|
| Reported CLI/package version | 1.8.0 | 1.14.1 |
| Lockfile version | 3 | 3 |
| Installed dependency packages | 76 | 70 |
| Files under `node_modules` | 2,211 | 2,258 |
| File bytes | 10,793,340 | 11,619,126 |
| Longest installed file path | 175 characters | 176 characters |

Both package manifests require Node `>=20.19.0`.

**Frozen lock SHA-256:**

```text
1.8.0:
4312abdb9f19663bc659a43ec5a51561965886983f47a20d3c731f687f5b5f5b

1.14.1:
c4acdab1aae807275d0e9faeb03a445924139c51da91e650e220289280d10127
```

Registry provenance:

```text
https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.8.0.tgz
sha512-xtKj5hI/kBgxJjIsCk1r3LnPbwqS41/xnDy8JTtz1B78S0Ydj276GBR4BxYkd6WUpspPA07T0BjcgmUBYgl3zA==

https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.14.1.tgz
sha512-IU9ggB7UYMDU47S0R59NH2ngJp+CK2X/r1B8+QU2Fm8LLBPFatQRO1Ia7B8nO3FHbTE7xRXAIs9NcuUF8Beeag==
```

**Limit:** npm integrity handling was exercised; upstream attestations and package-to-tag reproducibility were not independently audited. The prototype’s metadata/CLI checks are not comprehensive tamper detection for every installed dependency.

## S2 — PowerShell, CMD, shadowing and fallback prevention

**Observed; enforcement is a disposable prototype.**

The selector resolved the Git checkout root, required an approved fixture root, read its exact pin and checked manifest, lock, package and CLI identity. It launched the selected CLI using an **absolute Node executable and argument array**, without fetching or retrying globally.

Controlled bare commands returned:

| Shell | OSGK fixture | Dagster fixture |
|---|---:|---:|
| PowerShell | 1.14.1 | 1.8.0 |
| CMD | 1.14.1 | 1.8.0 |
| Git Bash | 1.14.1 | 1.8.0 |

Both also succeeded with the global OpenSpec directory removed from **child-process PATH**, without changing the real installation.

### Observed counterexamples

| Test | Exact outcome |
|---|---|
| PowerShell function named `openspec` | `SHADOW` |
| Bash function named `openspec` | `BASH_SHADOW` |
| CMD cwd `openspec.cmd`, protective variable removed | `CMD_CWD_SHADOW` |
| Invocation without prepared selection | Global `1.8.0` |
| Dispatcher directory temporarily unavailable | Global `1.8.0` |
| Explicit guarded launcher despite CMD cwd shadow | Selected `1.14.1` |

**PATH precedence alone cannot guarantee selection or prevent fallback.**

When the guard was selected, these failures exited **70**, without fallback:

- Missing package or CLI.
- Changed package version/bytes.
- Lock mismatch.
- Unsupported project pin.
- Unresolved project.
- Nested, unapproved Git project.
- Runtime marked as provisioning.

A scratch fallback sentinel returned `FALLBACK_SENTINEL`, exit **99**, when invoked explicitly. With a mismatched lock, the guarded bare command returned **70** instead; the sentinel was not reached.

### `.cmd` serialization

The existing OSGK serializer successfully launched the guarded `.cmd` through:

```text
cmd.exe /d /s /v:off /c <serialized-command>
```

with `windowsVerbatimArguments=true`.

It accepted the required simple command tokens used by preflight, including version, Status and Instructions probes. It correctly rejected:

```text
.
a b
--bad%value
x&echo
x<newline>y
```

Consequently, `init . --tools codex` is not accepted by this serializer. The actual updater’s `init --tools codex` form does not contain that token.

**Recommendation:** preserve the restricted serializer. Use direct Node argv invocation for selected JavaScript CLIs rather than broadening CMD quoting unnecessarily.

## S3 — Actual command tool and fresh-agent invocation

**Observed in this conversation and one fresh Pi process.**

The actual command tool ran, from disposable worktrees:

```text
openspec --version
openspec --identity
openspec status --change smoke --json
openspec instructions apply --change smoke --json
```

It selected 1.14.1 for OSGK and 1.8.0 after changing to Dagster.

Exactly **one** fresh session was launched:

- Pi **0.84.4**
- Provider/model: `openai-codex/gpt-6.1-sol`
- Reasoning: `low`
- Session: `01a126e0-90d3-7bd0-b274-85ee3f107b69`
- Startup cwd: disposable OSGK linked worktree
- Ephemeral session; scratch-only Pi configuration/authentication copy
- Startup telemetry, update checks and resource discovery disabled
- Only a guarded `bash` tool enabled

The extension delegated to Pi’s native `createBashTool()` and supplied selection through its documented `spawnHook`. It accepted only seven exact read-only probe commands. The agent did not supply PATH changes, setup commands or absolute CLI paths.

**Result:** seven calls, seven successful results, no tool errors; process exited **0** after **32.26 seconds**.

Observed:

```text
OSGK:    @fission-ai/openspec@1.14.1
Dagster: @fission-ai/openspec@1.8.0
```

OSGK Status reported complete planning. Apply reported:

```json
{"total":3,"complete":1,"remaining":2}
```

**Important limit:** this proves automatic selection through a fresh native Pi command boundary using an explicitly loaded prototype extension. It does **not** prove the current shipped OSGK extension performs this selection, or qualify a fresh Paseo-managed session, Codex session, or Pi PowerShell tool.

Generated upstream skills were not hand-edited. Both versions generated ten skills with matching names; all ten version-paired file hashes differed.

## S4 — Windows worktrees, line endings and recovery

**Observed for ordinary disposable worktrees.**

Created one linked worktree for each fixture and reused both. Neither contained `node_modules`; both used the same external versioned installations without another install.

| Operation | OSGK / 1.14.1 | Dagster / 1.8.0 |
|---|---:|---:|
| Worktree creation | 0.560 s | 0.720 s |
| First guarded version call | 0.420 s | 1.170 s |
| Reused guarded version call | 0.413 s | 1.131 s |

Spaces, `ü`, nested cwd and mixed Windows/Git path forms worked. Direct CLI execution through a Unicode runtime junction also worked.

### Lockfile line endings

A fresh checkout under `core.autocrlf=true` produced semantically identical JSON but different bytes:

```text
Original LF:
c4acdab1aae807275d0e9faeb03a445924139c51da91e650e220289280d10127

CRLF checkout:
920d799c8daa913d60161e984a1e2b0fef8ea8728989e2876d6c9e73fd33a1e3
```

The guard refused a CRLF-converted live lock with `lockHash_mismatch`, exit **70**.

Private attributes:

```gitattributes
package-lock.json text eol=lf
```

restored the original hash. No global Git setting changed.

Updater generation also left LF/CRLF-only dirty indications in disposable linked worktrees. After confirming normalized content equality, I restored only the exact test-owned generated files before ordinary worktree removal.

### Interrupted provisioning and concurrency

- `npm ci` rejected manifest/lock disagreement.
- A first timed interruption happened before removal; the previous runtime remained usable. **That was not evidence of partial-install refusal.**
- A corrected interruption waited until the CLI disappeared, then terminated npm.
- With an exclusive scratch provisioning marker, readers refused with exit **70**.
- A second provisioning writer received **`EEXIST`**; no second install started.
- Dagster’s separate 1.8.0 installation remained available.
- Authorized pinned recovery succeeded in **13.592 seconds**; the marker was cleared only afterward.
- Concurrent OSGK/Dagster readers returned **1.14.1 / 1.8.0** successfully.

**Limits:** this is not crash-safe production provisioning. Atomic publication, stale-lock recovery, permissions, deletion while in use and shared-version retirement still need design and qualification.

## S5 — OSGK preflight, updater and CLI contracts

**Observed with scratch copies; production adaptation remains proposed.**

### Existing behavior

Unmodified preflight copies, with test contracts pinned to their selected versions:

- Passed bootstrap admission.
- Passed ordinary admission in correctly branched linked worktrees.
- Refused primary-checkout ordinary admission with `governed_placement_missing`.
- Reported the dispatcher path and **`packageIdentity: "unknown"`**.

The updater-equivalent `update --force` succeeded under each selected version and preserved normalized Apply skill content.

### Minimal identity adaptation

A scratch-only preflight adaptation:

1. Resolved the CLI through the same project-aware selector.
2. Invoked that JavaScript CLI through explicit Node argv.
3. Rechecked the selected CLI afterward.
4. Let existing package-identity inspection walk the actual package directory.

Both passed and reported:

```text
@fission-ai/openspec@1.14.1
@fission-ai/openspec@1.8.0
```

The updater-equivalent calls used those same selected CLI targets.

**This establishes a viable shared-resolver approach—not a tested full OSGK installation/upgrade transaction.**

### Root-alias failure persists

Running existing preflight through a scratch junction returned:

```text
exit 0
stdout empty
stderr empty
```

That is **not successful admission**. The entry-point comparison can prevent preflight’s main routine from running through an alias. The selector itself canonicalized that junction successfully.

A supported caller must require a complete successful preflight report, not merely exit zero. The prior report’s short-path/root-alias risks remain preserved.

### Contracts

Both versions passed the exercised Doctor, Schemas, Templates, Status, Apply, Archive-instructions and smoke strict-validation probes.

- Package-owned `spec-driven` schema/templates resolved correctly.
- Both counted an indented checkbox: three tasks, one complete.
- 1.14.1 returned task `sourcePath` and one-based lines **3, 4, 5**.
- Removing tasks produced `state: "blocked"` under both versions.

Actual archive mutation was not repeated in this assessment; the previous report’s archive evidence remains historical.

## S6 — OSGK and Dagster strict-validation inventory

**Observed on verified disposable copies; no specification rewrites.**

Command, run through each exact installed CLI:

```text
validate --specs --json --no-interactive
validate --specs --json --no-interactive --strict
```

All copied source-spec bytes were verified unchanged before cleanup.

| Project/version | Normal passed | Strict passed | Strict failed | Findings |
|---|---:|---:|---:|---|
| OSGK 1.8.0 | 21 | 21 | 0 | 249 INFO |
| OSGK 1.14.1 | 21 | 0 | 21 | 251 WARNING |
| Dagster 1.8.0 | 64 | 64 | 0 | 115 INFO |
| Dagster 1.14.1 | 64 | 37 | 27 | 118 WARNING |

No errors were reported.

Under 1.14.1:

- OSGK: **249 long-requirement warnings + 2 placeholder-purpose warnings**.
- Dagster: **115 long-requirement warnings + 3 placeholder-purpose warnings**.

OSGK’s placeholder purposes affect `governed-review` and `openspec-runtime-integration`.

### Complete Dagster failure inventory

Numbers below are the validator’s **zero-based `requirements[index]` paths**, not source-line numbers. `P` means the additional placeholder-purpose warning at `overview`, line **4**.

| Specification | Long-requirement indexes | Purpose |
|---|---|---|
| agent-guidance-layout | 0 | |
| auth-prerequisite-orchestration | 3, 5, 6, 8, 13, 15 | |
| bootstrap-user-setup | 18 | |
| canonical-data-recovery | 0, 1 | |
| canonical-publication-admission | 1, 2, 4, 6 | P |
| dax-concurrent-extraction | 4 | |
| dg-launch-entrypoint | 0 | |
| env-source-availability | 2, 9 | |
| envelope-discovery | 5, 6 | |
| etl-run-completion-signaling | 2 | |
| file-resolver-sharepoint | 2, 14, 17, 18 | |
| managed-runtime-source-admission | 1, 2, 3, 4, 5, 6, 8 | |
| pbi-refresh-bootstrap | 16, 18, 19, 20, 21, 22, 23, 24 | |
| profile-aware-snapshot-dependencies | 3, 6, 9 | |
| release-selection-and-promotion | 0, 1, 2, 3, 5, 6, 7 | |
| reporting-consumer-compatibility | 0, 5, 6, 7, 8 | |
| reporting-model-release-packaging | 9, 10, 11, 12, 13, 14, 15, 16 | P |
| run-log-schema | 2, 3, 11, 15 | |
| run-logger | 8 | |
| runtime-package-execution | 8, 9, 10, 11, 16, 17, 18, 19, 21, 22, 26, 27, 28, 29, 30, 31, 33, 34, 35, 36 | |
| runtime-profile-configuration | 1, 6, 7, 8, 14 | |
| runtime-release-index | 6, 8, 9, 10, 11, 12, 13, 14, 15 | |
| schema-driven-tabular-union | 4 | |
| single-excel-component | — | P |
| sync-parallelization | 4 | |
| vpn-source-access | 7, 9, 10, 11, 12, 13, 17, 18 | |
| vps-adminvpn-session | 3, 4, 5 | |

The other **37** specifications passed strict validation on 1.14.1:

```text
arbor-api-extraction, bootstrap-output-contract,
change-lifecycle-governance, change-table-skill,
column-parity-validation, credential-provider-resolution,
dagster-cli-operations, dagster-home-config,
dax-calculated-column-migration, dax-query-component,
folder-listing-component, headless-sharepoint-auth-setup,
m-translation-planning, managed-runtime-installation,
migrate-pbi-skill, migration-cli-controller,
migration-knowledge-base, onprem-sharepoint-ntlm,
openspec-governance-kit-adoption, optimize-etl-protocol,
pbi-migration-lifecycle-taxonomy, pbi-model-parity-validation,
pbi-model-toolchain, pbix-migration-state, pbix-model-analysis,
pbix-query-migration-planning, perf-optimization-log,
power-query-dependency-graph, project-verification-contract,
remaining-single-excel, reporting-model-powerbi-cutover,
roadmap-workflow-governance, runtime-config-packaging,
sharepoint-online-odata-feed, sharepoint-token-precondition,
sql-extraction, transform-only
```

**Consequence:** Dagster has no demonstrated need to upgrade alongside OSGK. Keeping its qualified 1.8.0 avoids imposing this separate migration. Normal validation passing does not satisfy retained strict gates.

## S7 — Operator burden, cleanup and recommendation

### Measured setup

Single observations, not benchmarks:

| Operation | Time |
|---|---:|
| 1.8.0 lock generation | 25.042 s |
| 1.8.0 installation, initially empty scratch cache | 17.368 s |
| 1.14.1 lock generation | 2.686 s |
| 1.14.1 installation | 23.099 s |
| OSGK launcher-based ordinary preflight | 14.743 s |
| Dagster launcher-based ordinary preflight | 27.461 s |
| OSGK package-aware adapted preflight | 14.380 s |
| Dagster package-aware adapted preflight | 20.514 s |

Shared installation eliminated per-worktree extraction in these tests. It adds shared ownership, provisioning locks, availability and retirement responsibilities.

### Smallest viable recommendation

For this host’s mixed-version use case, **prefer Option 3 for separately governed development**, with:

- One short, private user-owned installation directory per exact version.
- Frozen manifests/locks and private LF attributes.
- The project’s existing compatibility contract as the eventual pin authority—not the prototype’s separate marker.
- One resolver shared by preflight, updater and supported command-tool integration.
- Explicit Node/CLI identity; no invocation-time downloads.
- Fail-closed missing/inconsistent/provisioning states.
- Separately authorized provisioning and repair.
- A supported Pi command-boundary hook; generated upstream commands remain unchanged.

Do not ship an unguarded PATH dispatcher as the guarantee. Do not build a daemon, registry or independent cache service.

Likely file owners, **advice only**:

```text
.openspec-kit/config/openspec-compatibility.json
.openspec-kit/bin/openspec-preflight.mjs
.openspec-kit/bin/osgk-updater.mjs
.openspec-kit/pi/package/extensions/index.ts
.openspec-kit/distribution.txt
.openspec-kit/docs/openspec-integration.md
.openspec-kit/docs/install-or-upgrade.md
```

Shared-runtime support and the **1.14.1 specification migration should remain separable**. Version-neutral planning/Change Execute improvements need not wait for that migration.

### Cleanup verified

- Sole fresh Pi process exited; interrupted npm processes were reaped.
- Exact test-owned generated files were reconciled before cleanup.
- Both disposable linked worktrees were removed with ordinary `git worktree remove`.
- Both disposable branches were deleted with ordinary `git branch -d`.
- Scratch repositories, installations, cache, configuration, authentication copies and logs were removed.
- Scratch root independently verified absent.
- Actual OSGK `main` and inspected Dagster `master` remain clean at their original checkpoints.
- Original global OpenSpec launcher/package hashes and resolution remain unchanged: **1.8.0**.
- Original Pi authentication and model-catalog files remain byte-identical.
- Full prior GitHub report remains unchanged.

**Concurrent-state exception:** other real Dagster worktrees advanced and an upgrade-worktree entry changed during testing. They were not touched. Therefore, I do **not** claim the complete Dagster worktree inventory remained unchanged.

Ordinary harness conversation/tool records remain. Raw scratch logs were deleted as promised; this returned report contains the decisive evidence and complete Dagster strict inventory.

### Evidence coverage

| Claim | Classification |
|---|---|
| F01 host/executable identity | Observed |
| F02 exact installation/provenance | Observed |
| F03 PowerShell/CMD selection and failures | Observed; prototype enforcement |
| F04 actual/fresh agent bare commands | Observed for bounded native Pi; Paseo/Codex unqualified |
| F05 preflight/updater identity | Observed scratch adaptation; full transaction untested |
| F06 worktrees/footprint/startup | Observed ordinary worktrees |
| F07 CLI/generated/task contracts | Observed bounded probes |
| F08 strict validation | Observed complete copied-spec inventories |
| F09 refusal/recovery | Observed prototype; production crash/concurrency guarantees unqualified |
| F10 operator burden | Observed timings; production journey proposed |

**Final disposition:** technically feasible for Windows mixed-version coexistence; **conditional for adoption**, and **not compatible with upgrading unchanged OSGK specifications to 1.14.1 while retaining strict validation**.

## Original assessment handoff (historical)

- **Working mode:** OPERATE
- **Authority evidence:** Owner-approved disposable-test envelope
- **Current workflow / gate:** Windows Option 3 assessment complete; adoption unauthorized
- **Branch:** main
- **Checkpoint / commit:** `8a3b094e0e3bf7c338162622645533850d14a6ce`; clean
- **Next recommended action:** Separately authorize governed planning for shared-runtime support

**Control returned because:** Complete — approved tests, inventory, cleanup and feasibility report finished without real-installation or GitHub mutation.
