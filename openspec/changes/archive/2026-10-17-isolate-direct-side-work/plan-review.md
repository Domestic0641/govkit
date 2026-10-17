# Plan Review

## Round 1: baseline `319b49e16971a7eaf3282e881cfff3f477c3beb2`

- **Entry:** automatic handoff from Change Initiate. The owner approved the
  launch in Pi session `01a1464d-9938-75b1-9479-ba1ec4bfccc5` ("once completed
  planning route to opus 5.5 medium reviewer"). This presiding session runs
  `claude-bridge/claude-opus-5-5`, thinking medium.
- **Preflight:** branch `change/isolate-direct-side-work` in its registered
  worktree. Tip `319b49e1`, one commit over trusted base `main` / `7b83bbb5`
  (equal to `origin/main`). Clean worktree. `isPlanningComplete: true`; all
  four schema artifacts are present at their reported paths. Repo-local action
  context. Strict validation passed. Generator `--check` passed.
- **Archive rehearsal** (`--target-ref main`): `passed`, no paths or detail.
  The synchronized-specs and prospective-integration whitespace checks both
  returned 0, with no findings.
- **Archive applicability:** both MODIFIED headers match their accepted
  requirements exactly. The MODIFIED blocks keep every accepted scenario,
  except the intended rewrite of *Direct edit from change worktree* (see F2).
- **`skip_specs`:** not set; two schema-reported deltas carry the behavior
  change. The classification holds.
- **Isolated reviewer choice in design:** none. None is needed.
- **Classification:** coverage `new`; rigor Verification; context-integrated
  Stage 1. Factors: narrow scope (one regex family plus linked prose rules);
  low risk, because cleanup reuses its existing guards unchanged; low
  complexity; easy to reverse; few invalidated claims; credible alternatives
  (new command, cherry-pick, automatic merge) were already compared. Every
  claim can be checked directly against `branch-cleanup.mjs`, `integrate.mjs`,
  Operations and the accepted specs. No isolated reviewer was dispatched.

### Stage 1 checks

- **Outcome fit:** the plan matches roadmap item 2's outcome, primary real use
  scenario and boundary. Item 1's dependency is archived.
- **Code claims verified:** `eligibleBranch` (`branch-cleanup.mjs:15`) rejects
  `direct/*` today. `integrate.mjs` has no branch-family filter; only the
  `direct-eligible` policy gate applies (`integrate.mjs:120`). Containment,
  worktree, Paseo-membership and release guards work the same for any eligible
  family. Decision 3 is sufficient.
- **Other family lists:** the cleanup family list appears only in
  `branch-cleanup.mjs` (help and regex), Operations step 3, the accepted spec
  and the tests. The plan covers all four.
- **Minimum sufficiency:** the rejected alternatives are complete options and
  the rejections hold. The retained rehearsal is justified, because unit tests
  of `eligibleBranch` cannot show that two lineages stay separate.
- **Tests:** they extend the existing fixtures with no new apparatus, and the
  testing-guidance decision is stated.

### Findings

**F1 (blocking): the placement owner still sends DIRECT work to the default branch.**
`.openspec-kit/standards/harness-workspaces.md:15-16` (*Classify target
placement*) says "Qualified supporting direct or standalone documentation work
belongs on the qualified default/main branch". Its only named exception is
roadmap work. The accepted `agent-action-runtime` scenario *Non-frame direct
work* (spec line 251) also says "qualified default placement govern[s] the
edit". The plan puts side work on `direct/<slug>` in a temporary worktree, but
updates neither owner. Its impact list and its claim that other owners are
"unchanged-compatible" omit them. After delivery, an agent following the
placement standard would get the opposite answer from the new workflow-rules
section. The proposal's own risk is that an agent "could still commit on the
change branch by habit". Consequence: the delivered route contradicts the
canonical placement owner, so the outcome is not reliably reachable.

**F2 (blocking, same correction): the rewritten scenario drops the stop for change-related DIRECT edits.**
The accepted *Direct edit from change worktree* scenario stopped every direct
mutation in a change worktree that lacked qualified default placement. The
delta narrows its WHEN clause to work "unrelated to the active change". Design
Decision 1.5 still says work that belongs to the change goes back to the
change's workflow, but that case now has no accepted scenario. This is the same
lineage-mixing problem the proposal sets out to remove.

**N1 (nonblocking, fold into the same correction): rehearsal evidence omits the cleanup release inputs.**
`./osgk branch-cleanup` keeps every candidate unless it has a current exact
release file and operation ID (`branch-cleanup.mjs:110-112`). Membership is
read from Paseo when the launcher is present. Manual Check 1 and task 3.1 do
not say to record the same-operation release transport, the operation ID or
the membership source. Recording them lets Change Review reproduce the
removal result.

### Stage 2 dispositions

| Item | Disposition | Class | Correction |
| --- | --- | --- | --- |
| F1 | accept, blocking now | plan correction | Add a Decision 2 consumer edit and a task: one sentence in `harness-workspaces.md` *Classify target placement* naming DIRECT side work during an active governed change as a second narrow exception. It uses the isolated `direct/<slug>` lane from the verified default tip and links to the workflow-rules section. In the governed-work ADDED requirement and in Decision 1, state that this lane is the qualified default placement for such side work, because it starts from the verified default and returns only through `./osgk integrate`. The `agent-action-runtime` scenario then stays unchanged and compatible; record that in the proposal impact and the design. Add `harness-workspaces.md` to the Documentation Plan and Impact. |
| F2 | accept, blocking now | plan correction | Rewrite the scenario: WHEN a direct mutation is requested in a change worktree; THEN unrelated work uses the isolated `direct/<slug>` route, work that belongs to the change returns to the change's workflow, nothing is committed on the change branch outside that workflow, and the agent stops if neither route can be qualified. |
| N1 | accept, fold in | plan correction (wording) | Task 3.1 and Manual Check 1: record the release transport (same-operation entries with creation identity and end-of-use), the operation ID and the Paseo-membership source used for cleanup. |

**Minimum sufficiency after correction:** the baseline is unchanged: one
route rule, one cleanup family, two deltas and one rehearsal. The material
difference is one more consumer sentence in the canonical placement owner and
tighter wording in one spec requirement and one scenario. No work is removed or
routed elsewhere. The added complexity is retained because, without it, two
kit standards would give opposite placement answers. A credible simpler
option, MODIFYing the `agent-action-runtime` scenario instead of defining the
lane as qualified default placement, would touch a third capability and is
not preferred.

**Roadmap impact:** none. The correction stays inside item 2's boundary
("DIRECT-mode rules only as needed for this route").

**Authority and route:** the correction changes protected plan meaning (a
standard edit, spec wording and a task). No exact prior authority covers it, so
it waits for the owner's approval. Route: Change Update → Plan Review
Preflight (expected coverage `bounded`, Verification).

### Acceptance preview (after correction)

- **Automated Evidence 1:** `node --test tests/branch-cleanup.test.mjs` with
  `direct/a` accepted, `direct` and `directx/a` rejected, and `direct/a` in the
  removal fixture.
- **Automated Evidence 2:** strict validation, generator `--check`, the
  catalog and runtime tests, and `git diff --check`.
- **Manual Check 1:** scratch rehearsal with the release inputs recorded (N1).
- **Human Acceptance 1:** the owner reviews the rehearsal and the route after
  Change Review. It is not inferred.

### Checkpoint action

- Entry: automatic. Source mutation owner: Change Initiate (`initiate:`).
- `319b49e1` has now been substantively reviewed, so it is relied on and is
  preserved.
- Selected action: one terminal record successor with this file only,
  `initiate: record isolate-direct-side-work plan review round 1`.
- Durability: required, because the owner decision is pending across turns.

**Result round 1:** not stable. Waiting for owner approval of the F1/F2/N1
correction through Change Update.

## Round 2: correction successor of `ade879fa`

- **Authority:** the owner replied "ok approve." to the Round 1 request to
  apply F1, F2 and N1 through Change Update and then re-review.
- **Change Update:** applied in this same session on the same branch and
  worktree. The changed paths are `proposal.md` (Impact; Manual Check 1),
  `design.md` (Decision 1 points 2 and 5; Decision 2 placement bullet;
  Decision 4; Documentation Plan), `tasks.md` (new 2.2a; 3.1) and
  `specs/governed-work/spec.md` (ADDED requirement text; *Direct edit from
  change worktree* scenario). `default-branch-integration` delta, code plan,
  tests, non-goals and Human Acceptance are unchanged. `skip_specs` stays
  unset.
- **Coverage:** `bounded`; rigor Verification; context-integrated Stage 1.
- **Verification:**
  - F1: Decision 1 defines the `direct/<slug>` lane as qualified default
    placement; Decision 2 and task 2.2a add the `harness-workspaces.md`
    sentence. The ADDED requirement states it, so the accepted
    `agent-action-runtime` *Non-frame direct work* scenario stays compatible.
  - F2: the scenario now covers all direct mutation in a change worktree:
    unrelated work takes the side route, change work returns to its workflow,
    and the agent stops otherwise. Decision 1 point 5 matches.
  - N1: Manual Check 1 and task 3.1 name the release transport, operation ID
    and membership source.
  - Strict validation passed. Practice archive against `main` passed with no
    paths. `git diff --check` passed.
- **New defects:** none found.

### Acceptance preview

- **Automated Evidence 1 and 2:** unchanged from Round 1.
- **Manual Check 1:** scratch rehearsal, now also recording the cleanup
  release inputs.
- **Human Acceptance 1:** the owner reviews the rehearsal and the route after
  Change Review. It is not inferred.

**Result:** stable. Change Execute needs separate owner authority.

## Round 3: baseline `6a90d6a93c7cdbac0ce26ebfda4587826c695054`

- **Entry:** automatic, from Change Update after Change Review CR-1/CR-2
  (owner-confirmed "Yes."), in the same review session
  (`claude-bridge/claude-opus-5-5`, low).
- **Preflight:** branch `change/isolate-direct-side-work`, clean, tip
  `6a90d6a9`. Planning complete. Strict validation passed. Archive rehearsal
  against local `main` `4bf8cfcc`: `passed`, no paths, whitespace checks 0.
  The one MODIFIED header matches; only *Direct edit from change worktree*
  differs. `skip_specs` unset, correct. Local `main` has moved past base
  `7b83bbb5`; not blocking.
- **Classification:** coverage effectively new (plan rewritten); rigor
  Verification; context-integrated Stage 1 in the presiding session.
- **Stage 1:** objective unchanged (no DIRECT edits in change lineage);
  the reduced plan is the minimum: one sentence, one scenario, a revert and a
  behaviour check. Revert by successor commit respects relied-upon commits.
  `branch-cleanup.test.mjs` stays in Automated Evidence 2 as a restored-base
  regression check. Documentation Plan is complete: managed entry only.
  - PR-1: Manual Check 2 lacked retry allowance and a stop. Fixed in place:
    three runs per prompt for setup/provider errors; failed verdicts are not
    retried.
  - PR-2: scratch setup and stop mechanism were underspecified (print mode
    runs tools). Fixed in place: disposable clone with local bare remote;
    Git state decides the verdict; exact prompts given.
  Both fixes implement confirmed meaning; no protected meaning changed.
- **Stage 2:** stable. Execution needs a separately approved Execute launch.


## Execution-admission correction / Stage 2

At `7ef45697`, Execute found that Decision 2's literal `ec6eea79`
restoration would remove accepted model-role updates from
`harness-workspaces.md`, merged at `f7a288c4`. The repository-wide comparison
would also count that merged delivery as this change's work.

**Review Finding PR-3:** accept, blocking now; plan correction. Use integrated
default `4bf8cfcc` for the eight restored paths and Automated Evidence 2's
comparison. This removes only the first delivery while preserving merged
accepted work. The other seven restored paths match `ec6eea79` exactly.

The owner approved the bounded correction and same-session re-review with
“Please go ahead.” after the assistant explained the changed baseline and
preservation of model-role updates. No new agent is needed for this bounded
review. Affected paths: `proposal.md`, `design.md`, `tasks.md`, and this record.
The rule, single spec delta, behaviour-check protocol, external-effect limits,
acceptance, non-goals and roadmap boundary stay unchanged. `skip_specs`
remains unset. No implementation has started.

Route: Change Update → Plan Review in this session → resume authorized
Change Execute → originating Change Review. Prior commits remain immutable;
use an `update:` successor. Validation: strict OpenSpec validation, exact
artifact diff and whitespace check; verify the chosen baseline includes the
merged accepted update. No prior corrected-delivery proof exists to invalidate.

Writing reconciliation: for proposal baseline, design restoration, task 1.1
and this record, replaced the ambiguous “restore base” instruction with the
pinned integrated default and its preservation condition. Retained commands,
labels and other approved text; no requirement or proof obligation weakened.


## Round 4: bounded baseline correction at `f6b19323`

Automatic return from Change Update under the existing Execute frame.
Coverage bounded; rigor Verification; context-integrated Stage 1. The owner
approved this same-session correction and re-review. No isolated reviewer
is needed for the pinned-baseline correction; no delivery is reviewed here.

Stage 1 checked the four-path diff, the original delivery's eight paths, and
`ec6eea79..4bf8cfcc`: only the placement standard among those eight contains
accepted merged updates. Restoring from `4bf8cfcc` removes the side-work
route without undoing the model-role change. Comparison against that same
integrated default excludes unrelated accepted work. The single rule and
spec scenario, Manual Check 2 and Human Acceptance 1 are unchanged. No new
finding or consequential choice remains. This is the smallest faithful fix:
no reverse-patch machinery, new workflow or additional test apparatus.

Strict validation passed. Archive rehearsal against `4bf8cfcc` passed with
no paths or detail and both whitespace checks at 0; `git diff --check` passed.
The spec delta is unchanged and `skip_specs` remains unset.

Stage 2: PR-3 resolved; corrected plan stable. Resume the already-authorized
Execute work in this session, as the owner requested; no fresh-agent launch.
Acceptance remains pending. Writing reconciliation: condensed the review to
the baseline claim, inspected evidence, unchanged obligations and result;
retained exact checkpoint and validation identifiers.
