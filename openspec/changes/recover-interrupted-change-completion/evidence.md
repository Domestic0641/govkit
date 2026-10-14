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

## Change Review Preflight

- **Provenance:** automatic, from the frozen Execute handoff above.
- **Delivered checkpoint:** `6c19d33e8cd602ca0d631cc7005278418e2eb199`.
- **Delivered tree:** `fd54a1e6706361c4173570b32c53149d16e70fa8`.
- **Plan baseline:** `53b95ffb02db626d40ba0bb5b9171fdaa70d8f47`.
- **Coverage:** new; there is no prior independently reviewed delivery baseline.
- **Scope:** the eight exact handoff paths match the committed diff. Authority
  covers the reviewed delivery plus the exact owner-approved hash correction.
- **Risk:** completion is an irreversible lifecycle boundary; detecting failures
  before it matters. The target-moving race is explicitly retained, not solved.
- **Complexity:** one pinned archive, subset copy and quarantined Git tree checks;
  object isolation and faithful synced-tree merge behavior need independent review.
- **Uncertainty:** fixture evidence supports Linux behavior; no live remote merge,
  Windows host qualification or Human Acceptance is claimed.
- **Reversibility:** the delivered source changes are local and reversible;
  rehearsal itself has no intended repository effect, verified in fixtures.
- **Invalidated claims:** no prior delivery proof exists. The pre-existing catalog
  drift failure is superseded by the exact approved correction and passing reruns.
- **Credible alternatives:** the stable plan rejected post-archive comparison,
  real-tree rollback and additional worktree/merge machinery; review assesses
  fidelity and minimum sufficiency without reopening those choices silently.
- **Direct provability:** real-runtime local tests cover clean, conflict,
  whitespace, blocked and warning results; procedure and preserved guards
  require independent qualitative inspection.
- **Stage 1:** isolated read-only review, selected by automatic new-delivery rules.
- **Reviewer selection:** neither the controlling plan nor current owner Direction
  specifies a model/reasoning pair. Selection is pending under
  `isolated-agent-profiles.md`; no reviewer has been dispatched.
- **Gate:** fresh runtime and actual-session placement pass at the delivered
  checkpoint; CLI Apply reports 15/15 complete and `all_done`; no overlap or dirt.
- **Acceptance:** Human Acceptance 1 remains pending. Stage 1 and Stage 2 have
  not assessed delivery, and no acceptance-readiness result is claimed.

### Record checkpoint decision

This is an automatic Change Review terminal preflight record, with Execute as
the source mutation owner. The source prefix/message is `execute: rehearse
archive before completing recover-interrupted-change-completion`. Preserve
`6c19d33e` as the exact delivery dependency for the resumed isolated review.
Use one linked terminal record successor with that same Execute prefix and
message, changing only this evidence record. The resulting owner is Change
Review; the successor contains no delivery correction or review finding.
No amendment, publication, manual `review:` commit or substantive Stage 1
assessment is performed. Return control only for the exact missing reviewer
selection; the next action is isolated Change Review Stage 1 against the
preserved delivery checkpoint after selection is qualified.


## Owner-requested Stage 2 disposition

The owner supplied an external Stage 1 review in conversation history and
requested “Stage 2 disposition.” This authorizes review records, not Issue
publication, implementation correction, acceptance, archive or integration.
The receipt and each disposition are in `findings.md`; this is not a claim
that the prior advisor completed its Issue-return procedure.

Fresh `openspec-preflight.mjs --change recover-interrupted-change-completion`
passes with pinned OpenSpec 1.14.1, healthy Doctor and matching branch/root/HEAD.
Actual startup cwd and PASEO_AGENT_CWD both identify this target worktree.
The baseline remains `1e2dd46750c6c250216e5198a486d7aacad84d28`, with a clean
entry tree and stable-plan ancestor `53b95ffb`. Status reports planning complete;
Apply instructions report 15/15 complete and all_done. Entry is human and
context-integrated, bounded to supplied findings and dependent evidence; the
original delivery remains new coverage in its earlier Preflight record.

Independent inspection compared the helper's copy, temporary tree construction,
identity dependency and catch/finally behavior with the approved design and
delta, and inspected the completion procedure diff, inventory and guide row.
`node --test tests/openspec-archive-rehearsal.test.mjs` passes 5/5, no skips.
Strict change validation passes; strict accepted-spec validation passes 23/23.
The trusted-base targets.mjs comparison passes unchanged. `git diff --check`
passes. Automated Evidence 1 remains supported within these tested conditions;
Automated Evidence 2's recorded full-suite result is reused on unchanged code,
not represented as a new full-suite run. No remote or Windows operation ran.

F1's proposed mismatch is not established: the real archive and rehearsal both
consume working-tree inputs, while the temporary tree installs the rehearsed
spec output over HEAD. F2 is a truthful fail-closed prerequisite failure before
archive, not a false success. F3 is optional coverage beyond the approved five
cases. Accordingly F1 is rejected; F2 and F3 are deferred with no change.
No delivery or protected-plan correction is selected. These dispositions do
not waive the rehearsal, identity errors, acceptance or completion guards.
Human Acceptance 1 remains pending. This bounded Stage 2 pass does not claim a
new whole-delivery review or completion readiness beyond the received findings.

### Writing and checkpoint reconciliation

Same-context rewrite covered findings.md's disposition explanations, this
appendix and the owner-facing disposition summary. Reader: owner and receiving
reviewer; purpose: distinguish blockers from optional hardening and understand
that no correction is authorized. The draft recommendation “accept low-severity
corrections” was replaced with separate evidence-based dispositions. Explanations
were simplified around actual consequences and preserved surfaces. Identifiers,
commands, authority limits and uncertainty were retained for precision; no
unresolved wording ambiguity remains.

Entry route: owner-requested Stage 2 in the existing Execute/Review run. Source
mutation owner and current message: `execute: rehearse archive before completing
recover-interrupted-change-completion`. The baseline is substantively reviewed
and must remain; select one local terminal record successor, retaining that
prefix/message. Resulting record owner: Change Review. Exact checkpoint paths:
this evidence.md and findings.md only. Preserve all predecessor identities;
no amendment or push. No incoming correction batch or unrelated dirt exists.
The successor records dispositions only and does not trigger a new delivery
review. Remaining decision: owner may request broader review/acceptance readiness;
no Human Acceptance has been granted by this disposition request.
