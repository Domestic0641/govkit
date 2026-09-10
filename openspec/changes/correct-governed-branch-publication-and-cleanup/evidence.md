## Automated Evidence 1 — publication and cleanup fixture

`node --test tests/governed-publication-policy.test.mjs` passed. Its disposable
bare remote proved a non-force first topic publication, no-fast-forward local
integration, default-branch publication, eligible remote-topic deletion, one
completion-evidence successor, final default-tip verification, and a second
branch whose `origin/main...HEAD` diff contains only `second.txt`. The fixture
is created under the system temporary directory and removed after each run; it
does not use credentials, a network remote, or this repository's refs.

The static portion covers the three policy names, legacy migration refusal,
comparison-base wording, no-force safeguard, and one-successor limit. It does
not execute an agent workflow, a Paseo UI, or a live remote. The policy is
guidance rather than a runtime implementation; those limits remain explicit.

After isolated Stage 1 found the first fixture incomplete, the bounded
successor fixture added a manual local-state case, explicitly authorized exact
topic publication, current-base containment, non-force refusal after another
writer advances the same remote ref, and clean-versus-dirty historical
worktree predicates with `git worktree prune --dry-run`. The focused suite then
passed four cases and the fast suite passed 13 cases. See `findings.md` for the
preserved limits and disposition.

## Automated Evidence 2 — affected project checks

`node --test $(node -e "import('./scripts/test-inventory.mjs').then(m => console.log(m.FAST_TEST_FILES.join(' ')))")` passed all 11 fast tests, including
the new fixture, documentation-link, and distribution checks. `openspec validate
correct-governed-branch-publication-and-cleanup --strict` passed, and `git diff
--check` passed before this evidence and task-ledger update.

The integration tier was not rerun: this change does not alter updater,
release-bundle, OpenSpec runtime, archive transaction, Pi, or qualification
code. The named affected shared boundary is distributable governed Git guidance
and its bounded local Git fixture.

## Documentation rewrite reconciliation

The authorized durable targets were Operations, the owner guide, the Initiate
and Complete skills, and harness guidance. Each was rewritten around the
reader's practical choice or local trigger: Operations retains the complete
canonical safety rule; consumers retain only their decision, consequence, or
stop. Exact policy tokens, Git refs, commands, and legacy identifiers were
substantially retained where precision is required. No rewrite exposed an
unresolved protected-meaning change.

## Human Acceptance 1 — repository migration choice

The source repository still declares legacy `Policy: publish-on-reliance` in
root `AGENTS.md`. No live migration, push, deletion, or current-container
cleanup occurred during execution. Human Acceptance must explicitly choose
`manual`, `balanced`, or `always` for this repository and, for `balanced` or
`always`, acknowledge that successful completion automatically publishes the
integrated default branch and deletes only an eligible integrated remote topic
branch after verification. The fixture result above is the demonstration input;
it is not acceptance or authority to change the live declaration.

## Change Review recheck

The isolated Stage 1 finding was accepted and corrected in successor `4477a15`.
The recheck found the correction bounded to the planned disposable-fixture and
evidence surfaces: it preserves the policy outcome, documentation, happy-path
proof, no-live-remote boundary, and Human Acceptance requirement. Strict
OpenSpec validation and the 13-test fast suite passed after the correction.

**Prior review result withdrawn:** the earlier acceptance-ready result did not
cover effective GitHub policy discovery, required-PR completion, or automatic
head-branch deletion timing. The recorded tests remain evidence for their
local Git cases, but they do not establish the corrected GitHub behavior.

## Policy selection pending Human Acceptance 1

The owner selected `balanced` as the repository policy choice. That selection
does not constitute Human Acceptance, approval to complete, or authority to
migrate the live declaration, archive, integrate, push, or delete a ref. Human
Acceptance 1 and an exact Change Complete instruction remain outstanding.

The unauthorized completion was reversed by the history-preserving corrective
commit `61f0e5e` on `main`; its tree exactly matches the pre-completion target
tree at `b6d560a`. The active change branch was restored at its reviewed
delivery lineage. Published history was not rewritten.

## Change Review Finding 2 correction status

The owner directed a plan correction after reviewing how GitHub repository
settings should interact with OSGK. Implementation and proof for effective
ruleset and classic-protection discovery, PR-governed completion, and optional
`delete_branch_on_merge` handling remain outstanding. Human Acceptance cannot
proceed until the corrected plan is stable, delivery is remediated, and Change
Review verifies the new evidence.

## Corrected Plan Review result

- **Entry and baseline:** Automatic return from Change Update. The immutable pre-correction delivery checkpoint is `7e23835`; the consolidated correction checkpoint is the current `update: compose GitHub rules with governed cleanup` commit.
- **Coverage and rigor:** Bounded, context-integrated Focused review. The correction changes only GitHub integration-route discovery, merge-method compatibility, automatic head-branch deletion timing, documentation, and their proof. The existing cadence, comparison-base, migration, and historical-cleanup meaning remains unchanged.
- **Complete-plan readiness:** OpenSpec 1.8.0 reports the proposal, four delta-spec paths, design, and tasks complete in the repository-local action context. Apply instructions report 25 tasks: 19 prior delivery tasks complete and six coherent remediation tasks outstanding. The design contains one Documentation Plan; the proposal contains sequential `Automated Evidence 1` through `Automated Evidence 4` plus `Human Acceptance 1` in the canonical Evidence and Acceptance Plan.
- **Archive applicability:** Direct comparison covers the five `MODIFIED` accepted requirements. All 29 accepted scenario titles remain present: seven each in both governed-work requirements and change execution, two in change initiation, and six in change completion. The corrected deltas add only route discovery, compatible PR integration, and automatic-cleanup cases; strict validation passes.
- **Architecture:** GitHub effective rules constrain the integration route but grant no OSGK authority. Required PRs use merge commits that preserve **A**, **C**, and exact merge parents; incompatible merge settings stop. Direct routes retain the one evidence-successor design. PR routes use the durable GitHub PR/merge record and verified refs and issue no bypassing default-branch or successor push.
- **Cleanup:** `delete_branch_on_merge` is optional observable automation. Recovery dependence is resolved before merge; actual ref absence or retention is checked afterward; already absent refs receive no duplicate deletion; remaining refs retain OSGK's expected-tip, containment, protection, recovery, and authority checks.
- **Proof method:** A bounded read-only resolver with fixture GitHub API responses is the least elaborate faithful method for combined repository metadata, organization or repository rules, classic protection, access failures, merge-method incompatibility, and automatic deletion. Live repository mutation would add risk without improving deterministic route-selection proof.
- **Documentation and acceptance:** The Documentation Plan now assigns a focused GitHub settings section to the governed Git owner guide and canonical mechanics to Operations. Human Acceptance must distinguish cadence from PR routing and GitHub automation from OSGK cleanup; the earlier `balanced` selection is still not Human Acceptance.
- **Limitations:** Delivery and new automated evidence remain outstanding. No live GitHub setting, branch, pull request, merge, push, deletion, acceptance, archive, or repository policy was changed by this plan review.

**Plan Review Stage 2 result:** stable and Apply-ready. Review Findings 2–4 are resolved in the corrected plan. Change Execute remediation is the next lifecycle action; execution remains separately gated and must return to the originating Change Review.
