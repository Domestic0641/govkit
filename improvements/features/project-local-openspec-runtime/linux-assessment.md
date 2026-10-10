# Linux feasibility assessment — project-local OpenSpec

## Conclusion

**CONDITIONAL for the project-local runtime; NO-GO FOR NOW for treating a combined 1.14.1 upgrade as a small, ready transition.**

OpenSpec 1.14.1 installed and ran as a pinned local npm package on this Ubuntu ARM64 host without global OpenSpec available through the test PATH. A noninteractive child shell resolved the same local package. The tested CLI and bootstrap contracts worked. These results support the package and process-scoped resolution approach under the tested conditions, not complete OSGK installer or real-agent integration.

The version upgrade has a substantial compatibility consequence: the actual 1.14.1 validator failed strict validation for every one of the 21 copied canonical specification files, reporting 249 long-description warnings and two placeholder-purpose warnings. Existing 1.8.0 passed both normal and strict validation on the same copied set. No specification was rewritten. Do not weaken strict validation or promise a small migration from these results.

Keep the current global 1.8.0 pin until a compatible transition is separately approved and delivered. The initial assessment recommended keeping the proposed planning and Change Execute improvements version-neutral. The owner subsequently directed preservation of a more specific recommendation: prioritize the compatible upgrade and the specification cleanup rather than defer them indefinitely, because continued authoring can increase the debt. Whether upgrade delivery precedes those workflow improvements remains conditional on Windows evidence and a qualified migration plan. This changes the advisory priority, not the runtime, approved implementation scope or test findings.

## Provenance, host and authority

- Assessment date: 2026-10-10.
- This assessment was performed by the same governed receiver that captured the packet. It is not an independent second-agent assessment or cross-host assurance.
- Packet inspected: `Domestic0641/openspec-governance-kit` at `94692225da2f0275575db6ff0c292de10514a7f0`.
- Canonical implementation and copied-spec baseline: `a78eeff78fee987cce610a730775bcf48774a460`, parent of the two packet-only commits.
- External advisor's historical source checkpoint: `b62412d08a1814bde9fa20f4359113f9c8baa2c0`; it was not the scratch fixture's implementation baseline.
- Source primary checkout observed at `175e4f9b55d1900a252839106d860da621e6115f`; no test ran against or modified it.
- Host: Ubuntu 24.04.5 LTS, kernel `6.17.0-1020-oracle`, `aarch64`, glibc 2.39, Bash. Presiding context: Pi through Paseo, started in the source primary checkout.
- Observed versions: Node `22.23.3`, npm `10.9.7`, Git `2.43.0`, existing user-global OpenSpec `1.8.0`. Version commands exited 0.
- Sanitized executable identities: Node `<HOME>/.local/share/node-runtime/bin/node`; npm `<HOME>/.local/share/node-runtime/lib/node_modules/npm/bin/npm-cli.js`; Git `/usr/bin/git`; global OpenSpec `<HOME>/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js`.
- The owner requested the Linux assessment and separately approved the disclosed disposable test envelope. This authorized only scratch writes, exact-package downloads, disposable fixtures and test-owned cleanup, with a 20-minute limit. It did not authorize implementation, actual agent dispatch, real worktree changes or publication.
- The tests are exploratory feasibility evidence. No predeclared comparative reliability experiment or general performance claim is made.

## Evidence and reproduction

[Detailed sanitized evidence](linux-assessment-evidence.json) preserves all 45 command records, exit statuses, timings and output, the generated workflow inventory, field checks, complete frozen npm lock data and the two fixture scripts. It also retains unsuccessful probes and their limitations.

`<SCRATCH>`, `<PACKET_WORKTREE>` and `<HOME>` are sanitized path placeholders, not literal runnable paths. Reproduction must bind them to a newly approved disposable root, a qualified read-only packet checkout and the assessor's actual executable location. Do not execute the scripts against a real project or assume this report grants test authority.

The test environment gave subprocesses a scratch HOME, XDG configuration/cache directories and npm configuration/cache paths. Its PATH contained scratch Node plus `/usr/bin:/bin`, excluding the user-global OpenSpec launcher. Local-bare-command checks prepended only the scratch tooling `.bin` directory. Git system/global configuration was excluded. Telemetry/update notification environment switches were disabled; npm scripts, audit and funding output were disabled. No login shell, persistent PATH edit or credential transfer was used.

Key commands, with the above scoped environment:

```sh
node <npm-cli> install --ignore-scripts --no-audit --no-fund
node <npm-cli> ci --ignore-scripts --no-audit --no-fund --offline
node <SCRATCH>/tooling/node_modules/@fission-ai/openspec/bin/openspec.js --version
openspec doctor --json
openspec status --change runtime-smoke --json
openspec instructions apply --change runtime-smoke --json
openspec instructions archive --change runtime-smoke --json
openspec validate runtime-smoke --strict --json
openspec archive runtime-smoke --json --yes
openspec validate --specs --json
openspec validate --specs --strict --json
```

These bare examples require the explicit scratch-local PATH; no `npx`, `npm exec`, implicit installation or `latest` package request was used.

The scratch manifest pinned `@fission-ai/openspec` to exactly `1.14.1`; its package-lock recorded 71 package entries, including the root, and installed 70 dependencies. The top-level npm package tarball was `https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.14.1.tgz`, with integrity `sha512-IU9ggB7UYMDU47S0R59NH2ngJp+CK2X/r1B8+QU2Fm8LLBPFatQRO1Ia7B8nO3FHbTE7xRXAIs9NcuUF8Beeag==`. Lock-file SHA-256: `e4e569dce6b91d4511fb2ccd6dd283ef87112707d177c4708a3e7068c1b26c68`. npm performed its ordinary lock/integrity handling; no separate signature or supply-chain audit was performed.

## F01–F10 results

| ID | Status | Actual evidence and remaining limitation |
| --- | --- | --- |
| F01 | Observed on host | Versions and sanitized executable identities above. Node 22.23.3 satisfies the package's `>=20.19.0` declaration and the inspected direct dependencies' requirements. This is one ARM64 host, not all Linux distributions or Node versions. |
| F02 | Observed on host | Exact install exited 0 in 4.298 s; direct local version exited 0 and reported 1.14.1. Warm offline locked `npm ci` exited 0 in 1.237 s. Install used `--ignore-scripts`; the published CLI still ran. |
| F03 | Observed on host, limited | Before local PATH setup, `command -v openspec` exited 127. With scratch `.bin` prepended, the launcher resolved by `readlink -f` to the installed 1.14.1 package and reported 1.14.1. Direct Node and noninteractive shell calls worked in a path containing spaces. No continuous actual-agent binding was tested. |
| F04 | Observed on host, limited | Generated skills retain bare `openspec` instructions. Initial custom-profile init with no configured workflow selection produced no skills; a default update produced six. After copying OSGK's exact tracked generation configuration into scratch XDG config, update exited 0 and produced all ten selected skills. A noninteractive child shell's bare command used the local package. No fresh Codex/Pi/Paseo agent was launched; this is subprocess proof, not real-agent integration. |
| F05 | Observed on host / source-supported only | Unmodified copied Kit preflight correctly refused 1.14.1 with `version_mismatch`. Changing only the required version in a scratch copy and explicitly selecting the local executable yielded bootstrap `ok: true` in 2.028 s. Kit updater source still resolves from PATH and starts fresh worktrees; its real install/upgrade transaction was not executed. Local selection and generation configuration need a coherent managed design. |
| F06 | Observed on host, limited | Scratch worktree creation took 0.018 s. The fresh worktree lacked `node_modules` and bare OpenSpec, as expected. Explicit access to one scratch-shared installed runtime passed Doctor for fresh and resumed calls, each 0.199 s. This demonstrates explicit reuse, not an implemented project-owned shared-runtime policy. Per-worktree installation, concurrent provisioning, lifecycle transfer and offline first use remain unqualified. |
| F07 | Observed on host, limited | Doctor, schemas, templates, Status, Apply, archive instructions and scratch archive exited 0. Nested tasks reported total 3/complete 1/remaining 2, with `sourcePath` and lines 5, 6, 7; after marking scratch tasks complete, state became `all_done`, total 3/complete 3. `skip_specs: true` was recognized, and scratch archive reported `specsUpdated: false`. Critical configured fields were present in all six inspected structured outputs. Full change-relative OSGK preflight, delta applicability, negative `skip_specs` and malformed/missing-artifact cases were not exhaustively tested. |
| F08 | Observed on host | Copied canonical specs: 1.8.0 normal and strict each exited 0, 21 passed/0 failed. 1.14.1 normal exited 0, 21 passed/0 failed with warnings; strict exited 1, 0 passed/21 failed. Both 1.14.1 runs reported exactly 249 long-description warnings and two purpose-placeholder warnings, with no reported errors. The earlier text screen independently matched the 249 count, but the validator outputs—not the screen—are the result. Remediation is not demonstrated to be bounded. |
| F09 | Observed on host, partial | Missing direct CLI failed `MODULE_NOT_FOUND`; missing scoped bare command failed 127; copied preflight without a local executable failed `command_missing`; wrong version failed `version_mismatch`; offline empty-cache installation failed `ENOTCACHED`; a lock recording 1.8.0 against an exact 1.14.1 manifest failed `EUSAGE`. Restoring the frozen lock with populated scratch cache succeeded offline in 1.306 s; recovered version reported 1.14.1. No real interrupted install, corrupt tarball, concurrent writer, tampered executable or deliberate PATH-shadow scenario was tested. |
| F10 | Observed on host / proposed | One initial install took 4.298 s; locked warm reinstall 1.237 s; direct version 0.068 s; generated bare Status 0.332 s. The installed tree occupied approximately 18 MiB and scratch npm cache 28 MiB. These are single-run observations, not an onboarding budget or comparative benchmark. Actual normal agent startup, application installation and maintenance burden remain unmeasured. |

## Compatibility, adaptation and blockers

- **Compatible within tested conditions:** npm exact pin and frozen lock; published CLI with scripts disabled; direct Linux Node invocation; scoped bare command; paths with spaces; schema/templates; core structured output fields; nested tasks; scratch `skip_specs` archive; explicit runtime reuse across a scratch worktree.
- **Adaptation required:** one managed executable-selection contract across installer, preflight and generated skills; isolated generation configuration populated from the tracked OSGK selection; ignored local install restoration; a declared ownership/concurrency/recovery rule for any worktree reuse; regeneration and shape qualification against the new version; accurate Node prerequisites and operator documentation.
- **Current upgrade blocker:** broad strict-validator warning impact across all canonical specification files. This cannot be called a small compatibility cleanup without a separately qualified, meaning-preserving remediation plan.
- **Remaining proof:** real noninteractive agent invocation inheriting the selected local package; actual installer transaction in an authorized disposable analogue; supported Windows evidence; necessary partial-failure/concurrency checks; whether the operator burden is acceptable.

## Preferred smallest viable route and file owners

Investigate an OSGK-owned tooling manifest/lock under a small managed tooling path, with untracked installed dependencies. Select the verified package explicitly for preflight/updater and scope the local `.bin` route to the actual agent process tree. Fail before work when the package is absent or inconsistent; do not silently fall back globally or download packages during ordinary task execution. A manifest alone is insufficient.

The fresh-worktree experiment suggests that explicit reuse can avoid reinstalling on every CLI command. It does not choose where a project-owned reusable installation lives or settle its concurrency, lifetime, cleanup or provenance. Compare that narrow reuse route against per-worktree locked installation before adopting either. Do not add a daemon, registry, vendored dependency tree or user-global version manager without demonstrated need.

Likely separately approved implementation owners:

- `.openspec-kit/config/openspec-compatibility.json`: selected version and structured/generation contracts.
- `.openspec-kit/bin/openspec-preflight.mjs`: local executable selection, exact identity and refusal/recovery messages.
- `.openspec-kit/bin/osgk-updater.mjs`: provisioning order in its isolated transaction and matching executable/configuration selection.
- Managed tooling manifest, lock and ignored installation path; `.openspec-kit/distribution.txt` and release checks: distributed content and provenance.
- Tracked generation configuration and upstream-generated skills: reproducible generation, never hand-edit generated output.
- Installation/integration guidance: prerequisites, project setup, worktree reuse, offline constraints and recovery.
- Existing focused tests: local selection, regeneration, worktree cost and bounded failures.
- Canonical specification owners: any change to the accepted global-only runtime contract or deliberate strict-warning remediation must follow its own governed planning and approval; never trim accepted text merely to make this test pass.

## Corrections to the advisory premise

Both inspected upstream versions, 1.8.0 and 1.14.1, declare Node `>=20.19.0`. The source guidance's broad Node 20+ wording is therefore not solely a new upgrade issue.

The canonical `openspec/config.yaml` at the assessment baseline contains no active `rules.tasks` bridge; only commented examples. The external packet's possible bridge retirement is context-dependent, not an established mutation in this repository.

Local package isolation does not automatically isolate OpenSpec's generation preferences. The scratch custom-profile result and subsequent tracked-profile generation show why runtime identity and workflow configuration must be qualified together.

## Upstream migration guidance and owner disposition

After the smoke tests, the receiver inspected [OpenSpec 1.14.1 release notes](https://github.com/Fission-AI/OpenSpec/releases/tag/v1.14.1), [Issue #1976](https://github.com/Fission-AI/OpenSpec/issues/1976), [PR #1978](https://github.com/Fission-AI/OpenSpec/pull/1978), [PR #2020](https://github.com/Fission-AI/OpenSpec/pull/2020) and the [1.14.1 spec-driven schema](https://github.com/Fission-AI/OpenSpec/blob/v1.14.1/schemas/spec-driven/schema.yaml), accessed 2026-10-10. These primary sources explain the reason, compatibility consequence and supported repair; they are not additional host tests.

The 500-character recommendation predates the upgrade. PR #1978 exposed the limit in authoring guidance while retaining INFO severity. PR #2020 changed it to WARNING and explicitly warned that existing projects would newly fail strict validation. Normal validation and archive remain non-strict. Main specifications and new ADDED requirements are checked; MODIFIED descriptions are not length-checked in the change itself. Length uses JavaScript UTF-16 units, not necessarily visible-character count. The upstream guidance describes no automatic migration or grandfathering.

For a new requirement, state one behavior and move examples/edge cases into scenarios. For an existing long requirement, only in an owner-requested change for that purpose: retain its MODIFIED header and every existing scenario, shorten the description to one behavior without changing meaning, and preserve extracted behaviors in ADDED requirements with their own scenarios. Do not casually trim an existing MODIFIED block to satisfy the length hint. Upstream reports an end-to-end test of the documented split through strict validation, archive and subsequent main-spec validation.

A concrete local example is `openspec/specs/change-completion/spec.md`, requirement `Exact-version completion inputs`: its description is 580 characters in this ASCII text. It combines qualified runtime/input selection, incomplete nested-task handling, skipped-specification handling and the prohibition on contextual guidance waiving governing safeguards. Splitting these obligations is not permission to delete any of them. The threshold concerns a requirement description before its first scenario, not the whole document or scenario detail.

The owner challenged treating documentation debt as a reason to defer the upgrade, pointed out that consumer projects are also affected, and proposed an agent revision followed by a check that meaning was unchanged. The receiver recommends preserving that approach, and the owner's direction to record it confirms it as advisory packet meaning:

1. Prioritize preventing new oversized descriptions and addressing existing debt; a compatible upgrade is worth pursuing, not rejected by the strict findings.
2. Plan one bounded agent pass to split descriptions, preserving every obligation, condition, exception and existing scenario. Add scenarios for extracted requirements. Do not change behavior or unrelated wording, and do not require 249 separate owner decisions for mechanical work already covered by the bounded approval.
3. Review each original-to-revised requirement mapping for lost, weakened or added meaning, then run strict validation and the normal delta/archive-applicability checks. Structural validation does not replace semantic comparison. Stop only for actual ambiguity or a material scope/meaning change.
4. This is specification-maintenance planning, not an assertion of application behavior change. Mistakes can still change the behavioral contract; careful meaning review remains necessary.
5. Include OSGK-enabled consumer projects in the eventual upgrade design. They can encounter the same strict failure when their selected runtime advances, but the 249 findings measure only the OSGK source specification set. Source cleanup does not automatically migrate consumer specifications. Qualify target-owned inspection, repair, approvals and recovery instead of silently rewriting user projects.
6. Keep Linux real-agent/installer integration and Windows feasibility as explicit remaining dependencies. Do not turn this advisory recommendation into an implementation, runtime upgrade or consumer-mutation permission.

## Effects, residual evidence and next decision

Only the approved scratch root was written. Tests downloaded the pinned npm package and locked transitive dependencies, generated scratch skills, created scratch Git history and one linked scratch worktree, copied public canonical specs, modified only copied configuration, and wrote command/evidence records. The existing 1.8.0 CLI was invoked directly only against the copied specs with scratch HOME/config; it was not installed or upgraded. No live model/agent/service or remote branch was affected.

After results were inspected, downloaded packages, caches and disposable repository/worktree fixtures were removed. Only the sanitized assessment and detailed evidence files remain in the test-owned `results/` directory pending exact repository capture approval. Repository capture and any later push remain separate decisions. The real source and packet checkouts were verified clean and the global command still reports 1.8.0.

The owner directed preservation of this report, the detailed evidence and the bounded agent-revision/meaning-review recommendation in the existing advisory packet. The next evidence is the independent Windows assessment; then settle the remaining integration and migration decisions through the owning governed route. Do not initiate implementation from this report.
