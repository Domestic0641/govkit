## 1. Refuse Local change mutation

- [x] 1.1 Change `decidePaseoWorkspaceAdmission` so that a change-relative mutation requested from the current matching Local workspace never returns an admitting outcome; it returns the placement correction onto the same branch and checkpoint — the exact existing Paseo-owned workspace, workspace creation with existing-branch semantics when that workspace is absent and the checkpoint is available, and a preserving blocking result when it is not.

## 2. Add the fail-safe applicability probe

- [x] 2.1 Add the probe to the shared Paseo admission module and expose it on the existing admission command entry point, requiring no Paseo executable, changing no repository, workspace, environment, or Paseo state, always exiting `0`, and returning exactly one of `not-paseo`, `paseo-active`, or `paseo-present-unusable` with the observed Paseo harness environment fields, their absence, mismatch, inheritance, and staleness handling, and the reason for the outcome.
- [x] 2.2 Derive the admission decision’s applicability input from the probe so that “outer harness” is self-detected instead of asserted by the caller.

## 3. Gate ordinary preflight

- [x] 3.1 Make ordinary existing-change and bootstrap preflight report the probe outcome. When Paseo evidence is present and the admitted placement does not hold for the exact change, branch, checkpoint, and workspace, preflight stops before the governed OpenSpec mutation and reports the exact placement correction when one qualified workspace exists. Bootstrap applies the same admitted-placement requirement to the proposed change branch before the scaffold, a `not-paseo` result still continues unchanged, and the gate still adds no required placement argument and no persisted admission record.

## 4. Update governing guidance

- [x] 4.1 Make the admission step unconditional in `.openspec-kit/templates/agents-block.md` and in the installed managed block in root `AGENTS.md`, naming ordinary preflight as the tripwire.
- [x] 4.2 State the Local refusal, the probe contract, the admitted-placement gate, and its fail-safe polarity in `.openspec-kit/standards/harness-workspaces.md`.
- [x] 4.3 Update `.openspec-kit/docs/governed-git-lineage.md` for self-detected applicability and the stopped-run report, and add the preflight reference statement in `.openspec-kit/docs/openspec-integration.md`.
- [x] 4.4 Record the new Paseo applicability concern and reconsideration condition in the `openspec-preflight` entry of `docs/testing.md`.

## 5. Prove the behavior

- [x] 5.1 Extend `tests/governed-publication-policy.test.mjs` with the Local current-match refusal, both correction states, and the three probe outcomes, including the no-side-effect and always-exit-`0` properties.
- [x] 5.2 Extend `tests/openspec-preflight.test.mjs` with fixtures proving that preflight stops with Paseo evidence and no admitted placement, stops on a mismatched branch or checkpoint or an unavailable qualified checkpoint, reports the exact correction, continues on a matching placement, stops a Paseo-hosted bootstrap from the Local checkout before the scaffold, continues a bootstrap from the qualified Paseo workspace, and continues on `not-paseo`.
- [x] 5.3 Run the focused `governed-publication-policy`, `distribution-boundary`, and `documentation-target-review` suites and the `openspec-preflight` integration suite, with their existing cases unmodified, and record the results.
- [x] 5.4 On a native Windows host, verify the corrected preflight through the standard npm `openspec.cmd` launcher and repeat the disposable Local-refusal and admitted-workspace continuation journey without substituting a Linux compatibility layer.

## 6. Prepare delivery evidence

- [x] 6.1 In a bounded disposable project on the tested Linux host, run one Paseo-hosted initiation from a clean start and record the probe outcome, admitted placement, workspace identity, branch, checkpoint, whether the Local checkout moved, and the stopped-run result, including the pre-scaffold stop.
- [x] 6.2 Record the exact commands, observations, results, relevant paths, and limitations for Automated Evidence 1–5 in the change’s evidence record.
- [x] 6.3 Bind Automated Evidence 6 to the exact reviewed correction checkpoint by recording the qualified transfer method and verifying the source commit and relevant Kit payload hashes on Windows, then record the native Windows version, Paseo and provider context, resolved OpenSpec launcher, exact commands and structured results, Local/workspace Git state, scaffold location, cleanup, and limitations.

## 7. Validate the delivery

- [x] 7.1 Run `openspec validate prevent-paseo-change-mutation-in-the-local-checkout --strict`, focused link and structure checks, and `git diff --check`.

## 8. Correct launcher discovery and reconstruction sequencing

- [x] 8.1 Resolve the Paseo launcher by validating and preferring `PASEO_CLI`, falling back to `paseo` on `PATH` only when the variable is absent, and use the resolved launcher for every Paseo invocation without hard-coded installation paths or environment rewriting.
- [x] 8.2 Move change-relative OpenSpec inspection after destination workspace creation and verification so a change absent from Local can still use the qualified existing branch.
- [x] 8.3 Support reconstruction from an exact qualified same-named published branch by establishing its local ref at the verified checkpoint when needed; preserve ambiguity, divergence, unavailable publication, and non-default publishing-remote semantics.
- [x] 8.4 Distinguish degraded or failed daemon status from definitive provider absence, preserve the original diagnostic, permit at most one bounded retry, and continue to fail closed when capability evidence remains unavailable.

## 9. Replace automatic provider transfer with manual handoff

- [x] 9.1 Remove OSGK-managed replacement-agent start, resume, provider/model/reasoning selection, wait, and monitoring from workspace creation and reuse for both Codex and Pi on every platform.
- [x] 9.2 Return a copyable fresh-session handoff only after verifying workspace id and path, repository identity, branch, checkpoint, cleanliness, next lifecycle action, authority, remaining decisions, and continuation prompt.
- [x] 9.3 Require the manually opened continuation to rerun admission and applicable preflight, and block ambiguous multiple active agents instead of selecting or supervising one.

## 10. Prove the corrected Windows and transfer behavior

- [x] 10.1 Extend focused tests for valid, absent, and invalid `PASEO_CLI`; `PATH` fallback; Windows `.cmd` invocation; post-placement OpenSpec inspection; published-only branch reconstruction; degraded status; and manual handoff with no provider launch or monitoring.
- [x] 10.2 Repeat the native Windows journey from task 5.4 at the final reviewed checkpoint and record all task 6.3 provenance plus the manual-handoff result, including that no replacement agent was created and Local remained clean.


## 11. Retain completed Paseo workspaces by default

- [x] 11.1 Separate archive safety from archive authority in `assessPaseoArchive()`: retain on failed guards, retain and request an owner decision when guards pass without exact Direction, and permit archive only for the exact directed workspace after fresh qualification.
- [x] 11.2 Update Change Complete, the harness workspace standard, governed Git lineage guidance, Operations cleanup wording, and the affected `docs/testing.md` test-group entry so OpenSpec archival remains ordinary completion work while the Paseo workspace and backing worktree are retained by default.
- [x] 11.3 Add the later explicit archive route, including exact workspace identity, worktree/session consequence disclosure, fresh safety qualification, Paseo archive, inactive/worktree/history verification, and remaining eligible merged-branch cleanup.
- [x] 11.4 Add focused regression coverage for safe retention without Direction, exact directed archival, every existing failed-guard class, later retained-workspace cleanup, and OpenSpec archive independence; directly inspect owner-facing guidance rather than using prose-token assertions.
- [x] 11.5 Replace aggregate Paseo status admission evidence with same-launcher, explicit-target public `ls --json` daemon-RPC evidence and `provider ls --json` provider-availability evidence; observe CLI version separately, retain absent daemon version as a compatibility warning, fail closed for every unreliable or inconsistent result, remove degraded provider reuse, and add full-path regressions proving aggregate status and private modules are not invoked.
- [x] 11.6 Record focused evidence, rerun strict validation and archive applicability, and prepare Human Acceptance 2 for the owner-visible retention and archive-consequence experience.
