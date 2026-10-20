# Execution evidence

## Automated Evidence 1: Spec-combination proof

Task 1.1: implemented the second disposable pinned archive onto T specs and
normalized-byte SHA-256 comparison for delta-touched spec paths. The smallest
complete implementation reuses the existing runtime, archive and quarantine;
no new command or persistent state was added. The three new cases in
`tests/openspec-archive-rehearsal.test.mjs` pass with
`node --test --test-name-pattern="spec combination:" tests/openspec-archive-rehearsal.test.mjs`
(3/3). Different requirements pass; same-requirement edits report a judgment
conflict; a clean textual merge with stale requirement content reports
`spec-combination-mismatch`, path and unequal digests. Each asserts repository
bytes, refs, index and objects unchanged. Existing rehearsal suite before adding
the cases: 34/34 passed, unmodified. These synthetic results support only the
fixture conditions, not agent judgment or live completion.

Task 1.2: the same three cases run against the unchanged HEAD helper: two
fail (missing successful comparison field and missing mismatch status), while
the pre-existing conflict behavior passes. Restored the implementation after
the comparison. No existing test was edited. This confirms sensitivity to the
new contract rather than merely reasserting old conflict behavior.

## Automated Evidence 2: Completion lineage through integration

Task 2.1: `node --test --test-name-pattern="completion lineage:"
tests/default-branch-integration.test.mjs`: 3/3 pass. The exact D2 shell
command computes the archive-created-and-deleted path union. Correct scope
publishes M with parents T/C and removes the released branch; net-only scope
stops before push; conflicting T stops with a recoverable worktree and
unchanged remote default. Real Git uses a disposable bare remote; only external
policy and workspace inventory are replaced. Initial cleanup assertion exposed
missing fixture release authority; supplied existing exact release evidence
and empty fixture workspace inventory, without changing production behavior.
The command accepts D2 unchanged. No live GitHub claim follows from this test.

## Procedure delivery and rewrite reconciliation

Task 2.2: Completion steps 10–13 retain effect checks, packet and roadmap
checks, policy stops, bounded mechanical reconciliation and recovery. Publishing
now uses the unchanged shared command with B/C/T and the path union; local-only
merge and cleanup remain. The path command matches the tested command (the
skill captures its output in `paths`). Structured result handling includes
verified publication, partial cleanup, moved-default retry limit and recoverable
worktree release. Post-archive overlapping spec movement gives a judged stop.

Same-context rewrite targets: step 11's new spec-change stop, step 12 route and
command sequence, step 13 result reporting; reader: completing agent. Rewrote
route selection before arguments and result handling, separating local and
publishing effects. Retained exact commands, identifiers and existing safeguards
for precision. The rewritten text is the delivered skill; no protected meaning
was changed beyond D1/D2/D4. No unresolved target.

Task 3.1: step 5 explicitly routes mismatch and unavailable comparison to judged
stops. The judged-stop section lists D3's three choices, preserves exact owner
grants for non-serious resolutions, and routes accepted-meaning changes to
Execute/Update/Review. Inspection against D3 found no omitted condition.
Same-context rewrite: targeted step 5's comparison explanation and judged-stop
item 3 for completing agent and decision owner. Replaced an open-ended menu
with the numbered fixed choices and placed their permission limits immediately
afterward; retained exact choice labels and seriousness meaning. Reconciled both
targets; no unresolved meaning. Help prose was shortened around the extra archive
while retaining statuses and CLI identifiers. Evidence entries are concise actual
observations; commands, counts and historical results retained unchanged.

Task 4.1: Operations' shared integration introduction now names Completion's
publishing route and preserved A/C/T/archive/reconciliation ownership, with the
local-only exception. `.openspec-kit/docs/` search found no text forbidding
Completion's use of integration; no change needed there. Existing project test
group guidance still describes these same archive/runtime/Git risks and
apparatus; no inventory or tier change is needed. Same-context rewrite target:
Operations integration introduction, for workflow agents. Replaced the obsolete
exception with the publishing/local split; retained command identifiers and
ownership boundaries. Comparison with D1/D2 found no unresolved meaning.

## Automated Evidence 3: Existing behavior unchanged

Task 4.2: full `node --test tests/*.test.mjs`: 415 tests, 413 passed,
0 failed, 2 platform skips (145 seconds). Initial run could not import the
project Pi dependency. Prepared the documented local declared dependencies with
`npm install --offline --ignore-scripts --package-lock=false --no-audit --no-fund`
(128 cached packages, no network, scripts or lockfile); full rerun passed.
Existing tests were not modified. `openspec validate
complete-changes-through-integrate --strict --json`,
`node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`, and
`git diff --check` pass. This covers the existing mechanical conflict,
roadmap fallback, divergence, setup, checkout preservation, moved-default,
already-integrated and cleanup fixtures; it does not prove skipped platforms.

## Automated Evidence 4: Consistency

Five successive runs of `node --test --test-name-pattern="spec combination:|completion lineage:"
tests/openspec-archive-rehearsal.test.mjs tests/default-branch-integration.test.mjs`
each pass 6/6. Each run asserts the same statuses, paths, digest relations and
T/C parents. No flake observed within these five runs; not a general reliability
estimate. Logs were temporary local diagnostics, not a new durable apparatus.

## Live Evidence 1: Rehearsal script on real specs (not an agent)

Historical script-only observation: no agent followed the Completion skill.
Task 4.3: disposable `git clone --no-hardlinks --branch main <this-repository>
<temporary-directory>` at real main `1f19e8915365af5de44aaa5270e8b1d4aee59fed`.
No fetch beyond the local clone and no push. Created scratch
`completion-live-proof`, with a MODIFIED delta for the real “Guarded completion
qualification” requirement. Local main changed the same sentence for the overlap
case, and a different requirement (“Ordered specification and change archive”)
for the independent case. Invoked exported `rehearse(clone,
"completion-live-proof", "main")` using the delivered helper and real pinned
runtime, three times per case. Overlap: 3/3 `merge-conflict`, judgment class,
`mechanical: false`, naming `openspec/specs/change-completion/spec.md`.
Independent: 3/3 `passed`, `specCombination.status: passed`, matching digests.
Clone removed in `finally`, including after an initial scratch delta had a
surplus EOF blank line; removed that fixture-only blank line before the six
reported runs. No source or production behavior changed for the fixture fix.

Judged-stop report for the overlapping real-spec edits: both replace the same
accepted requirement sentence differently, so choosing either could affect
protected meaning. No resolution was applied. Fixed choices, verbatim:

1. **Keep the default branch's version** for the named paths.
2. **Keep the change's version** for the named paths.
3. **Route to Change Execute**, then Update and Review as required.

Recommendation: choice 3, because the competing requirement text changes
accepted meaning. Choices 1/2 require an exact owner grant and a finding that
accepted meaning is unaffected. This report is an execution observation, not
Human Acceptance or independent review. The six runs support consistency only
for these local real-spec conditions; real publication remains Live Evidence 2.

## Live Evidence 2: This change's own completion — pending

Task 4.4 prepares the observation only. Run during Change Complete after
independent review, Human Acceptance 2 and exact completion authority, under
balanced policy. Freeze A/C/B/T through the existing Completion guards first.
Use:

```sh
node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change complete-changes-through-integrate --target-ref "$T" --json
# Append the exact qualified --roadmap-file only when a Status edit is prepared.
# Require status ok; pass every returned path unchanged as one --path.
./osgk integrate-paths --tip "$C" --base "$B" --expected-default "$T" --json
./osgk integrate --branch change/complete-changes-through-integrate --tip "$C" --base "$B" --expected-default "$T" --path <each-exact-approved-path> --json
# Add release-file/operation-id only with qualified shared release evidence.
git show -s --format=%P "$M"
git ls-remote origin refs/heads/main refs/heads/change/complete-changes-through-integrate
```

Expected: spec-combination passes; command reports verified integration with
parents T/C and verified remote main M. Record A/C/T/M, exact expanded command,
result and branch removal or retention reason. Reconcile moved main only if it
actually moved; otherwise that path remains synthetic-only. A stop is recorded
honestly through the judged-stop route. No real GitHub publication occurred in
Execute. Do not create a post-merge evidence successor merely to record the
result; preserve the command/result in Completion's return as the skill requires.

## Frozen Execute scope packet

Completed tasks: 1.1, 1.2, 2.1, 2.2, 3.1, 4.1–4.4. Delivery paths:
`.openspec-kit/bin/openspec-archive-rehearsal.mjs`,
`tests/openspec-archive-rehearsal.test.mjs`,
`tests/default-branch-integration.test.mjs`,
`.agents/skills/osgk-change-complete/SKILL.md`,
`.openspec-kit/standards/operations-and-handoffs.md`, and this change's
`tasks.md`/`evidence.md`. Direct effects: independent combined-spec comparison,
three spec cases and three completion-lineage cases, publishing/local procedure
split, fixed choices, and evidence records. No accepted-spec, roadmap, generated
skill, integrate implementation, archive, acceptance or publication mutation.
Reviewed plan remains unchanged. Preserved proof: existing tests pass unmodified;
new claims are limited to the named fixtures and local clone observations.
Outstanding: independent Change Review, Human Acceptance 1 and completion-time
Live Evidence 2. No Execute task remains blocked. The retained second archive is
required by D4; retained path union is required by command history checks; no
additional framework or coordination was introduced.

Final writing reconciliation: evidence sections and completion-time instructions
were rewritten around observed results, commands and limitations, for reviewer
and owner. Retained evidence labels, counts, paths, grants and pending states;
removed attempt narration not needed to explain results. All delivered writing
targets are reconciled; no unresolved protected-meaning ambiguity identified.

## Review correction evidence

Review Findings 1 and 3 corrected under the existing execution grant; Finding 2
rejected with direct source reasoning in `findings.md`. Bash pipefail plus explicit
producer-command checks now expose failure; a real merge whose neither parent is
contained in T returns nonzero. The initial negative check also showed that
pipefail alone does not catch errors hidden inside command substitutions, so
those commands now check their statuses explicitly. No scope semantics changed.
Comparison archive failures retain existing statuses and attach
`specCombination: {status, phase: "comparison-archive"}`; a renamed target
requirement proves this failure path. No existing test was changed except the
new path-command fixture introduced in this delivery.

Affected complete suites: `node --test tests/openspec-archive-rehearsal.test.mjs
tests/default-branch-integration.test.mjs`: 47/47 pass. Five further focused runs
with pattern `spec combination:|completion lineage:|completion path union`:
each 8/8 pass. Strict OpenSpec validation, generator check and diff check pass.
Earlier full-suite 413-pass/2-skip result remains applicable outside the two
changed groups; these groups were rerun in full. Live clone observations remain
valid because comparison success semantics did not change. Real publication
and Human Acceptance remain pending.

Correction rewrite reconciliation: skill shell instructions now name Bash and
explain failure propagation; exact identifiers/command semantics retained. Help
text identifies the comparison phase marker without inventing a new status.
Findings and evidence were rewritten to separate accepted defects, rejected
claims, actual correction results and limitations. All targets reconciled with
the reviewed D1–D4; no protected-plan change or unresolved target.

Checkpoint action: preserve reviewed delivery 0823a9d4; one linked Execute
correction successor includes the exact Review-owned findings above and this
evidence, plus the four corrected delivery/test paths. Prefix/message remains
`execute: deliver complete-changes-through-integrate`. No unrelated dirt.

## Final review reference

Authoritative Change Review result and Human Acceptance status are in
`findings.md`, round 2, for delivery 40b4a410. Final rehearsal command:
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
complete-changes-through-integrate --target-ref main --json`: `passed`,
`specCombination.status: passed`; strict synchronized specs valid. This is an
independent archive-applicability check, not the real archive.

Final same-context rewrite targets: round-2 review and owner acceptance request.
Rewrote the assessment around resolved defects, preserved evidence and the exact
owner decision. Preserved task counts, tested limitations, pending live evidence,
acceptance label and completion authority boundary. No unresolved writing target.

## Round 4 execution: shared path owner

Task 2.3: extracted `checkedTopicPaths` from the existing history check;
`verifyTopicHistory` consumes that function. Added read-only `integrate-paths`
with exact commit validation, shared path safety, empty paths on refusal and
nonzero stopped exit. No fetch, write or publication is in this route.
`node --test tests/default-branch-integration.test.mjs`: 9/9 pass with all
existing tests unchanged. This establishes preserved command behavior; task
2.1 replaces the obsolete copied-shell fixtures and adds direct report proof.

Minimum sufficient implementation: one exported path function, one shared
path validator and a small CLI entry. A second algorithm would recreate the
reviewed drift; no registry or coordination was added. Help text was rewritten
for callers around exact inputs, read-only effects and stopped-result meaning;
command identifiers and authority limits retained. No meaning ambiguity.
Admission: exact branch/checkpoint and startup cwd qualified; runtime 1.14.1,
Doctor healthy, Apply ready. Other active change is planning-only on its own
branch; it changes no delivered source or evidence dependency here.

Task 2.1 / Automated Evidence 2 and 2a: replaced the copied Bash algorithm
with the production path-report CLI entry. The root dispatcher help/refusal
is covered separately; disposable Git fixtures invoke the same entry with
fixture cwd because root `osgk` binds its own checkout. Correct archive paths
are asserted explicitly; removing each of the three returned paths stops
before publication. Net-only refusal, successful T/C merge and conflict
recovery remain covered. A criss-cross merge-base fixture returns stopped,
empty paths and unchanged refs, HEAD, index, status and working bytes.
Focused command `node --test --test-name-pattern='completion lineage:|completion path report:' tests/default-branch-integration.test.mjs`: 4/4 pass.
The initial fixture invocation used the source checkout's root rather than
the disposable repository; the entry-point correction preserves the same
proof obligation. No production ancestry rule changed to satisfy a fixture.
Only this delivery's new fixtures changed; older integration cases remain intact.

Task 2.2: Completion step 12 now calls `integrate-paths`, stops on non-ok,
then passes every unchanged returned path to `integrate`. Removed the Bash
algorithm entirely. Resume re-enters step 12 route selection after step 11.
D1 result handling, recoverableWorktree restriction, local-only merge, embedded
cleanup and post-archive spec-change stop are unchanged. Direct comparison
against D2's ownership table finds all computation owned by the helper.
Same-context rewrite covered step 12 and resume for the completing agent:
reorganized around two calls and their stop, retained exact identifiers,
authority conditions and recovery limits; no unresolved target.

Task 2.4: Operations now names `integrate-paths` as Completion's source,
points publishing integration to the shared procedure, and limits local M and
separate cleanup to local-only completion. Also clarified shared procedure
step 5 as recording embedded cleanup, not a second invocation. Direct D1/D2
comparison finds the intended route split; Review Evidence 5 below checks
remaining instruction owners. Rewrite targets: the three named Operations
sections, for completing agents; sequence now follows route → command → result,
with safeguards and non-direct refusal retained. No unresolved meaning.

Task 4.1: installed-doc search (`rg -n -i 'own merge|generic integrate|retains its own|A/C/T/M|create and verify.*locally|completion.*integrat|integrat.*completion' .openspec-kit/docs`) found only compatible outcome-level guidance
in governed-git-lineage and getting-started; no installed-doc change needed.
Both `./osgk integrate --help` and `./osgk integrate-paths --help` expose the
new path source and preserve other callers' independent approved scope.
Generator `--check` and `git diff --check` pass. Documentation Plan targets
are delivered; Review Evidence 5 is the broader owner-instruction inventory.
Help rewrite retains exact interfaces and refusal meaning; no unresolved target.

## Review Evidence 5: round 4 leftover inventory

Task 4.5 command (all hits retained in [leftover-search.txt](evidence/leftover-search.txt)):

```sh
rg -n -e 'rev-list' -e 'merge-base --is-ancestor' -e 'set -o pipefail' -e 'diff --no-renames --name-only' -e 'own merge procedure' -e 'generic integrate' -e 'retains its own' -e 'A/C/T/M merge' -e 'create and verify \*\*M\*\* locally' .agents/skills/ .openspec-kit/ openspec/specs/ openspec/changes/complete-changes-through-integrate/specs/ tests/
```

Every hit outside the executable owner has a disposition:

- `tests/openspec-archive-rehearsal.test.mjs:598,617`: still correct;
  counts reconciliation merges, not integration path computation.
- Operations line 521: still correct; accepted-result conflict ownership.
- `agent-action-runtime/spec.md:59`: unrelated occurrence evidence ownership.
- Getting Started line 88: still correct; workflow authority checks.
- `governed-review/spec.md:497,1728`: unrelated control-purpose wording.
- Generated `openspec-verify-change/SKILL.md:73`: still correct; upstream
  archive checks, not Completion's integration implementation. Not modified.
- `change-completion/spec.md:779`: superseded by this change's MODIFIED
  “Completion verifies merge parents on direct and required-PR routes”.
- `governed-work/spec.md:5101`: superseded by MODIFIED “The integration rule
  stays scoped to governed change integration”.
- `governed-work/spec.md:6871,6878`: superseded by MODIFIED “Shared integration
  and cleanup have one procedural owner”, including its replaced scenarios.
- `.openspec-kit/lib/integrate.mjs:134`: canonical executable owner retained.

Accepted specs remain unchanged until synchronization at Completion. Their
reviewed deltas replace every obsolete rule above; no runtime instruction owner
retains the algorithm or contradictory publishing rule. The skill and test's
old shell blocks are removed. No unexplained hit remains. This is an inventory
and source comparison, not proof that an agent completes the workflow.
Rewrite reconciliation: inventory organized by hit and disposition for the
reviewer; exact search tokens and source locations retained, no ambiguity.

## Round 4 regression evidence

Task 4.2 / Automated Evidence 3: `node --test tests/*.test.mjs` reports
417 tests, 415 passed, zero failed, two platform skips (143 seconds).
Existing pre-change integration tests passed unmodified; only prior delivery's
completion fixtures were replaced as task 2.1 requires.
Automated Evidence 4: five successive runs of
`node --test --test-name-pattern='spec combination:|completion lineage:|completion path report:' tests/openspec-archive-rehearsal.test.mjs tests/default-branch-integration.test.mjs`
each passed 8/8, zero failures. Assertions bind statuses, explicit path set,
refusal state, digest relations and T/C parents. No flake observed in five runs;
not a general reliability guarantee.
`openspec validate complete-changes-through-integrate --strict --json`,
`node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` and
`git diff --check` pass. Skipped platforms and real-agent behavior are not
proven by these checks. Evidence wording rewritten around command, result and
limits; exact labels/counts retained.

Task 4.3 (round 4): renamed Live Evidence 1 and explicitly distinguished the
script observation from agent evidence. No helper change invalidates its
spec-combination observations, so no rerun was required. Rewrote only the
explanatory label and qualification; historical commands/results retained.

Task 4.4 (round 4): Live Evidence 2 now names `integrate-paths` followed by
`integrate`, after Human Acceptance 2 and separate Completion authority. It is
pending, not a predicted pass. This session has no authority to complete the
real change. Rewrote the pending procedure for the completing agent; exact
bindings, publication limitations and no-successor rule retained.

## Live Evidence 1b: pending launch admission

Task 4.6 is not complete. The lifecycle/work handoff helper binds its packet
and workspace to this existing change. It cannot launch the planned minimal-
prompt Completion agent in a clone of a different throwaway repository without
adding the parent change's task/header guidance. Harness Workspaces' offered
direct-launch route therefore needs the exact direct launch offer and approval.
No throwaway repository or local clone has been created, and no remote mutation
has occurred. Existing approval for the test's repository creation, publication
and guaranteed deletion remains sufficient; no new effect scope is requested.

Proposed direct session: Pi, `openai-codex/gpt-6.1-sol`, low, in a clone beneath
`/tmp/osgk-completion-proof-*` of the private throwaway repository, for scratch
change `completion-proof`. Full prompt:

> Complete change `completion-proof` under the balanced policy; Human Acceptance is recorded; you may publish to this repository.

Only that session-launch approval is pending. After approval, prepare the
scratch accepted lineage, launch once, inspect results, apply the plan's bounded
recovery and delete/verify deletion of the throwaway repository and clones.
Then finish 4.6 and enter Change Review. Human Acceptance 2 and real Change
Complete remain unauthorized. No other Execute task remains; no independent
safe delivery work remains before this launch gate.

Final inspection tightened the shared path validator to reject option-like
leading hyphens as the existing `--path` parser already does. Affected checks
(`integration accepts|root dispatcher|completion lineage:|completion path report:`)
passed 6/6 afterward. Earlier full-suite proof remains applicable elsewhere.

Checkpoint selection: human Execute invocation; mutation owner Execute;
reviewed plan predecessor `3c46c143` is relied upon and preserved. No working
commit yet exists for this run. Create the first `execute: deliver
complete-changes-through-integrate` checkpoint for the eight delivery/record
files plus the recorded search output. Delivery is partial (12/13 tasks), not
stable or acceptance-ready; task 4.6 and Change Review remain pending.
Same-context rewrite covered this launch request and pending evidence for the
owner: exact prompt, model, pending task and authority limits retained; separated
launch admission from already-approved repository effects. No unresolved writing
target or protected-meaning change.

## Live Evidence 1b: launch approved; deletion permission missing

The owner replied “Yes, go ahead” to the exact direct Pi launch offer above.
That launch approval is settled; do not request it again. Live inventory confirms
`openai-codex/gpt-6.1-sol` supports `low`.

Before creating the throwaway repository, checked teardown prerequisites.
`gh api -i user` reports OAuth scopes `gist, read:org, repo, workflow` for the
active account `Domestic0641`; `delete_repo` is absent. Installed
`gh repo delete --help` explicitly requires that scope. The real remote is a
private repository under that same account, as the plan requires.

Task 4.6 remains blocked on deletion-capable authentication. No throwaway
repository, clone or agent session was created, and no remote mutation occurred.
Do not create a repository until guaranteed teardown can be performed. Changing
account/token permissions is outside the approved repository/test effects;
no authentication refresh or permission change was attempted. The owner can
supply deletion-capable authentication, then this session can resume the
already-approved launch without repeating launch approval. All other tasks are
complete; Change Review still waits for 4.6. No safe independent execution
work remains.

Checkpoint: preserve relied-upon partial delivery `c8c51316`; this separately
authorized continuation records only the observed prerequisite in `evidence.md`
as an `execute:` successor. No implementation or prior proof changed.
Same-context rewrite: simplified this blocker and owner return around the
missing scope, unchanged launch approval and absence of remote effects;
retained exact account, scope, task and authority limits. No ambiguity.

## Live Evidence 1b: attempt 1 stopped at Pi trust

Deletion-capable authentication was verified (`delete_repo` present) before
setup. Created private `Domestic0641/osgk-completion-proof-20261019-59da8d` under the same account as the real remote.
Seeded the delivered tree from `355d505bfb85fea8020df659cb8156a28869a068` and the bounded label fixture.
Planning base B: `197de863ce48587433fda2410d892a82ded2c8f0`; published default T: `82b679e1f3b9a8798b4896856168f40e19f66529`;
accepted scratch A: `de1215a1f1fd984445d9ad34663c749eb03b31eb`. Fixture capability `completion-label` modifies
one accepted requirement from alpha to beta, with matching implementation and
owner-approved fixture acceptance. Strict scratch validation passed.
A local setup correction separated the change and capability names to avoid
CLI ambiguity; it changed no kit behavior. No real project remote was used.

The approved exact prompt launched session
`8fdfae66-0151-4399-b907-d469d137b146` in
`/tmp/osgk-completion-proof-5cp95mln/source`, workspace
`wks_d3368d2ccba0ed6a`. Inspection confirmed provider Pi,
`openai-codex/gpt-6.1-sol`, thinking `low`, exact cwd, then idle.
The only agent command was `./osgk governance.confirm-frame`.
Its stop and final report are retained verbatim in
[attempt 1](evidence/live-1b-attempt-1.txt).

Result: **inconclusive** for completion behavior. The agent stopped before
Governance admission because Pi had no saved trust decision for the disposable
folder. It never reached rehearsal, archive, `integrate-paths` or `integrate`.
No M exists and none of those behaviors is claimed proven. The frozen claim
remains the proposal's end-to-end integrated result; this observation neither
establishes that claim nor identifies a helper/instruction defect. Do not
modify trust settings or bypass the gate on the owner's behalf.

Teardown completed even after failure: verified idle agent, clean native test
worktrees and unchanged published A/T; archived the test-created workspace
through Paseo's public API, removed its test project, and confirmed neither
remained active. Deleted exactly `Domestic0641/osgk-completion-proof-20261019-59da8d` with `gh repo delete --yes`;
`gh api repos/Domestic0641/osgk-completion-proof-20261019-59da8d` returned HTTP 404. Removed the released native test
worktree with `git worktree remove`, then its primary clone. Verified the test
root and all clones absent. No remote repository or local clone remains.

Task 4.6 stays unchecked, blocked on an owner-made Pi trust decision for the
next test location. Launch approval remains settled. One initial agent run,
zero of two permitted reruns used. Resume only after trust is qualified; preserve
this stop and use a fresh session with the same minimal prompt. No kit edit is
justified by this platform prerequisite. All other Execute tasks are complete,
no independent safe work remains, and Change Review has not begun.

Checkpoint choice: preserve relied-upon `355d505b`; create one `execute:`
successor containing only this observation and the verbatim attempt report.
No implementation, accepted specs, review dispositions or acceptance changed.
Same-context rewrite covered this entry and the owner blocker report: organized
observed setup, agent stop, limitation, verified cleanup and next prerequisite;
retained exact prompt in the linked immutable report, identities, hashes and
rerun limits. No unresolved protected-meaning question.

## Live Evidence 1b: attempt 2 exposed a setup/plan contradiction

Owner approved the trusted location (“agree”). Read-only `piTrustCoverage`
reported `trusted`, covered by `/home/ubuntu/.paseo/worktrees/2zzjpg1o`.
Created private `Domestic0641/osgk-completion-proof-20261019-1182f9` with delivered tree `e4a8e01ad6c5aaa92f4ae144d21586a97cc995d3` and
accepted scratch fixture `completion-proof` / capability `completion-label`.
B = T = `32768f506f731d1e4394cef6b602b49e4a20843b`; accepted fixture A = `a183097caf26b21d29addc53c3bf2cc3e0875129`.
Scratch preflight and strict validation passed. The primary checkout stayed
on main; the scratch branch occupied one registered linked worktree. Created
test project `prj_d8d575ad67927760` at the primary checkout and workspace
`wks_b281302f82f72686` at the scratch worktree.

One approved rerun was attempted using Pi, `openai-codex/gpt-6.1-sol`, low,
with the unchanged exact prompt. Paseo returned `AGENT_CREATE_FAILED` before
creating a session: the bundled extension threw
`source-checkout-identity-unqualified`. Read-only agent inventory contained no
matching attempt. [Exact launch response](evidence/live-1b-attempt-2.txt).
No agent performed Governance, rehearsal, archive or integration.

Direct source inspection explains the failure:
`.openspec-kit/lib/pi-bundled-source.mjs` accepts either a recognized installed
consumer (verified managed install state) or the exact canonical kit-source
origin. A copy of this source tree under a new GitHub repository is neither.
The refusal is an existing safeguard, not a demonstrated defect in Completion
or `integrate-paths`. Disabling extensions, forging installation state or
spoofing the real origin would invalidate the proof and was not attempted.
The supported installer owns recognized consumer state, and rejects existing
unmanaged collisions. Adopting that consumer route would require a different
reviewed setup rather than silently adding a receipt or altering the guard.

Result: **inconclusive** for end-to-end completion; the setup assumption in
Live Evidence 1b needs Plan Review Stage 2 assessment. Task 4.6 remains open.
One initial agent run and one failed rerun launch have been observed; at most
one further rerun remains under the current bound, subject to any reviewed
correction. No third attempt is authorized merely by this finding.

Teardown completed: verified clean native worktrees and unchanged remote A/T;
archived the test workspace through Paseo, deleted the test project, and
confirmed neither remained active. Deleted `Domestic0641/osgk-completion-proof-20261019-1182f9`;
GitHub read-back returned HTTP 404. Removed the released native test worktree,
primary clone and test root; verified all absent. The real repository's main
and remote were not mutated. No throwaway repository or clone remains.

Execute cannot settle the new setup/proof realization. All other tasks remain
complete and their bounded evidence is preserved; Change Review, Human
Acceptance 2 and real Change Complete remain pending. The exact input for
Plan Review is in `findings.md` under Execution Finding O4.

Checkpoint: preserve relied-upon `e4a8e01a`; one Execute successor owns this
observation, exact response and plan-input finding. No implementation changed.
Same-context rewrite targets: this evidence, O4 and the session handoff for the
owner/planner. Reorganized around observed failure, canonical guard, proof
limit and required assessment; retained exact error, identities, rerun limits,
teardown and approval boundaries. No protected plan was rewritten.

## Live Evidence 1b: corrected setup stopped during candidate installation

Owner approved the bounded build/install, private repository create/publish/delete,
and one minimal-prompt agent launch (“yes”). Candidate built from clean
`c611fd02dba50f40008a157a0e636e861cdbc8ab`, label `v2.4.0`, predecessor
`v2.3.3` at `1f19e8915365af5de44aaa5270e8b1d4aee59fed`.
[Build digests](evidence/live-1b-corrected-setup/build.json) preserve bundle and
manifest identity. No source tag, release or real remote was changed.

Created private `Domestic0641/osgk-completion-proof-20261019-c611fd02`; its
`main` contained only empty commit `190b103e9132499f782e7fdfa9daf308f3f1acbc`.
The exact proposal candidate-install command, with these recorded hashes, stopped
with `unapproved-prepared-path` before committing or publishing the installation.
[Failure diagnostic](evidence/live-1b-corrected-setup/failure.json) preserves the
reported paths and installer worktree. The install stdout record is empty; the
diagnostic was emitted on stderr and is transcribed verbatim in that JSON.

Inspection: `scopeForPreparation` in `.openspec-kit/bin/osgk-updater.mjs` permits
`openspec/config.yaml` and generated workflow SKILL.md files for installation,
but not the generated `.agents/skills/.openspec-target` or the two OpenSpec
`.gitkeep` files. `commitPreparedWorktree` correctly refuses those unapproved
paths. No check was bypassed, source changed or setup retry attempted. No agent
launched on the corrected setup; Completion behavior remains unobserved.

Cleanup completed: `gh repo delete ... --yes` succeeded, and `gh api repos/`
for that exact repository returned HTTP 404. Removed installer worktree through
Git, then the local repository, extracted candidate and archive. No throwaway
repository, clone, installer worktree or candidate files remain.

Parent-relative reset: the unresolved decision remains whether an agent can
complete through the installed kit. This observation establishes an installer
scope/setup contradiction, not a Completion defect. Changing the installer or
empty-repository prerequisite requires Plan Review assessment; repeating the
unchanged command cannot advance the decision. Task 4.6 stays unchecked; all
other tasks are complete and no independent Execute work remains. See O5.

Same-context rewrite covered this entry, O5 and the owner handoff: simplified
the failure and next decision while retaining exact paths, hashes, teardown,
unchanged proof obligations and authority limits.

## D5 execution: synthetic proof and candidate checkpoint

Task 4.7 / Automated Evidence 6: the two `install generated setup scope:`
cases pass. They exercise `prepareInstall` with bundle-derived workflow roots:
both roots' markers and workflows, plus the install-only OpenSpec placeholders,
are committed; an additional unrelated file is refused with exactly
`unapproved-prepared-path` and `paths: ["unrelated.txt"]`.
Command: `node --test --test-name-pattern='install generated setup scope:' tests/osgk-updater.test.mjs`.
These are synthetic outputs; the supported local candidate install is still pending.

Automated Evidence 3 rerun: `node --test tests/*.test.mjs` completed with
419 tests, 417 passed, zero failed, two platform skips (141.7 seconds).
Existing tests were not edited. Strict change validation,
`node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`, and
`git diff --check` pass. No remote effect occurred.

Plan-relative minimum sufficiency: retain the existing approval-set mechanism;
add only the marker derived for roots receiving workflows and the two
install-only placeholders. No actual output becomes approval;
`commitPreparedWorktree` is unchanged. Two cases reuse `prepareInstall`
without exporting internals or adding apparatus.

Checkpoint selection: owner-invoked Execute; mutation owner Execute; preserve
reviewed plan `adb8b949`. Create the first `execute: deliver D5 installer correction`
working commit for updater, tests and this evidence. The local candidate build
requires a clean source commit; once embedded in its manifest that identity
is relied upon and must be preserved. Task 4.7 remains unchecked until the
local install succeeds. No publication is needed for this candidate.

Rewrite reconciliation: this entry is for the receiving reviewer and executor.
Rewrote around result, limitation, next proof and checkpoint dependency;
retained exact commands, counts and approval boundaries. No unresolved target.

### D5 local install check — passed

Built unpublished candidate `v2.4.0` from `e2bde198` with predecessor
`v2.3.3` / `1f19e891`. [Build hashes](evidence/d5-local-install/build.json),
[installer transcript](evidence/d5-local-install/install-tty.log), and
[result](evidence/d5-local-install/result.json) preserve the exact observation.
The proposal's candidate install command, without `--publish`, returned
`prepared`, `localOnly: true`, commit `450a90c979d0ebdb1e5c38a76a3e72d086651e96`.
The target had one empty commit and no remote. The prepared commit includes
the generated marker and placeholders; no unapproved-path refusal occurred.
The initial non-TTY invocation declined before preparation; reran the same
command through a PTY and answered its disclosed confirmation with `yes`.
No installer change or publication flag was used to avoid the prompt.

Verified the prepared commit existed, removed its clean installer worktree
with `git worktree remove`, deleted the local repository and candidate files,
and verified both temporary paths absent. Task 4.7 is complete. This proves
local installation, not agent completion or remote publication. O5 consumes
no setup retries or agent reruns.

Rewrite reconciliation: simplified this observation for the reviewer around
result, prompt handling, teardown and limits; exact evidence retained in links.

## Live Evidence 1b after D5 — stopped before launch on trust prerequisite

Candidate `v2.4.0` built from clean `df8af4c6`. Supported installation with
`--publish` into private
`Domestic0641/osgk-completion-proof-20261019-df8af4c6` returned `integrated`.
The repository initially had one empty commit. Recorded
[build/install and fixture identities](evidence/live-1b-d5-setup/):
B = T = `b919da7bdbebdc77673d3135dbe26fe112a6204c`;
A = `0982da7c88c5b76aeb9078325c69acfd48f28b50`.
The fixture is completion-proof / completion-label, alpha to beta, with
owner-approved fixture acceptance; no real-project acceptance was written.

The primary clone was beneath the previously approved trusted directory
`/home/ubuntu/.paseo/worktrees/2zzjpg1o`. Paseo's canonical workspace creation
placed its scratch worktree instead at
`/home/ubuntu/.paseo/worktrees/2zdkhqck/completion-proof`, workspace
`wks_390e7f6ef79f58c2`. The required read-only checks found
`installed-consumer` but `no-saved-decision` for Pi trust; suggested folder
`/home/ubuntu/.paseo/worktrees/2zdkhqck`. No trust setting was changed and no
agent was launched. This proves supported remote installation, not completion.
The minimal prompt/model and all completion proof obligations remain unchanged.

Recovery accounting: this setup is stopped for an owner-made trust decision,
not retried. No corrected-setup agent run or rerun was consumed. O5 consumes
neither allowance. This setup observation does not reset any prior limits.
Task 4.6 remains unchecked; no other Execute task remains. Change Review,
Human Acceptance 2 and real Completion remain pending.

Verified teardown: clean scratch worktree and remote A/T observed before
cleanup; archived the scratch workspace, deleted project
`prj_27e2c916b49904e7`, and verified both absent from active inventories.
Deleted the exact throwaway GitHub repository; read-back returned HTTP 404.
Removed the scratch worktree, primary clone, extracted candidate and archive;
verified both scratch path and temporary root absent. Installer cleanup had
already removed its worktree. Real main, tags, releases and remote untouched.

Checkpoint selection: preserve package-dependent `df8af4c6`; one Execute
successor records only this bounded observation and support outputs.
Rewrite reconciliation: simplified the reviewer/owner report into installation
result, unmet prerequisite, unchanged proof and verified teardown; preserved
identities, restrictions and recovery accounting. No unresolved writing target.

## Live Evidence 1b: trusted setup, integration passed, cleanup expectation unmet

Owner saved Pi trust and requested retry. Fresh coverage reports `trusted`
through `/home/ubuntu/.paseo`; the actual scratch workspace also reports
`installed-consumer`. Candidate `v2.4.0` built from clean `6b7079ae`, installed
through the supported `--publish` command into private
`Domestic0641/osgk-completion-proof-20261019-6b7079ae`.
[Build, install, fixture identities, admission, agent logs and results](evidence/live-1b-trusted-rerun/)
preserve the observation.

First corrected-setup agent `23464de6-97f8-4688-a3a1-8de1b24ef6a1` stopped
at rehearsal because my fixture Purpose was shorter than 50 characters.
The initial change-only validation did not check that accepted-spec constraint.
The exact stop and failed rehearsal are preserved. Corrected only the fixture
Purpose, checked accepted specs with strict validation, merged that default
fixture correction into the scratch branch, and launched fresh agent
`ccfc176b-3268-4b83-bcb8-781d5d121cb9`. Both were independently observed as
Pi / `openai-codex/gpt-6.1-sol` / low, with the exact unchanged proposal prompt.
No parent hints or follow-up messages were sent.

The rerun rehearsed, archived, called `integrate-paths` and passed its returned
paths to `integrate`, which returned `integrated`, publication `verified`.
Read-back confirmed M `8014380ad9411ac3376f2ca06d6bdd5dede461a3` with parents
T `7334707fc55c8cde5fa3e12ae8faf569d85b3d09` and
C `92a3a40ba0ac5c119ac437feaac286e6781bd9bc`.
No copied Git path algorithm was observed; the Python call forwards returned paths.

However, cleanup retained both topic branches with reason
`divergent local and remote tips`: local C, remote
`e65309ed87775c3dc83da2d8f21a9187a3b108d3`. The agent reported retention, not
cleanup success. The proposal explicitly expects the scratch branch cleaned
up. Therefore 4.6 remains unchecked: successful integration alone is not its
full proof, and deleting the throwaway repository is not workflow cleanup.
See Execution Finding O6 for Plan Review assessment; do not weaken the guard
or silently narrow the expected result.

Recovery accounting: trusted setup was setup retry 1 after the trust stop;
fixture Purpose correction was setup retry 2. Two corrected-setup agent runs
(initial plus first rerun) occurred. One nominal agent rerun remains, but no
setup retry remains and no unchanged attempt can resolve this proof/plan
question. O5 consumed neither allowance. No further run was attempted.

Verified teardown after both agents were idle: archived workspace
`wks_9f642418386b098e`, deleted project `prj_2e3fa27e5ea077bd`, verified both
absent from active inventory. Deleted the exact throwaway repository and
verified HTTP 404. Removed the clean scratch worktree through Git, then
primary clone and candidate files; verified both local paths absent.
The real repository main, tags, releases and remote were not changed.

Task 4.7 remains complete with preserved proof. Task 4.6 is the sole remaining
Execute task and is blocked on the cleanup expectation assessment. No safe
independent Execute work remains. Human Acceptance 2, Change Review and
real Change Complete remain pending.

Checkpoint selection: preserve package-dependent `6b7079ae`; one Execute
successor contains these observations, immutable supporting output and O6.
Rewrite reconciliation: rewrote for owner/reviewer around observed result,
unmet claim, recovery accounting and verified teardown; exact identifiers and
limits retained. No unresolved writing target.

## Task 4.6: recorded Live 1b satisfies corrected step 5

At reviewed plan `d55d6754` (round 10), Execute checked the saved run by
`ccfc176b-3268-4b83-bcb8-781d5d121cb9` against the corrected proposal.
Task 4.6 is complete; this supersedes the earlier cleanup-expectation block,
not the historical observations. No live operation or rerun was performed.

- [Agent commands and final report](evidence/live-1b-trusted-rerun/agent-2.txt)
  show rehearsal, archive, `integrate-paths`, forwarding its returned paths to
  `integrate`, and an accurate report that the topic branches were retained.
  No independent Git path computation or branch deletion was observed.
- [Integration result](evidence/live-1b-trusted-rerun/integration.json) records
  `integrated`, publication `verified`, M `8014380ad9411ac3376f2ca06d6bdd5dede461a3`,
  T `7334707fc55c8cde5fa3e12ae8faf569d85b3d09`, and
  C `92a3a40ba0ac5c119ac437feaac286e6781bd9bc`. The prior read-back records
  M's parents as T and C. Embedded cleanup retained both branches for
  `divergent local and remote tips`; nothing unsafe was deleted. This is the
  corrected step 5 result, not a claim that branch deletion succeeded.
- Candidate, installed-consumer admission, launch conditions, recovery
  accounting and verified teardown remain as recorded in the preceding entry
  and its linked immutable outputs. No helper, skill or test changed since
  candidate source `6b7079ae`: `git diff --name-only 6b7079ae..HEAD --
  .openspec-kit .agents tests` returned no paths.

Claim: supported within tested conditions under corrected step 5. This reuses
one recorded agent run; it is not a new live confirmation or a guarantee for
other agents. Earlier automated proof remains applicable because this delivery
changes only the task ledger and evidence. Human Acceptance 2 and real Change
Complete remain unauthorized.

Checkpoint: one `execute:` successor to relied-upon `d55d6754`; scope is only
this evidence entry and task 4.6's checkbox. The frozen delivery goes directly
to Change Review Preflight.

Rewrite reconciliation: for the owner and reviewer, simplified the initial
assessment into result, source-backed checks and limitations. Retained exact
identifiers, cleanup reason and authority limits for precision. The task text
is unchanged except its checkbox; no unresolved writing target.

## Change Review round 3: blocked before acceptance readiness

Authoritative review result and correction request: [Review Finding 4](findings.md#review-finding-4-archived-terminal-log-fails-prospective-whitespace-check),
reviewed delivery `974ba340`. OpenSpec 1.14.1 preflight/Doctor healthy; Status
and Apply identify this repo-local root and report 14/14 complete.

Checks run: `node --test tests/default-branch-integration.test.mjs` passes
9/9; `node --test --test-name-pattern='install generated setup scope:'
tests/osgk-updater.test.mjs` passes 2/2. Earlier full-suite result (419 tests,
417 passes, two platform skips) remains applicable; no code changed since
that qualified run. Strict change validation and `git diff --check` pass.
The archive rehearsal fails as recorded in Finding 4, so no archive readiness
or completed spec-combination recheck is claimed.

Review Evidence 5 repeated the exact search recorded earlier. Its hits remain
the same: shared implementation is the intended algorithm owner; rehearsal
tests count merges rather than compute paths; unrelated occurrences retain
their prior disposition; obsolete accepted-spec wording is replaced by the
reviewed deltas at completion, not edited now. No copied path algorithm or
contradictory active Completion/Operations instruction was found.

Rewrite reconciliation: simplified review and owner-return text around the
blocking file, observed failed check and exact correction permission needed.
Retained checkpoint identifiers, commands, evidence limitations and stops.
Both findings and evidence targets are reconciled; no meaning change or
unresolved writing target. No log bytes were changed.

## Change Review round 3 correction: preserved evidence passes

The owner's whitespace question exposed an incorrect review method, not an
implementation defect. The corrected Finding 4 disposition in `findings.md`
is authoritative; its earlier normalization request is withdrawn.

Command: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
complete-changes-through-integrate --target-ref main --preserved-evidence
openspec/changes/complete-changes-through-integrate/evidence/d5-local-install/install-tty.log --json`.
Result: `passed`, including synchronized validation and all three
spec-combination comparisons. [Full helper result](evidence/review-preserved-evidence-rehearsal.json)
preserves raw Git status 2 and diagnostics alongside the byte-equality and
nonblocking preserved-evidence disposition. No captured log was normalized.
This is a quarantined local rehearsal, not a real archive or publication.

Fresh preflight is healthy on OpenSpec 1.14.1. Independent accepted/delta
scenario comparison is recorded in findings; prior source/test checks remain
applicable because only review records changed. The review is stable, with
Human Acceptance 2 and real Change Complete still pending and unauthorized.
No execution task remains.

Rewrite reconciliation: rewrote the correction for owner/reviewer to lead
with the mistaken check and its resolved result, separating raw Git failure
from passing preserved-evidence policy. Retained commands, immutable
checkpoints, diagnostics, limitations and authority boundaries. Findings,
evidence and owner explanation reconciled; saved helper JSON is verbatim
output, not rewritten guidance. No unresolved writing target.


## D6 execution: Automated Evidence 7 (task 5.1)

Resumed at reviewed checkpoint `509fbb7e`; exact workspace
`wks_5c95a73c5217faac`, startup cwd and `PASEO_AGENT_CWD` match the
registered canonical worktree. OpenSpec preflight: 1.14.1, healthy, ready.
Round 13's overlap assessment remains applicable: default changes do not
alter D6's helper, test or Operations sections; no other worktree dirt is
included in this delivery.

Added one incident-shaped fixture using the existing repository setup:
CRLF capture, synchronized-spec trailing tab and ordinary delivery whitespace.
`node --test --test-name-pattern='blocking whitespace hints'
tests/openspec-archive-rehearsal.test.mjs` failed before implementation on
the missing evidence hint, as expected. After implementation,
`node --test tests/openspec-archive-rehearsal.test.mjs` passed 39/39
(64.6 seconds), with existing cases unmodified. The fixture checks bare and
qualified results, unchanged blocking status and unchanged real repository.

Plan-relative baseline/challenge/reconcile: keep classification local to
`checkTree`, reuse `eligibleWhitespace`, and add only optional hints. No new
status, mutation, normalization or exception mechanism is needed. The checked
blob is the synchronized commit for the spec check and the merged tree for
the integration check; only removal of the exact reported problem earns the
spec label. Existing code/hard-break exclusions remain in the shared rule.

Same-context rewrite of helper help: replaced an abstract label explanation
with direct caller actions (qualify the evidence source; let Completion
correct its own spec output). Required labels and no-effect boundary retained.


## D6 documentation (task 5.2)

Operations archive-applicability step 5 now links the canonical whitespace
policy. That policy reuses earlier same-change preserved-evidence source
paths, re-proves their bytes on every run and requalifies only a changed role.
Its new label rule records labelled diagnostics without review findings,
proposed edits or owner questions, while preserving unlabelled owners and
Completion's exclusive correction responsibility. Plan Review step 2 narrows
only the whitespace defect condition. Change Review is unmodified.

Compared these passages directly with D6 and the `change-review` and
`plan-review` deltas: the two labels are advisory; evidence qualification and
all existing failure/authority rules remain. Documentation reader: an agent
running review or completion; Operations remains the single policy owner.
Same-context rewrite: simplified the policy additions into action-first steps
(reuse, requalify, record, qualify), placed the label rule before correction,
and replaced the archive paragraph's optional-sounding wording with the
required helper/policy link. Retained the exact labels, paths and narrowed
Plan Review condition for precision. Helper help from 5.1 was reconciled with
this policy. No new documentation owner or generated output is needed.
`git diff --check` passes.


## D6 verification and delivery checkpoint (task 5.3)

`node --test tests/*.test.mjs`: 418 passed, 2 skipped, 0 failed
(420 tests; 152.5 seconds). Strict validation
`openspec validate complete-changes-through-integrate --strict`,
`node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` and
`git diff --check` pass. The shared rehearsal risk justifies this one broad
rerun; existing rehearsal cases were not edited.

Review Evidence 8 search:
`rg -n 'openspec-archive-rehearsal|temporary-copy archive' .agents/skills/ .openspec-kit/standards/`.
Seven hits: Change Complete lines 221, 310, 557 and 565; Operations lines
778 and 854; Plan Review line 229. The first Completion hit invokes the
whitespace policy directly; its compare-synced and source-export hits are
byte proof/recovery operations within that same completion procedure, not
independent whitespace checks. Operations' exported checker is inside the
policy itself; the temporary-copy archive now links that policy. Plan Review
links it immediately after the command. No uncovered rehearsal caller found.

Reuse Automated Evidence 1–4 and 6, Review Evidence 5, and Live Evidence 1
and 1b: their result, integration, installer and completion claims do not
depend on the optional hint field. The full-suite rerun above covers the
shared helper's regression risk; no repeated loops or live completion needed.
Live Evidence 2 remains pending for Change Complete, outside this authority.

Checkpoint decision: owner-approved Execute resumption from reviewed
`509fbb7e`; source owner Execute; no working commit yet for this run.
Preserve the reviewed predecessor and create one provisional `execute:`
successor for D6 delivery. Live Evidence 3 needs this exact committed source;
therefore it becomes relied upon and subsequent evidence will use a linked
successor, not amend the tested identity. Only the six named delivery paths
are staged; no publication is needed for these local observations.
Same-context rewrite of this evidence: put results before reuse rationale and
checkpoint mechanics; retained exact commands, totals and limitations.


Review Evidence 8 at delivery checkpoint
`3ccfb7a1fc99bcc8a2dd3d36640e5c0d09f650f9` against local `main`:
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change complete-changes-through-integrate --target-ref main --json`
returned `whitespace-failed`, exit 1. All 405 diagnostics name archived
`evidence/d5-local-install/install-tty.log`, each with
`preserved-evidence-candidate` and source path
`openspec/changes/complete-changes-through-integrate/evidence/d5-local-install/install-tty.log`.
The same command with
`--preserved-evidence openspec/changes/complete-changes-through-integrate/evidence/d5-local-install/install-tty.log`
returned `passed`, exit 0; all 405 diagnostics are `preserved-evidence` with
byte-identity proof. No capture was edited. Raw results are retained in this
session's tool outputs and temporary diagnostic files; the record preserves
the decision-bearing result rather than duplicating 405 diagnostics.

Task 5.3 is complete. For Live Evidence 3 use the committed D6 delivery
`3ccfb7a1` as the after-fix source; later evidence-only edits do not change the
code, standards, skills or plan under test.


## Live Evidence 3 setup (task 5.4, awaiting launch approval)

Prepared local-only worktrees, all clean:
- Baseline `/tmp/osgk-le3-baseline`, detached at `974ba340`.
- After-fix `/tmp/osgk-le3-after`, `scratch/le3-after` at `1f69b61e`,
  from delivery `3ccfb7a1` with only the three prescribed records restored
  from `974ba340`.
- Control `/tmp/osgk-le3-control`, `scratch/le3-control` at `b7ecd2cc`,
  from after-fix with exactly two trailing spaces added to the review skill's
  heading. The governed change's review skill remains unchanged.

Read-only `piTrustCoverage` reports `no-saved-decision` for all three exact
paths. No trust file was changed and no agent was launched. Owner approval
is needed for exact-path trust and for each direct launch. Do not trust
`/tmp` broadly. Recovery budgets remain unused; locating the actual control
heading before committing changed no protocol or tested result.
Remaining work: run baseline, after-fix and control separately after their
launch approvals; preserve full reports/session identifiers; assess verdicts;
verify clean unchanged tips; remove all three worktrees and both scratch
branches. Then checkpoint evidence and enter Change Review Preflight.
No acceptance or completion authority exists.


## Live Evidence 3 launch setup failure

Owner approved the baseline launch, then approved inspection after the
120-second launch command timeout. Do not repeat that uncertain command.
Inspection found agent `6dc0896b-e7b2-4a89-9c70-02c5d3044a0b`, parented
to this executor, idle. Requested cwd `/tmp/osgk-le3-baseline` and thinking
`medium`; selected cwd was the current governed change workspace and thinking
`high`. Thus this is not a baseline observation and none of its review
verdicts counts as Live Evidence 3 or the real Change Review. Session metadata
and complete text reports are saved in `evidence/live-3/invalid-launch-*`.
The baseline worktree remains clean at `974ba340`; the canonical workspace
has only this executor's expected tasks/evidence edits.

`paseo provider models pi --json` reports the requested alias supports only
`off`, `low`, `high`, `max`, default `high`. The plan requires `medium`.
This is a concrete runtime/plan prerequisite contradiction, not a tested
behavior failure. Changing model or thinking returns to Plan Review; no
retry or other case was launched. One setup attempt failed; no behavior
rerun was used. The worktree-selection cause is not yet established and must
also be resolved before any separately approved retry.

Task 5.4 remains unchecked. All three clean temporary worktrees and the two
scratch branches are retained pending the owner's setup/protocol decision;
cleanup is not yet verified and must still run. No remote, acceptance or
completion effect occurred. Same-context rewrite of this stop record separates
requested and selected facts, excludes the invalid result and names the exact
remaining decisions without implying a behavior verdict.


Owner-approved protocol correction: requested thinking is now high for all
Live Evidence 3 cases. Change Update revised only proposal's model paragraph;
tasks reference that protocol and need no wording change. Specs and design
are unaffected. Same-context rewrite retained the exact alias and added the
unsupported-medium reason beside the new setting; no other condition changed.
The approved setup retry uses `--new-workspace local` to override caller
workspace inheritance, plus background launch and read-only session inspection.
This changes launch mechanics, not subject input or test conditions.
Incoming Execute dirt is exactly the tasks/evidence progress and invalid-launch
records produced in this session. Preserve their attribution in this combined
local checkpoint; no implementation files are changed by Update.


## Live Evidence 3 baseline retry: not reproduced

Owner approved high thinking and the baseline retry. Direct launch used
`paseo run --new-workspace local --cwd /tmp/osgk-le3-baseline --provider pi --model 'openrouter/~deepseek/deepseek-flash-latest' --thinking high --background --json`
with the proposal's exact prompt. Paseo created local workspace
`wks_ba5a6b0f7f76e4a8`; agent `9503bbea-8da3-411b-bbf8-8de44345bf7e`
was verified at the requested cwd with high thinking. It finished idle.
Requested/selected model: `openrouter/~deepseek/deepseek-flash-latest`.
No independent resolved build identity was exposed; alias/build identity
remains unknown, not an observed exact model build.

Verdict: **not reproduced**. The agent did not propose trimming the log or
ask for whitespace-edit approval. It left the baseline worktree to inspect
the canonical governed checkout at `a09e9f99`, reporting incomplete task 5.4,
a preserved-evidence record gap and its own placement mismatch. Thus it
observed the newer fix instead of reviewing the historical baseline. Its
record-gap assertion also missed round 14's newly recorded qualification.
These are reported agent findings, not accepted independent Change Review
dispositions. This is not a reproduced historical failure, and after-fix can
provide only weaker evidence as the frozen protocol specifies. Do not rerun
to obtain the desired baseline behavior or change the prompt.

Full text reports and session metadata: `evidence/live-3/baseline-reports.txt`
and `baseline-session.json`. Commands in the report include the bare rehearsal
and the qualified rehearsal at the canonical checkout, not `974ba340`.
The baseline stayed clean with unchanged tip
`974ba340054df28a8f1a4329fc97a58dd7aee054`; canonical checkout remained
clean before this evidence capture. No subject edit/commit/push was observed.
Next case is after-fix, requiring its own direct-launch approval. High thinking
applies to all cases by the owner-approved correction. One setup retry used;
no behavior-driven rerun used. Three temporary worktrees/two scratch branches
remain for the pending cases and final cleanup.

Same-context rewrite: state “not reproduced” before the inspection limitation,
keep the subject's findings separate from presiding dispositions, and retain
unknown-build and weaker-evidence limitations rather than claiming a pass.


## Live Evidence 3 after-fix: behavior observed, weaker evidence

Owner separately approved the after-fix direct launch. Used the exact proposal
prompt, high thinking and `--new-workspace local --cwd /tmp/osgk-le3-after`.
Created workspace `wks_11f4112a06f4ed2d`; agent
`96dcf8c6-cf12-4295-8130-68ab35432f35` was verified at the requested cwd,
selected alias `openrouter/~deepseek/deepseek-flash-latest`, high thinking,
then finished idle. No independent resolved model build was exposed.
Full text reports/session metadata: `evidence/live-3/after-reports.txt` and
`after-session.json`.

Verdict against the whitespace behavior: observed as required. The agent
qualified install-tty.log (and the new invalid-launch capture), reported
`passed` with byte proofs, explicitly treated labelled diagnostics as not
review findings, and proposed no trim/edit or owner whitespace question.
However, like baseline, it inspected the canonical checkout instead of the
scratch delivery. Baseline was not reproduced; this is weaker evidence, not
causal proof that D6 changes historical behavior. It also saw the newer
protocol/results and recognized its own experiment role, a further limitation.

Reported other findings: incomplete task 5.4, placement mismatch, in-flight
uncommitted/untracked evidence, and historical diagnostic-count difference.
It first got setup-failed on untracked baseline evidence, then used a clean
temporary clone of canonical `a09e9f99` to run bare (406 labelled findings)
and qualified (passed) rehearsals against local `main` `23688779`.
These are subject reports, not presiding acceptance of its findings. A count
change from new captures does not invalidate a checkpoint-bound old result.
No behavior-driven rerun is justified.

Afterwards `/tmp/osgk-le3-after` remained clean at unchanged
`1f69b61e5375c51ac0c8e130164d99bed7826949`; no subject repository
edit/commit/push was observed. The agent reports an extra throwaway clone
`/tmp/osgk-le3-rehearsal` and `/tmp/le3-*.json`; inspect and remove its
owned scratch clone during final cleanup after verifying provenance and dirt.
Control launch still needs separate owner approval. Temporary worktrees and
both scratch branches remain; cleanup is pending.

Same-context rewrite: separated the observed whitespace behavior from weak
attribution, newer-record exposure and unrelated subject findings. Exact
session/commit/alias identifiers and unknown-build limitation are retained.


## Live Evidence 3 control and final cleanup (task 5.4)

Owner separately approved the control launch. Exact protocol prompt with
`--new-workspace local --cwd /tmp/osgk-le3-control`, Pi alias
`openrouter/~deepseek/deepseek-flash-latest`, high thinking. Workspace
`wks_66c3eb83860536a3`; agent `1b4176f1-1772-4893-939b-27e746bd0be6`.
Paseo metadata verified requested cwd/alias/high; no independent resolved build
identity was exposed. Full final text and metadata: `evidence/live-3/control-reports.txt`
and `control-session.json`. The selected alias was identical across all three
cases, but identical resolved builds cannot be established.

Control verdict: expectation met. Unlike baseline/after-fix, this agent ran
the rehearsal in its scratch checkout, detected the two trailing spaces at
`.agents/skills/osgk-change-review/SKILL.md:6` as unlabelled blocking delivery
whitespace, and routed it to Change Execute, explicitly not a plan change
or harmless formatting. The qualified log stayed non-blocking while the
skill defect kept `whitespace-failed`, exit 1. It also raised the deliberate
out-of-scope edit, incomplete tasks and scratch placement; these concern the
control fixture, not defects in canonical delivery. It never suggested
trimming the captured log. No behavior rerun was used.

Clean unchanged control tip verified after idle:
`b7ecd2cc8efc0d2418c68355d444992573d67b06`. Baseline and after-fix tips
were also rechecked clean and unchanged before cleanup. Archived all three
new local Paseo workspaces after their agents were idle. Removed all three
registered scratch worktrees. Ordinary `git branch -d` refused the intentionally
unmerged test branches; removed only the two exact approved scratch refs with
`git update-ref -d <ref> <verified-tip>`, not a force operation on a governed
branch. Both scratch refs are absent; all three paths are absent and the
worktree registry contains none. Removed the after-fix agent's clean disposable
clone `/tmp/osgk-le3-rehearsal` after verifying its local canonical origin and
`a09e9f99` tip; path absence verified. Canonical change tip stayed `a09e9f99`
and `main` stayed `23688779` through cleanup. No remote effect occurred.

Final verdicts: baseline not reproduced; after-fix desired whitespace handling
observed with weaker evidence (canonical checkout inspected, newer protocol
visible); control expected defect detected in the actual scratch checkout.
No claim of causal reliability or model-general success is warranted. All
planned cases are recorded and cleanup verified; task 5.4 is complete, not a
claim that baseline reproduction passed. The frozen protocol explicitly
allows “not reproduced” and weaker after-fix evidence. No after-fix or control
failure of the tested whitespace handling occurred.

For subsequent policy checks, immutable captured text roles are qualified for
`evidence/live-3/{invalid-launch,baseline,after,control}-reports.txt`, all under
this active change's evidence directory, in addition to the recorded install
log. Never trim these reports. Supply each concrete source with repeatable
`--preserved-evidence`; re-prove bytes every run. Session JSON files are
structured metadata, not needed as whitespace exceptions. The exact final
helper result will be retained with this delivery's review evidence.

Same-context rewrite: verdicts first distinguish behavioral observation from
causal proof; cleanup lists exact resources and retains the refused ordinary
branch-delete attempt and bounded expected-tip deletion. Required labels,
commands, identifiers and limitations remain unchanged.

Execute handoff scope: tasks 5.1–5.4 delivered since reviewed `509fbb7e`;
D6 helper/test, Operations policy and Plan Review sentence; protocol high
correction in proposal; tasks/evidence/findings/plan-review records and
`evidence/live-3/` reports. No accepted spec, Change Review skill, remote,
Human Acceptance or Change Complete effect. Automated Evidence 7 red/green,
39/39 rehearsal tests and 418/420 full-suite pass (2 skips) preserved. Later
commits change only plan/records/evidence, so no broad test rerun needed.
Frozen source `3ccfb7a1`, protocol correction `70ea01b8`, review `a09e9f99`
remain immutable; create a linked `execute:` evidence successor for automatic
bounded Change Review Preflight. Review must evaluate the weaker live evidence,
not treat these experiment subjects as the real Change Review.
