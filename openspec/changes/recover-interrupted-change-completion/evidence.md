# Execution evidence — recover-interrupted-change-completion

## Scope and authority

The owner named `change/recover-interrupted-change-completion` and instructed
“Execute” on 2026-10-14. Execution starts from the stable reviewed plan at
`53b95ffb02db626d40ba0bb5b9171fdaa70d8f47`, preserving that checkpoint and
its predecessors. This change is standalone, with no roadmap relationship.
Fresh pinned-runtime preflight and actual Paseo session placement passed.
The selected runtime is OpenSpec 1.14.1; Git is 2.43.0 and Node is 22.23.3.

Delivered paths are the rehearsal helper, its test, Change Complete skill,
test inventory, test guide, this change's tasks and evidence, and the four
owner-approved generated Governance source-identity hash updates. Governance
target admission and accepted specs are unchanged. No publication, archive,
integration, acceptance or roadmap effect has occurred.

## Automated Evidence 1

**Result: supported within tested conditions.**

`node --test tests/openspec-archive-rehearsal.test.mjs tests/distribution-boundary.test.mjs`
passed 7 tests, with no failures or skips. Five rehearsal cases prove:

- a clean pinned archive passes without changing real OpenSpec bytes, refs,
  index, Git object file set or working status;
- divergent appended requirements in the rehearsed spec and target **T**
  return `merge-conflict` with the spec path;
- a crafted trailing blank line returns `whitespace-failed` with Git's path,
  line and diagnostic;
- scenario loss returns `archive-blocked`;
- changed Purpose returns `archive-warning` with upstream warning detail.

The conflict, blocked and warning fixtures retain the same real repository
snapshot. The isolated Git fixtures and real pinned runtime implement the
claim frozen in the approved proposal; no external evidence or live remote
merge is used. These observations do not remove the disclosed race where
**T** moves after rehearsal.

## Automated Evidence 2

Strict change validation passes. Strict accepted-spec validation passes
23/23 items. `git diff --check` passes. The trusted-base comparison
`git diff --exit-code f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4 -- .openspec-kit/lib/agent-action-runtime/targets.mjs`
passes without changes. The distribution test confirms automatic helper
inclusion without modifying the distribution boundary.

The planned `node --test tests/` invocation fails on this Node version because
Node resolves `tests/` as a module rather than discovering its test files.
The equivalent explicit `node --test tests/*.test.mjs` initial run reports
205 tests: 201 passed, 2 failed, 2 skipped. The failures are a missing local
pinned Pi dependency and existing generated Governance catalog drift.

The reviewed-plan baseline was reconstructed from committed `HEAD` files in
a disposable directory, and its unchanged generator reports the same
`.openspec-kit/docs/generated/governance-actions.html drift`. The generator's
source inputs are unchanged by this delivery. This is a pre-existing failure,
not a passing verification result.

Local test setup used `npm install --ignore-scripts --no-save --package-lock=false`
to install the project-declared Pi 0.84.4 dependency in ignored `node_modules/`.
No package manifest, lockfile or global tooling changed. The next full run
reported 299 tests: 296 passed, 1 failed, 2 skipped. Its only failure was the
pre-existing catalog drift, observed before the approved correction landed.

The owner explicitly approved the prepared four `sourceIdentity` hash updates
in `.openspec-kit/docs/generated/governance-actions.html`. Only those four
values changed; no prose or behavior changed. The generator check now passes,
and `node --test tests/governance-fact-catalog.test.mjs` passes 3/3. The final
`node --test tests/*.test.mjs` run passes: 299 tests, 297 passed, 0 failed,
2 skipped. The skips are Windows CMD transport and Windows store ACL checks
on this Linux host. Automated Evidence 2 is supported within these conditions;
it supplies no Windows host qualification. Strict validations and
`git diff --check` were repeated successfully.

## Procedure and writing reconciliation

The delivered procedure moves incoming-link and dependency inspection to
step 4, runs rehearsal in step 5, and invokes the real archive in step 6.
It records failures while the target remains active, keeps the ordinary
Change Update and changed-base Execute/Review routes, and preserves the
integration recheck and disclosed residual race. No archived-target route
was added.

Same-context rewrite covered the changed skill procedure and declaration
(executor), helper help text (executor and maintainer), test-guide row
(maintainer), and this evidence (reviewer and owner). The procedure and help
were simplified to put the action first and keep conditions at their point
of use. The approved guide row was retained after comparing a shorter
candidate: the shorter wording lost its explicit runtime apparatus or
reconsideration trigger. The evidence was organized around claims, results
and the remaining blocker rather than tool chronology. Commands, status
identifiers and owner-approved meanings were preserved. No unresolved
writing ambiguity remains. This editorial work is not independent review.

## Minimum sufficient implementation

The baseline is one subset copy, pinned archive invocation, quarantined
index/object store, temporary commit and two real Git checks. The delivered
helper follows that baseline. Quarantine is necessary to meet the no-real-
repository-write requirement; merge-tree is necessary to detect conflicts
in the synced tree. No persistent state, result file, extra validation,
comparison after archive, worktree or recovery mechanism was introduced.
The fixture repositories protect the named archive behavior and share only
small local setup and snapshot functions.

## Remaining gates

All 15 CLI-tracked tasks are complete. Delivery is ready for the automatic
Change Review Preflight handoff; independent review has not yet run.
Human Acceptance 1 is pending; nothing is inferred accepted.

## Execute handoff packet

- **Run:** 2026-10-14 / recover-interrupted-change-completion / Execute.
- **Session:** current Codex conversation in the qualified Paseo worktree.
- **Immutable run base and plan baseline:** `53b95ffb02db626d40ba0bb5b9171fdaa70d8f47`.
- **Entry provenance:** automatic handoff from completed owner-authorized Execute.
- **Delivery baseline:** none; this is the first implementation of the stable plan.
- **Completed labels:** tasks 1.1–1.3, 2.1–2.4, 3.1–3.4 and 4.1–4.4.
- **Exact paths:** `.openspec-kit/bin/openspec-archive-rehearsal.mjs`,
  `tests/openspec-archive-rehearsal.test.mjs`,
  `.agents/skills/osgk-change-complete/SKILL.md`,
  `scripts/test-inventory.mjs`, `docs/testing.md`,
  `.openspec-kit/docs/generated/governance-actions.html`, and this change's
  `tasks.md` and `evidence.md`.
- **Direct effects:** rehearsal CLI, scratch copy and quarantined Git operations;
  reordered completion procedure and preserved stop routes; test registration;
  maintainer guidance; exactly four owner-approved generated hash updates;
  task and evidence records. No accepted-spec, target-admission, global-tooling,
  archive, integration, publication, acceptance or roadmap change.
- **Claims affected:** completion now detects rehearsed archive blocking,
  warnings, spec whitespace and target merge conflicts before the real archive.
  Those claims have the proof above; the post-rehearsal target race remains.
- **Preserved claims:** archived-target refusal, pinned runtime, A/C/T/M lineage,
  existing integration guards, publication policy and workspace retention.
- **Dependencies:** approved proposal, design, delta and stable Plan Review;
  real pinned runtime; ordinary Git; fixture tests and suite output above.
- **Limits:** no live completion or remote merge, no Windows host proof, no
  inferred Human Acceptance; the disclosed target race is unchanged.
- **Overlap:** all tracked/untracked changes are exact execution-owned paths;
  unrelated active changes are untouched. Local ignored dependencies are test setup.
- **Checkpoint action:** create the first `execute:` commit for this run,
  linked by ancestry to the immutable stable-plan base. Preserve the reviewed
  plan and predecessor commits; stage only the eight exact paths above.
- **Required handoff:** current committed delivery and tree, supplied by Git,
  enter Change Review Preflight immediately. Preflight owns coverage, Stage 1
  choice and reviewer configuration; Execute makes no review or acceptance claim.
