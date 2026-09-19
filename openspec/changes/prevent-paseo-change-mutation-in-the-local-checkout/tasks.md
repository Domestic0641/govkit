## 1. Refuse Local change mutation

- [ ] 1.1 Change `decidePaseoWorkspaceAdmission` so that a change-relative mutation requested from the current matching Local workspace never returns an admitting outcome; it returns the placement correction onto the same branch and checkpoint — the exact existing Paseo-owned workspace, workspace creation with existing-branch semantics when that workspace is absent and the checkpoint is available, and a preserving blocking result when it is not.

## 2. Add the fail-safe applicability probe

- [ ] 2.1 Add the probe to the shared Paseo admission module and expose it on the existing admission command entry point, requiring no Paseo executable, changing no repository, workspace, environment, or Paseo state, always exiting `0`, and returning exactly one of `not-paseo`, `paseo-active`, or `paseo-present-unusable` with the observed Paseo harness environment fields, their absence, mismatch, inheritance, and staleness handling, and the reason for the outcome.
- [ ] 2.2 Derive the admission decision’s applicability input from the probe so that “outer harness” is self-detected instead of asserted by the caller.

## 3. Gate ordinary preflight

- [ ] 3.1 Make ordinary existing-change and bootstrap preflight report the probe outcome. When Paseo evidence is present and the admitted placement does not hold for the exact change, branch, checkpoint, and workspace, preflight stops before the governed OpenSpec mutation and reports the exact placement correction when one qualified workspace exists. Bootstrap applies the same admitted-placement requirement to the proposed change branch before the scaffold, a `not-paseo` result still continues unchanged, and the gate still adds no required placement argument and no persisted admission record.

## 4. Update governing guidance

- [ ] 4.1 Make the admission step unconditional in `.openspec-kit/templates/agents-block.md` and in the installed managed block in root `AGENTS.md`, naming ordinary preflight as the tripwire.
- [ ] 4.2 State the Local refusal, the probe contract, the admitted-placement gate, and its fail-safe polarity in `.openspec-kit/standards/harness-workspaces.md`.
- [ ] 4.3 Update `.openspec-kit/docs/governed-git-lineage.md` for self-detected applicability and the stopped-run report, and add the preflight reference statement in `.openspec-kit/docs/openspec-integration.md`.
- [ ] 4.4 Record the new Paseo applicability concern and reconsideration condition in the `openspec-preflight` entry of `docs/testing.md`.

## 5. Prove the behavior

- [ ] 5.1 Extend `tests/governed-publication-policy.test.mjs` with the Local current-match refusal, both correction states, and the three probe outcomes, including the no-side-effect and always-exit-`0` properties.
- [ ] 5.2 Extend `tests/openspec-preflight.test.mjs` with fixtures proving that preflight stops with Paseo evidence and no admitted placement, stops on a mismatched branch or checkpoint or an unavailable qualified checkpoint, reports the exact correction, continues on a matching placement, stops a Paseo-hosted bootstrap from the Local checkout before the scaffold, continues a bootstrap from the qualified Paseo workspace, and continues on `not-paseo`.
- [ ] 5.3 Run the focused `governed-publication-policy`, `distribution-boundary`, and `documentation-target-review` suites and the `openspec-preflight` integration suite, with their existing cases unmodified, and record the results.

## 6. Prepare delivery evidence

- [ ] 6.1 In a bounded disposable project, run one Paseo-hosted initiation from a clean start and record the probe outcome, admitted placement, workspace identity, branch, checkpoint, whether the Local checkout moved, and the stopped-run result, including the pre-scaffold stop.
- [ ] 6.2 Record the exact commands, observations, results, relevant paths, and limitations for every automated evidence label in the change’s evidence record.

## 7. Validate the delivery

- [ ] 7.1 Run `openspec validate prevent-paseo-change-mutation-in-the-local-checkout --strict`, focused link and structure checks, and `git diff --check`.
