# Evidence comparison and remaining decision-changing proof

This is the advisor’s cross-host reconciliation, not a new experiment or a substitute for the original reports. Read the full E04–E09 sources at the [registered checkpoint](../sources/source-register.md). The report labels are not identical: for example, Linux S4 covers integration, while Windows S4 covers worktrees. Compare the underlying claim, not merely the number.

## 1. Provenance and strength

OSGK main used for this package is `917d9bff1b6d41b64475a080bb8d38a6d34ed7db`. It includes the Linux follow-up commit `8a3b094e0e3bf7c338162622645533850d14a6ce` and the Windows follow-up intake merged by PR #107. The original improvement merged as PR #106 at `8dcc6d7d5809756667450a8fa915538cb272ce66`.

The reports’ test baselines differ from their publication parents. Preserve each report’s exact provenance rather than describing the current main as the tested implementation. The original host comparison used the accepted OSGK source baseline `a78eeff78fee987cce610a730775bcf48774a460`; later prototypes used qualified copies and report-specific overrides. The Windows Dagster inventory used `22d3dd262cc8f050430e3825a95325e1f237ce4a`.

E06 preserves the original Windows PR #106 comment `6099071900` verbatim. Its UTF-8 length is recorded as 16,594 bytes and its historical SHA-256 as `379404ff04c3fdaf4c153616efa9fb1cc441f46dc0bc270a229ca032bf8b73ff`. E09 contains recovered source evidence and explicit gaps, not a complete recreation of deleted logs.

The source register identifies every canonical improvement file and its Git blob SHA. Those sources remain in the repository rather than being recopied into this ZIP. New support here does not supersede their evidence meaning or prior approvals. If an Issue/PR discussion is used as the receiving locator, fetch its complete body and all comment pages and qualify later addenda separately.

## 2. Original F01–F10 comparison

| Claim | Linux source evidence | Windows source evidence | Safe conclusion |
|---|---|---|---|
| F01 host/version | Ubuntu ARM64; Node 22 / npm 10; existing global 1.8.0 | Windows Server 2016 x64; Node 24 / npm 11; existing global 1.8.0 | Both hosts had usable prerequisites in the recorded environment; not every OS/runtime qualified |
| F02 pinned installation | Exact candidate install and offline locked restore; full initial lock retained | Exact1.8.0 and1.14.1 installs, frozen locks, published CLI with scripts disabled | Local package feasibility established; not full supply-chain attestation |
| F03 local selection/no fallback | Local path/direct Node and child shell; limited negative cases | PowerShell/CMD, guarded launcher and explicit shadow/fallback cases | Explicit selection works; PATH alone is not a guarantee |
| F04 generated commands | Ten intended skills only after isolated tracked profile; no new session | Ten skills per version; actual current tool calls; initial fresh session untested | Runtime identity and generation configuration are separate |
| F05 preflight/updater | Scratch version override/bootstrap success; no full transaction | Scratch ordinary/bootstrap success; updater-equivalent generation; identity unknown behind launcher | Integration seams identified, not shipping installer proof |
| F06 worktrees | Explicit external runtime reuse; no per-worktree install design | Fresh worktree provisioning and reuse; CRLF lock issue | Package availability in new worktrees must be designed |
| F07 CLI/task behaviour | Core structured outputs, nested tasks and scratch skip-specs archive | Core outputs, blocked case and scratch delta archive | Native mechanics remain usable under tested conditions |
| F08 strict validation | Same21-spec source:1.8.0 pass,1.14.1 strict fail | Same result independently reported | Migration is necessary under retained strict gates |
| F09 recovery | Wrong/missing package and offline/lock failure; no actual interruption | Corrected interrupted-install test and pinned recovery | Reuse evidence proportionately; no claim of complete crash-safe provisioning |
| F10 burden | Short setup/warm calls, single-run timings | Fresh-worktree setup materially slower than warm reuse | No benchmark or proof of total maintenance savings |

## 3. Shared-version follow-up comparison

| Capability | Linux | Windows | Remaining limitation |
|---|---|---|---|
| Two exact installations outside checkouts | S1 observed | S1 observed | No live product deployment implied |
| Selection using project/cwd | S2, two roots/worktrees and changed cwd | S2, controlled PowerShell/CMD/Git Bash | Windows prototype used an approved-root/pin fixture; production must use current kit contract |
| Actual current tool execution | S3 observed with explicit prelude | S3 observed with prepared supported route | Prepared calls are not universal automatic startup |
| Fresh-agent automatic selection | Not tested/UNVERIFIED | One fresh native Pi 0.84.4 session; seven calls, zero tool errors | Explicit prototype extension, not released OSGK, fresh managed Paseo, Codex or every PowerShell tool |
| Actual package-aware preflight | Explicit absolute CLI reports correct identity | Scratch shared-resolver adaptation reports correct identity | No full production integration; dispatcher alone reports unknown |
| Installer/updater consistency | Exported resolver/run path exercised | Equivalent update and selected CLI exercised | Full installation/upgrade transaction untested |
| Worktree reuse/concurrent readers | S5 succeeds without local package copies | S4 succeeds without local copies | Ordinary disposable worktrees, not all managed transfer/lifecycle cases |
| Refusal | Missing root/pin/version refuses even with global 1.8.0 available | Missing/inconsistent/provisioning cases refuse when guard selected | Must prove the supported boundary actually selected the guard |
| Provisioning interruption/concurrency | Prior recovery evidence only; new writers untested | Corrected actual interruption, exclusive marker, second writer EEXIST, other version usable | No production atomic activation, stale-marker or retirement guarantee |
| Strict inventory | Earlier OSGK result reused | Fresh complete OSGK and Dagster copied-spec inventory | Original bulk JSON from follow-up deleted; report/retained results have stated provenance |

## 4. Windows findings that must not be reduced to a verdict

- A PowerShell `openspec` function returned `SHADOW`; a Bash function returned `BASH_SHADOW`; CMD cwd lookup returned `CMD_CWD_SHADOW` when its protective setting was absent. With no prepared selector or a missing dispatcher directory, the real global 1.8.0 was selected. Explicit guarded invocation succeeded despite a CMD cwd shadow. This demonstrates the limits of PATH-only selection.
- Once selected, the guard refused missing package/CLI, changed version/bytes, lock mismatch, unsupported pin, unresolved/nested unapproved project and provisioning states. Prototype exit 70 is evidence, not a required future public error code. Linux used exit 64 for comparable failures.
- The current OSGK restricted `.cmd` serializer handled its supported simple probes and rejected unsafe/arbitrary tokens, including `.` in the tested input grammar. `init . --tools codex` should not be forced through that path; direct Node argv for the actual JavaScript CLI is the suggested narrow approach. Do not broaden a shell parser unnecessarily.
- Lockfile LF versus CRLF produced different byte hashes despite equivalent JSON. Private `package-lock.json text eol=lf` attributes restored exact bytes without global Git changes. The identity policy must declare what it hashes and preserve those inputs.
- Existing preflight through a junction returned exit 0 and empty stdout/stderr. That is not admission. A complete structured success is required. Canonical path invocation and an explicitly selected actual package worked; a broad alias-cleanup project is not automatically part of this roadmap.
- Passing preflight through a launcher reported `packageIdentity: "unknown"`; a small prototype resolving the real CLI allowed correct package provenance. Checking dispatcher path stability is not checking the selected package.
- The first timed interruption occurred before npm removed the old CLI and was not valid partial-install-refusal evidence. The corrected test waited for disappearance, interrupted npm, observed refusal, blocked a second writer and recovered the pinned installation. Preserve both attempts honestly.
- Shared-version readers succeeded concurrently. Shared retirement, deleting while in use, stale writer recovery and atomic publication were not fully qualified. Retaining old immutable generations and explicit later cleanup is a credible simpler baseline than implementing a general manager.
- The sole fresh session used a guarded native Bash tool and seven exact probe commands. It proves the API route can support automatic selection, not all ordinary future shell commands or every harness.
- Some real Dagster worktrees advanced because of unrelated concurrent activity. The assessor did not touch them and did not claim the complete worktree inventory remained unchanged. Global OpenSpec and real auth/model configuration were reported unchanged; scratch state was removed.

## 5. Linux findings that must remain visible

Linux selected by invocation cwd rather than only startup cwd, reused external runtimes across two fresh/resumed worktrees and ran simultaneous Status calls. Missing inputs refused without fallback. Current Pi tool calls required a manually sourced scratch prelude; without it, the host still resolved global 1.8.0. No fresh agent was authorized or launched.

The existing OSGK native Bash override uses `createBashTool` with its own spawn hook, so configuring `shellCommandPrefix` alone cannot be assumed to work. Custom tools and explicit `pi.exec` are not automatically covered. Shared installation needs a deliberately private directory; the observed user-data parent was group-writable, so the parent name alone did not establish privacy. No same-user adversary or full concurrent provisioning qualification was performed.

The follow-up’s sanitized report is retained. The original E05 JSON supplies the earlier F01–F10 records, not a complete later shared-selector event stream. Do not reconstruct missing data and call it historical proof.

## 6. Dated strict-validation result

| Project | Specs | 1.8.0 strict passed | 1.14.1 strict passed/failed | Candidate warnings |
|---|---:|---:|---:|---|
| OSGK |21|21|0 /21|249 long descriptions;2 placeholder purposes|
| Dagster |64|64|37 /27|115 long descriptions;3 placeholder purposes|

Normal validation passed on both compared project sets; no validator errors were reported. Warnings fail retained strict gates. This is a governance/specification compatibility risk, not evidence that the Dagster ETL application itself crashed after an upgrade. No live Dagster version switch occurred.

Historical OSGK purposes: `governed-review`, `openspec-runtime-integration`.

Historical Dagster failure inventory from E08 (numbers are zero-based validator requirement indexes, not line numbers; P marks a placeholder purpose):

| Capability | Requirement indexes | Purpose |
|---|---|---|
|agent-guidance-layout|0||
|auth-prerequisite-orchestration|3,5,6,8,13,15||
|bootstrap-user-setup|18||
|canonical-data-recovery|0,1||
|canonical-publication-admission|1,2,4,6|P|
|dax-concurrent-extraction|4||
|dg-launch-entrypoint|0||
|env-source-availability|2,9||
|envelope-discovery|5,6||
|etl-run-completion-signaling|2||
|file-resolver-sharepoint|2,14,17,18||
|managed-runtime-source-admission|1,2,3,4,5,6,8||
|pbi-refresh-bootstrap|16,18,19,20,21,22,23,24||
|profile-aware-snapshot-dependencies|3,6,9||
|release-selection-and-promotion|0,1,2,3,5,6,7||
|reporting-consumer-compatibility|0,5,6,7,8||
|reporting-model-release-packaging|9,10,11,12,13,14,15,16|P|
|run-log-schema|2,3,11,15||
|run-logger|8||
|runtime-package-execution|8,9,10,11,16,17,18,19,21,22,26,27,28,29,30,31,33,34,35,36||
|runtime-profile-configuration|1,6,7,8,14||
|runtime-release-index|6,8,9,10,11,12,13,14,15||
|schema-driven-tabular-union|4||
|single-excel-component|—|P|
|sync-parallelization|4||
|vpn-source-access|7,9,10,11,12,13,17,18||
|vps-adminvpn-session|3,4,5||

This table preserves reported evidence for later consumer planning. Do not turn it into an authorized Dagster task ledger or assume it remains current after new changes.

## 7. Costs, not universal performance claims

Linux follow-up reported version-directory installs of about 1.79 s / 1.47 s, warm selected version calls about 0.41 s / 0.11 s for 1.8.0 / 1.14.1, and roughly 17–18 MiB per runtime. The later install reused a cache, so this is not a paired cold-cache comparison. Windows reported shared runtime installation about 17.37 s / 23.10 s and reused guarded calls about 1.13 s / 0.41 s for old/candidate versions. Its prior per-worktree provisioning observation was about 19.1 s. These are single observations on different hosts and arrangements, not a benchmark or a formal value threshold.

Shared storage demonstrably avoids package extraction per worktree. It does not by itself prove that selector/provisioning maintenance is cheaper overall. Use a practical owner-visible acceptance check, not an invented performance gate.

## 8. Remaining proof and where it belongs

| Unknown | Smallest faithful check | Owner/item | Consequence if contradicted |
|---|---|---|---|
|Fresh supported Linux agent selection|Actual intended extension route; version/Status/Apply without manual prelude|Item 1 delivery|Reopen command integration, not all package feasibility|
|Production-intended Windows/Paseo route|Fresh supported route with candidate actual source and retained Governance context|Item 1 delivery|Narrow support or revise integration before claiming it|
|Complete installer transaction|One disposable real transaction with exact incoming contract and recovery result|Item 1; repeat changed version claims in3|Revise setup/selection ordering, not adopt a scratch stand-in|
|Old-kit/1.8.0 safety after host extension change|Faithful older-consumer fixture and current identity check; live effect only if authorized|Item 1/3|Hold activation; do not change Dagster silently|
|Installed generation integrity/concurrent setup|Missing/incomplete/conflicting generation; another version stays usable|Item 1|Keep provisioning bounded and revise unsafe publication/recovery|
|Semantic migration correctness|Small representative split plus source-to-result obligation review and strict projected-spec checks|Item 2|Rework only affected meaning; never weaken gates|
|New upstream exact compatibility|Generated profile, structured output and real operator path against actual candidate|Item 3|Hold candidate adoption; preserve1.8.0|
|Planning wording changes behaviour|Representative actual generated plans, including simple no-extra-ceremony case|Item 4|Adjust minimal instructions rather than add machinery|
|Apply supervisor really continues appropriately|Recoverable failure and genuine stop through composed skill|Item 5|Reopen composition contract, not bypass upstream state|

The new roadmap must not require another broad F01–F10 or S1–S7 feasibility round. These remaining tests belong to their approved implementation plans. Until those plans and effect envelopes are qualified, no installation, model/agent dispatch, production operation or publication is authorized.
