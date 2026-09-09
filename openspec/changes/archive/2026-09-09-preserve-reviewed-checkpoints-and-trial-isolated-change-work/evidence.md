# Delivery Evidence

## Delivery scope and lineage

- **Reviewed-plan base:** `b87a34541b18e3499b4827e97dd6d202e86149ba`.
- **Branch:** `change/preserve-reviewed-checkpoints-and-trial-isolated-change-work`.
- **Workspace:** the repository root was clean at entry, resolved to the expected
  top level and common Git directory, and was the only worktree using the bound
  branch. Other listed worktrees use unrelated branches and were excluded.
- **Delivery disposition:** active and local. The published predecessor is
  `7a06d600bf7ba6b5d8f7ddb4b5e0f944eb65e8e8`; publication of this delivery was
  neither required nor authorized.
- **Delivery:** canonical policy preserves relied-upon checkpoints, binds and
  resumes one Git lineage, supports detached cross-change trials, qualifies
  publication/integration/cleanup, and reports the current branch in the
  ordinary footer. Thin lifecycle skills invoke that owner; the human guide
  explains the journey and decisions.

## Automated Evidence 1: Relied-upon checkpoints keep their exact identities

**Result: passed.** `tests/governed-git-lineage.test.mjs` creates an unpublished
working `HEAD`, proves a pre-reliance amend changes its identity, then records a
substantive-review successor whose parent is the preserved reviewed checkpoint.
Static assertions cover narration versus substantive reliance and the single
successor/affected-check contract.

## Automated Evidence 2: One change keeps one detected and adopted lineage

**Result: passed.** A genuine linked-worktree fixture verifies top-level and
common-directory discovery, parses NUL-delimited porcelain records, observes
branch-backed and detached worktrees, and proves Git refuses an occupied
duplicate branch. Publication fixtures cover exact-ref first publication,
remote-only resumption, and divergence refusal. Policy assertions cover initial
creation, unsuitable upstreams, unavailable unpublished state, binding-tip
refresh, ambiguity stops, and final branch reporting.

## Automated Evidence 3: Isolation excludes unrelated active work

**Result: passed.** The linked-worktree fixture leaves an untracked file in the
main checkout, commits only `change.txt` in the governed worktree, and verifies
the unrelated dirt remains outside the change commit and evidence boundary.

## Automated Evidence 4: Cross-change trials preserve both governed lineages

**Result: passed.** A detached composition worktree pins two branch tips,
combines them without moving either ref, and verifies both identities remain
exact. Injected untracked recovery state makes ordinary removal fail. Static
checks cover optional compatibility evidence, earlier-change ownership of a
deferred observation, independent later-change value, successor-bounded
rechecks, and truthful limitations.

## Automated Evidence 5: Integration cleans only conclusively safe local state

**Result: passed.** On Linux, the genuine ordinary linked-worktree fixture
records trusted base **T**, reviewed checkpoint **A**, completion descendant
**C**, and no-fast-forward merge **M**. It verifies **M** parents are **T** then
**C**, **A** remains reachable, ordinary clean worktree removal succeeds, and
merged local-branch deletion succeeds. The dirty composition case proves
non-force retention; policy assertions cover untracked, unmerged, failed,
occupied, missing, and ambiguous recovery states.

## Automated Evidence 6: Canonical and distributed contracts remain coherent

**Original result: superseded by CR7-01 and CR7-04.** OpenSpec 1.8.0 reports eight delta capabilities and 15
operations. Direct comparison retains the accepted scenario inventories
recorded by Plan Review for `governed-review` (15 plus one), `plan-review` (9),
`change-completion` (14 plus one), and `governed-work` (4 plus the existing
detached case). Strict validation passes. Focused footer, policy, thin-consumer,
documentation, distribution, release-bundle, feature-policy, and link suites
passed at the first delivery, but the original thin-consumer assertion proved
only canonical-link presence and did not prove lifecycle-local invocation. The
managed `AGENTS.md` block and template remained byte-identical and at their
450-word bound. The corrected result is recorded below.

Installed observations are Git 2.43.0, Linux 6.17.0-1020-oracle aarch64,
Codex CLI 0.153.4, Pi package 0.84.4 (compatibility preflight: current), and
Paseo 0.6.1. Windows behavior is limited to existing native path/launcher tests
and documented path, locking, and removal differences. This Linux run makes no
universal Windows, Codex managed-worktree, Pi mid-session-directory, or Paseo
0.7 claim.

## Automated Evidence 7: Publication and closure are deliberate

**Result: passed.** A disposable bare remote proves local speculative work has
no automatic publication, first publication uses an explicit same-named
refspec, `ls-remote` returns the exact tip, another clone resumes the remote-only
branch, and a diverged local push is rejected without force. Static checks cover
successor publication, standing policy versus per-effect authority, remote
deletion, retained remote state, disposition reconciliation, and dry-run-first
stale-record pruning.

## Documentation target reconciliation

The same-context rewrite covered the owner guide, four new Operations sections,
footer explanation, thin lifecycle invocations, navigation, and managed entry
block. Owners need a short journey and clear decisions; agents need exact
commands, conditions, stops, and state names. The rewrite led with the practical
branch/worktree model, removed repeated background, shortened the managed block
to 450 words, and split the footer explanation into direct sentences. Exact
commands, identifiers, permission boundaries, recovery stops, detached/non-Git
forms, and **A/C/T/M** meanings were retained because their precision is
normative. Every target was reconciled; no meaning ambiguity remains.

## Validation and limitations

- Focused Git lineage and documentation tests: passed.
- Complete repository test suite: passed after the directly affected managed
  block projection was synchronized and reduced to its established size bound.
- Strict OpenSpec validation: passed.
- Distribution inventory/fidelity, documentation links, staged-scope inspection,
  and `git diff --check`: repeat immediately before the Execute checkpoint.
- Fixtures establish behavior only under their recorded disposable conditions;
  they do not prove historical non-publication, concurrent-process exclusion,
  remote deletion authority, GitHub settings, or universal harness behavior.
- No push of this change, pull request, setting change, remote deletion,
  acceptance, completion, archive, real-change integration, or historical
  cleanup was performed.

## Human Acceptance 1: Owner operates a change without routine Git administration

**Result: waived.** The owner explicitly directed: `waive HA1 truthfully
because ordinary post-integration behavior cannot be observed while this
change remains unintegrated.` Item 7 cannot be exercised through an ordinary
subsequent change until its instructions are integrated. Automated, fixture,
linked-worktree, and in-change evidence support the implementation, but the
complete post-integration owner experience has not been observed. A later
genuine governed change may supply field evidence and route any observed defect
through a separate focused correction; it does not retroactively turn this
waiver into a pass.

## Human Acceptance 2: Guide makes configuration and recovery decisions clear

**Result: passed.** After the reviewed technical result, Change Review walked
the owner through the canonical guide's required, recommended, and optional
configuration; publication-policy choices, location, persistence, and separate
authority; Codex, Pi, and Paseo workspace roles; and dirty, ambiguous, cleanup,
remote-deletion, and recovery decisions. The owner explicitly responded
`accept HA2`. This records the owner observation and does not infer HA1,
credentials, publication authority, or completion.

## Owner-walkthrough correction evidence

Approved findings `CR7-05` through `CR7-10` were delivered as one bounded
successor. Operations now treats Git and OpenSpec as live truth and records no
parallel branch-disposition state machine. The initial binding, relied-upon
checkpoints, consequential publication/integration/cleanup results, and exact
recovery exceptions are the only durable lineage facts required.

The new harness-workspace standard contains only version-sensitive placement,
transfer, concurrent/nested use, and configuration boundaries. Universal Git
safety remains in Operations; isolated-review role, model, packet, tools, and
fallback remain in the profile and review standards. The owner guide now starts
where the owner says Change Initiate, explains same-session versus exact
fresh-session handoff, identifies Paseo as a possible host for Codex or Pi, and
does not promise universal out-of-box transfer.

Composition wording was simplified without weakening pinned-input,
non-moving-ref, evidence-only, cleanup, or recovery rules. Publication policy
is explicitly repository-level; publish-on-reliance is a recommendation rather
than an automatic default or authority. Completion links directly to the new
publication-policy, integration, cleanup, and recovery anchors.

The same-context rewrite covered the materially revised Operations passages,
harness standard, owner guide, navigation summaries, and plan/evidence text.
It led with the owner action and removed unnecessary state vocabulary while
retaining exact commands, authority boundaries, version limits, failure stops,
and **A/C/T/M** identities.

Focused `node --test tests/governed-git-lineage.test.mjs` passes 11/11. The
exact successor's complete `node --test tests/*.test.mjs` suite passes 231/231, including live
documentation links, distribution boundaries, managed projections, and the
new ownership and direct-anchor assertions. OpenSpec 1.8.0 strict validation
and `git diff --check` pass. Existing Git mechanics fixtures remain applicable
because this correction changes ownership and explanation rather than their
command or graph basis. Human Acceptance 1 and 2 remain pending.

Originating bounded Change Review verified delivery checkpoint `e7cd727`: CLI
Status reports all 43 tasks complete; strict OpenSpec validation, the complete
231-test suite, exact changed-scope inspection, clean status, and
`git diff --check` pass. `CR7-05` through `CR7-10` are resolved without adding
a database, registry, controller, runtime broker, automatic publication, or
new external effect. This technical result does not satisfy either pending
Human Acceptance observation.

## Publication-policy discovery correction scope

Owner review identified that the corrected publication rule still named only
an unspecified project-owned policy or configuration surface. The accepted
`CR7-11` correction names the project-owned portion of root `AGENTS.md` as the
sole durable declaration location and adds an absence-driven Change Initiate
prompt with a separate persistence decision. This naturally covers the first
governed change after installation and repeats after declined persistence
without an installation flag. This invalidates only publication-policy
discovery, Change Initiate timing, owner-guide clarity, and their focused proof;
all unrelated lineage, composition, integration, cleanup, and recovery evidence
remains applicable.

The delivery replaces the undefined location in Operations with the exact
root-`AGENTS.md` heading and `Policy: <value>` form. Change Initiate performs
the absence check and the two owner questions before completing the first plan.
The owner guide provides a copyable declaration and explains repeat prompting
after declined persistence. Focused lineage tests pass 12/12 and the complete
repository suite passes 232/232. Strict OpenSpec validation and
`git diff --check` pass. Originating Change Review must bind these results to
the exact delivery checkpoint before resolving `CR7-11`; Human Acceptance 1
and 2 remain pending.

Originating bounded Change Review verified exact clean delivery checkpoint
`c440342`: all 47 tasks are complete; focused tests pass 12/12; the complete
suite passes 232/232; generated qualification projections, strict OpenSpec
validation, and `git diff --check` pass. `CR7-11` is resolved. No external
effect occurred, and no policy was selected for this repository. Human
Acceptance 1 and 2 remain pending.

## Review-origin correction status

External Change Review Stage 1 at `3a21423` produced `CR7-01` through
`CR7-04`. The owner approved their exact correction packet and sequence.
Change Update created plan successor `b365804`; bounded Plan Review confirmed
the corrected scenario and remediation tasks are coherent, minimum-sufficient,
strict-valid, and archive-applicable. Git-mechanics evidence remains preserved;
thin-consumer and terminal exact-checkpoint claims remain invalidated until the
approved Execute remediation finishes.

## Corrected delivery evidence

- **CR7-01:** The focused thin-consumer assertion now checks each lifecycle's
  required invocation: Initiate before its first protected plan write; Plan
  Review before baseline and handoff; Update at exact resumption; Execute at
  creation/publication/resumption; Change Review before baseline and handoff;
  and Completion from **A** through **C**, **M**, and cleanup. It separately
  proves consumers do not copy the shared porcelain command.
- **CR7-02:** `AGENTS.md` and `.openspec-kit/templates/agents-block.md` again
  say `latest visible governed frame`, remain byte-identical, and remain at the
  established 450-word bound.
- **CR7-03:** The delta retains all nine accepted Plan Review scenario names.
  The generic first-plan scenario now applies only to Focused, Deep, or
  Adversarial rigor, so it no longer conflicts with the Verification-tier
  bounded scenario. Strict OpenSpec validation passes.
- **CR7-04 candidate validation:** `node --test tests/*.test.mjs` passed all
  229 tests after the correction. Focused lineage, documentation, and plan-
  obligation tests passed 18/18. The complete suite covers distribution
  inventory/fidelity and documentation links; generated qualification
  projections remained stable. `git diff --check` passed. Change Review must
  bind terminal proof to the resulting exact Execute checkpoint and repeat
  only checks affected by final evidence-record or task-ledger edits.
- **Preserved evidence:** Existing Git worktree, checkpoint, publication,
  integration, composition, isolation, cleanup, and retention fixtures were
  unaffected and remain supported within their recorded disposable conditions.

## Terminal corrected-checkpoint verification

**Result: passed at `80b572fcec6d48c8028a1af13cdd009f0382f880`.**
The bound worktree was clean on the exact corrected delivery checkpoint.
Change Review reran `node --test tests/*.test.mjs` with 229/229 passing, checked
generated governance-qualification projections, ran strict OpenSpec validation,
verified 36/36 CLI-tracked tasks, inspected the exact ten-path remediation diff,
and ran `git diff --check`. The complete suite includes distribution inventory,
fidelity, documentation-link, managed-copy, and focused Git checks. No CI status
context is claimed; these are local results under the recorded runtime and
platform conditions.

The correction changes only lifecycle instructions, the managed entry wording,
focused assertions, and owning records. Existing Git fixture evidence remains
supported because its implementation, inputs, assumptions, and claims did not
change. `CR7-01` through `CR7-04` are resolved. No technical or roadmap blocker
remains; Human Acceptance 1 and 2 remain pending.

## CR7-12 proof correction

External Stage 1 at published checkpoint `fb4ba47` found that the focused
Change Initiate timing assertion accepted both `after` and `before` the first
protected plan write. The implementation and changed specification already
require `before`; the owner approved narrowing only the assertion and its
review records. Existing implementation and unrelated evidence remain
applicable. Focused lineage tests pass 12/12 and the complete suite passes
232/232. Generated qualification projection checks, strict OpenSpec validation,
and `git diff --check` pass. Originating Change Review must bind these results
to the exact successor before resolving the finding.

Originating bounded Change Review verified exact clean delivery successor
`bd8d811`. `CR7-12` is resolved: the assertion now permits only the required
`before` timing. Focused tests pass 12/12, the complete suite passes 232/232,
generated qualification projection checks and strict OpenSpec validation pass,
and `git diff --check` is clean. Human Acceptance 1 was subsequently waived
with its post-integration observation limitation; Human Acceptance 2 passed by
explicit owner observation.

## Item 5C completion-drift reconciliation

Completion preflight compared Item 7's deltas with local `main` at `e6ba60d`,
which contains the completed Item 5C accepted-spec synchronization. The Item 7
`MODIFIED` Plan Review requirement omitted four newly accepted Item 5C
scenarios and their producer-boundary reconciliation text. `CR7-13` therefore
blocked archive before any Item 7 completion mutation.

The owner-authorized completion sequence supplied the narrow correction
authority. Change Update preserved all 11 accepted scenario names and the Item
5C reconciliation behavior while retaining Item 7's checkpoint-lineage
behavior. The change continues to require specifications; `skip_specs` remains
false. No implementation, acceptance result, roadmap, accepted specification,
archive, integration, publication, or cleanup effect occurred during the
correction. Strict selected-change validation and `git diff --check` pass; the
bounded Plan Review return records the final archive-applicability result.

## Completion

The owner directed Item 7 completion after Item 5C completed. Human Acceptance
1 remains waived with its unobserved ordinary post-integration-use limitation;
Human Acceptance 2 remains passed by explicit owner observation. Neither result
is broadened by completion.

OpenSpec 1.8.0 archived the change as
`2026-09-09-preserve-reviewed-checkpoints-and-trial-isolated-change-work` and
reported 11 added requirements, four modified requirements, no removals or
renames, and accepted-spec synchronization. The active change path is absent
and the archived path contains the prior artifact set. Synchronization also
preserves Item 5C's accepted Change Initiate and Plan Review behavior from the
qualified target rather than reverting it to Item 7's older branch baseline.

The roadmap marks Item 7 Done, retains both Human Acceptance dispositions,
marks Item 6 as the one Ready successor, and leaves Item 8 Proposed. Accepted
checkpoint **A** is `a07382bc2e4ef4ae67fabb53a73a548a5220d1cc` and qualified
local target **T** is `e6ba60d3adb8eec6ce8903ad9131e003b596a8f1`.
Completion checkpoint **C**, merge **M**, integrated validation, cleanup, and
any retained publication state are recorded below when known. No push, remote
deletion, settings change, publication, release, or Item 6 initiation is
authorized by this completion.

Post-archive validation passed all 22 strict OpenSpec items and all 176 tests
in `node --test tests/*.test.mjs`; `git diff --check` also passed. Direct
comparison with **T** shows that accepted Change Initiate differs only by Item
7's new governed-branch requirement and accepted Plan Review preserves the Item
5C producer boundary while adding Item 7's lineage behavior.

### Integration and recovery result

Completion checkpoint **C** is
`8b4d4099492887acb71663ca37a718a3f8ef6f92`. The first no-fast-forward
integration attempt stopped with conflicts in only
`openspec/specs/plan-review/spec.md` and the roadmap. No merge commit was
created and no automatic resolution or abort occurred. Recovery facts were
preserved on the governed branch at `fdc818d` before the owner explicitly
approved resolving those two paths.

The approved resolution retained Item 5C's producer-boundary requirements and
all 11 accepted Plan Review scenarios, added Item 7's reviewed lineage
semantics, marked Items 5C and 7 Done, made Item 6 Ready, and left Item 8
Proposed. Merge **M** is `6961fd83bfcf2545c92eff644e62120113b1bc7f`,
with first parent **T** `e6ba60d3adb8eec6ce8903ad9131e003b596a8f1` and
second parent **C**. Parent identity and **C** containment were verified.

Integrated strict OpenSpec validation passed all 21 accepted specifications,
the conflict-affected lineage and first-plan checks passed, the Pi adapter's
initial missing-dependency result was traced to the disposable worktree lacking
its ignored `node_modules` directory, and the isolated Pi test plus the full
repository suite passed after linking the existing project dependencies for
validation. `git diff --check` passed. The temporary dependency link is removed
during cleanup. No push, remote deletion, settings change, publication, or
release occurred.

The dedicated integration worktree and its temporary dependency link were
removed, and the primary workspace now has clean `main` checked out. Ordinary
non-force deletion of the local governed branch was refused because recovery
evidence checkpoint `fdc818d` is not an ancestor of `main`, even though its
material recovery facts are preserved in this integrated record. The branch is
therefore retained; no force deletion or remote deletion was attempted. Local
`main` contains the completed result and remains unpublished.
