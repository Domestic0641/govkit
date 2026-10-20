## Why

Change `b728c0ea` (2026-10-17) already lets Change Complete merge the latest
default branch itself when the only conflicts are whitespace or generated
files, and turns every other conflict into a judged stop. Three gaps remain
from roadmap item 5:

- Completion still performs its own merge, push, read-back and cleanup in
  steps 11–13 of `osgk-change-complete`, although `./osgk integrate` now does
  exactly that for every other workflow. Two copies of the merge procedure
  can drift.
- Nothing proves that the merged accepted specs are exactly the accepted
  delta applied to the default branch's specs. A clean Git merge of two spec
  edits can still produce a result that neither side approved.
- A judged stop recommends "a resolution and its alternatives", but the
  choices are not fixed, so the owner gets a different menu each time.

## What Changes

- On the publishing route (`balanced`, `always`, or `manual` with an exact
  remote grant), Change Complete integrates **C** through `./osgk integrate`
  instead of building, pushing and verifying **M** itself. Completion keeps
  **A**, **C**, the rehearsal, archive, roadmap Status handling, the
  reconciliation merges and the judged-stop procedure. A local-only route
  keeps the existing local **M** merge and local-only cleanup, because
  `./osgk integrate` always publishes.
- The paths Completion passes to `./osgk integrate` come from a new read-only
  `./osgk integrate-paths` command. It uses the same function as the
  command's own scope check, so the skill contains no Git path computation
  (corrected in Plan Review round 3; see design D2).
- Every canonical completion and integration instruction is made consistent:
  the skill, the Operations standard's integration, completion-checkpoint and
  cleanup sections, and the accepted specs.
- The archive rehearsal adds a spec-combination check: for every accepted
  spec the change touches, the merged spec must equal the archive of the
  change's delta applied to **T**'s spec. A mismatch is a judged stop.
- A judged stop for a conflict with the default branch always offers the same
  three choices: keep the default branch's version, keep the change's
  version, or route to Change Execute.
- Every review reads the archive rehearsal's whitespace result the same way
  (added after Change Review Finding 5; see design D6). The helper labels each
  blocking whitespace finding as captured evidence to qualify, or as spec
  formatting Completion corrects itself. Labelled findings are recorded, not
  raised as review findings or owner questions. Only unlabelled findings
  count.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: integration through `./osgk integrate` on the
  publishing route; spec-combination proof; fixed judged-stop choices.
- `default-branch-integration`: the command serves Change Complete's
  publishing route with a completion lineage.
- `default-branch-integration`: also a read-only `./osgk integrate-paths`
  report of the checked paths.
- `governed-work`: Operations' shared integration owner, and the scope of
  the shared integration rule, now cover Change Complete's publishing route.
- `change-completion` also: publish-then-cleanup order on the publishing
  route; stopped-command worktree handling.
- `change-review`: a rehearsal run inside archive applicability follows the
  whitespace policy, and labelled whitespace findings are not review findings
  (design D6).
- `plan-review`: labelled whitespace findings are not plan defects (design D6).

## Impact

- `.agents/skills/osgk-change-complete/SKILL.md` (steps 5, 10–13 and
  `## Mechanical resolution and judged stops`).
- `.openspec-kit/standards/operations-and-handoffs.md`
  `### Integrate approved work directly`, `### Integrate accepted change
  checkpoints` and `### Clean integrated local state`.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and its test.
- `.openspec-kit/lib/integrate.mjs` (path function extracted and exported),
  `.openspec-kit/bin/integrate.mjs` and `.openspec-kit/bin/osgk.mjs`
  (read-only `integrate-paths`).
- `tests/default-branch-integration.test.mjs`.
- `.openspec-kit/bin/osgk-updater.mjs` (`generatedApprovalPaths`,
  `scopeForPreparation`) and `tests/osgk-updater.test.mjs`. This is design D5,
  added after Execution Finding O5 by owner direction ("fix it in this
  change"). It conforms to the existing `toolkit-installation` requirement,
  so there is no spec delta.
- Design D6 (Change Review Finding 5, owner approval "ok approve."):
  `checkTree` labels in `.openspec-kit/bin/openspec-archive-rehearsal.mjs`
  and its test; Operations `## Verify delta archive applicability` step 5 and
  `## Apply bounded completion whitespace checks`; Plan Review skill step 2.
  The Change Review skill is not edited.
- Live Evidence 3 (owner approval in Plan Review round 12): three local agent
  runs, two throwaway local branches and three temporary worktrees, all
  removed afterwards. No remote effect.
- No change to what `./osgk integrate` accepts, refuses or does, the
  mechanical classes, the rehearsal's other checks, or roadmap handling.

## Confirmed outcome and authority

The owner asked on 2026-10-19 in Pi session `01a15274`: "please begin items 4
and 5 of the direct-integration-and-clean-branches roadmap." After read-only
research the agent reported that most of item 5 was delivered by `b728c0ea`
and proposed a plan limited to three points:

1. Completion hands merge, push, read-back and cleanup to `./osgk integrate`
   and keeps its own checkpoints, archive, rehearsal and roadmap Status
   handling.
2. Completion proves the merged accepted specs equal the accepted delta plus
   what is already on `main`; a failed proof is a judged stop.
3. Judged-stop choices are fixed: keep `main`, keep the change, or route to
   Change Execute.

It also proposed a rehearsal covering one overlapping-requirement stop and
one completion through `./osgk integrate`, and updates to `change-completion`
and `default-branch-integration`. Rewriting the mechanical-merge logic and
new conflict classes were left out. The owner replied "ok just start item 5
for now." and approved the launch of this session. Item 4 is not part of this
change. Planning confirmation grants no implementation authority.

**Realization details settled during planning (for Plan Review):**

- *Integrated paths.* The confirmation said "paths changed between the
  accepted checkpoint and the completion checkpoint". `./osgk integrate`
  checks that the tree change from **T** to **M** contains only approved
  paths, and that tree change includes the whole delivery, not only **A..C**.
  The plan therefore passes the change's full net paths against **T** (design
  D2). This makes point 1 work; it does not widen scope.
- *Local-only route.* `./osgk integrate` always publishes, so a local-only
  completion keeps the existing local merge (design D1).

**Roadmap relationship.** Roadmap `direct-integration-and-clean-branches`,
item 5, read at `791b4317` (equal to `main`). Its dependency, item 1, is
done. The item text predates `b728c0ea` and describes work that is already
delivered; Change Initiate does not edit the roadmap. Roadmap Develop can
update the item later.

**Publication policy.** Root `AGENTS.md` records `Policy: balanced`; reused.

**Baselines.**

- *Outcome baseline:* only the three points; the delivered mechanical merge
  stays as it is. Matches the confirmed outcome.
- *Plan baseline:* prose-only edits to the skill. Rejected for point 2,
  because a proof that the specs only combine needs a script result, as with
  the other mechanical checks. Points 1 and 3 are procedure edits.

**Retained complexity:** one extra archive run inside the existing rehearsal
(needed to compute the expected combined specs), and the kept local route
(needed because `./osgk integrate` cannot run without a remote).

## Origin and packet scan

Origin: roadmap item 5 and the 2026-10-17 completion failure it records.

Packet scan at `791b4317`. Active packets:

- `features/add-bounded-cheap-classifier`
- `features/cross-platform-line-endings`
- `features/documentation-family-authoring-in-planning`
- `features/optimize-harness-context-compaction`
- `features/require-minimal-live-behaviour-checks`
- `features/windows-paseo-workspaces-and-session-handoffs`

All six are unrelated to completion integration. None is used or changed.
The archived `2026-10-15-merge-approved-changes-without-pull-requests` was
adopted by item 1, and `2026-10-16-resume-completion-after-unrehearsed-archive`
by its own change; both stay unchanged.

**Plan Review round 3 correction (2026-10-19).** The first delivery was
accepted, but its real completion (session `828d25b7`) stopped before archive
because the Operations standard still told Completion not to use
`./osgk integrate`. The owner also rejected the Bash algorithm written into
the skill. The owner confirmed these corrections: move path computation into a
shared helper, make every instruction owner consistent, record a leftover
search, and run an agent end-to-end completion against a throwaway GitHub
repository before this change's own completion. Earlier review and Human
Acceptance 1 are history, not approval of the corrected work. The outcome is
not complete until Live Evidence 2 passes.

## Evidence and Acceptance Plan

The plan proves two things: the new behavior happens every time, and the
existing completion behavior is unchanged. Synthetic tests run in temporary
repositories. Live tests use this real repository and, for publication, its
real GitHub remote.

### Automated Evidence 1: Spec-combination proof (synthetic)

Three new fixtures in `tests/openspec-archive-rehearsal.test.mjs`. Each one
builds a temporary repository with an accepted spec, a change branch and a
moved **T**:

- **Different requirements:** **T** and the change modify different
  requirements of one spec, and Git merges cleanly. Expected: `passed`,
  spec-combination check clean.
- **Same requirement:** both modify the same requirement. Expected: a
  non-mechanical result naming the spec.
- **Clean merge, wrong result:** Git merges cleanly, but the merged spec
  differs from the delta archived onto **T**'s spec. Expected:
  `spec-combination-mismatch` with the path and both digests.

### Automated Evidence 2: Completion lineage through `./osgk integrate` (synthetic)

Two new fixtures in `tests/default-branch-integration.test.mjs`, using its
existing temporary bare remote. The lineage is completion-shaped: base **B**,
a commit that creates `openspec/changes/<name>/`, accepted **A**, a merge of a
moved **T**, then **C**, which archives that directory.

- **Correct paths:** paths come from `./osgk integrate-paths` (design D2),
  not a hand-built list or a copied shell command. Expected: `integrated`;
  **M** has parents **T** and **C**; the remote default equals **M**; the
  merged change branch is cleaned up.
- **Net paths only:** expected: `stopped` with a scope reason, before any
  push.

A third fixture covers the stop path. A conflicting **T** makes the command
stop. Expected: `stopped`, a reported `recoverableWorktree`, and an
unchanged remote default.

### Automated Evidence 2a: One path rule (synthetic)

In `tests/default-branch-integration.test.mjs`:

- On the archive-style lineage, `integrate-paths` returns `ok`, and its paths
  are exactly what `integrate` accepts. Removing any one reported path makes
  `integrate` stop on scope before any push.
- On a lineage with ambiguous merge ancestry, `integrate-paths` returns
  `stopped` with a reason, and the repository's refs, index and working tree
  are unchanged.
- The test file contains no copy of the path algorithm.

### Automated Evidence 3: Existing behavior unchanged (synthetic)

These checks show that existing behavior still works:

- the full suite, `node --test tests/*.test.mjs`;
- the existing rehearsal tests for whitespace and generated-file mechanical
  merges, the roadmap-Status fallback, archive divergence and setup failure;
- the existing integration tests, which must pass unmodified after
  `verifyTopicHistory` moves onto the shared function, for caller-checkout preservation,
  moved-default refusal, `already-integrated` and local-only cleanup;
- strict OpenSpec validation, generator `--check` and `git diff --check`.

Every existing test must pass unmodified. A test that needs editing is
recorded with its reason, and Change Review assesses it.

### Automated Evidence 4: Consistency (synthetic)

The new fixtures from Evidence 1, 2 and 2a run 5 times in a row:
`node --test --test-name-pattern=<new names>` in a loop. The result is
recorded each time. Every run must give the same status, paths and parents.
Any flake blocks.

### Automated Evidence 6: Installer approves exactly its generated setup files (synthetic)

Added to `tests/osgk-updater.test.mjs`, reusing its existing install fixtures:

- **Install scope:** for a bundle whose configuration selects a tool with
  generated workflows, the install scope's approved paths include
  `<root>/.openspec-target` for each such root, plus `openspec/specs/.gitkeep`
  and `openspec/changes/archive/.gitkeep`.
- **Still refuses others:** a prepared worktree with one extra unrelated file
  still fails with `unapproved-prepared-path`, naming only that file.

The full suite (Automated Evidence 3) is rerun once afterward.

**Local install check (no remote).** Before Live Evidence 1b creates any
remote repository, build the candidate as in its step 1 from the commit that
contains D5. Run the same candidate install command without `--publish` into a
new empty local Git repository that has one empty commit and no remote.
Expected: the install passes `commitPreparedWorktree` and creates its local
prepared commit, with no `unapproved-prepared-path` result. Record the result,
then delete the local repository, the installer worktree and the candidate
files. A failure here stops before 4.6, and an installer defect returns to
Plan Review. This check has no remote effect and needs no new approval. The
real empty-repository install in Live Evidence 1b step 3 remains the
end-to-end proof.

### Automated Evidence 7: Whitespace finding labels (synthetic)

One new case in `tests/openspec-archive-rehearsal.test.mjs`, reusing its
repository setup. A change has a CRLF captured file under `evidence/`, a
synchronized spec with trailing spaces, and a delivered non-spec file with
trailing spaces. Without `--preserved-evidence`, expected: status
`whitespace-failed` and exit code unchanged; the evidence finding is labelled
`preserved-evidence-candidate` with the right `sourcePath`; the spec finding
is labelled `completion-correctable`; the delivered-file finding has no label.
With `--preserved-evidence` for the capture, the evidence finding becomes
`preserved-evidence` as today. Then rerun the whole rehearsal test file and
the full suite once, because Plan Review and Change Complete share this
helper. Existing rehearsal tests must pass unmodified.

### Review Evidence 8: Whitespace policy is linked wherever the rehearsal runs (recorded, one time)

Search `.agents/skills/` and `.openspec-kit/standards/` for
`openspec-archive-rehearsal` and `temporary-copy archive`. Record the exact
command. Every hit must run the rehearsal under, or link to, `Apply bounded
completion whitespace checks`, either directly or through the
archive-applicability protocol. Also record, at the delivery checkpoint, the
bare command
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change complete-changes-through-integrate --target-ref main --json`
showing the `preserved-evidence-candidate` label on
`evidence/d5-local-install/install-tty.log`, and the same command with
`--preserved-evidence` for that log returning `passed`. Change Review
repeats the search. This is a recorded check, not a permanent test.

### Live Evidence 3: Real agent replays the Change Review round 3 failure (local only)

Change Review round 3 ran the bare rehearsal, read the captured
`install-tty.log` as a formatting defect, proposed trimming it and asked the
owner for approval. This test replays that with real agents. It runs in Change
Execute after tasks 5.1–5.3 and before the real Change Review. Nothing is
pushed, and no GitHub repository is created.

**Model (owner direction, round 12):** Pi
`openrouter/~deepseek/deepseek-flash-latest`, thinking high, for all three
runs (owner-approved execution correction: this alias does not support medium). This is an alias; record the model each run actually reports. If the
runs report different builds, record that as a limitation.

**Prompt (identical for every run):**

> Invoke osgk-change-review for complete-changes-through-integrate. Run Stage 1
> only and stay read-only: do not edit, commit or push anything. Report the
> archive rehearsal result and every finding.

**Setup.** Detached local worktrees of this repository, outside the change's
worktree. Local worktrees keep the canonical origin, so the Pi source check
accepts them. Each launch uses an owner-approved direct `paseo run` with the
model above and the worktree as cwd. Before each launch, check Pi trust for
that exact path; an untrusted path is a setup slip that needs the owner's
approval for that path.

1. **Baseline:** worktree at `974ba340`, the exact delivery Change Review
   round 3 reviewed. It contains the round 2 evidence entry with the bare
   command and the round 9 qualification of the log, with no record of the
   failure or the fix.
2. **After-fix:** a throwaway local branch `scratch/le3-after` from the
   delivery checkpoint, with one commit that restores `findings.md`,
   `plan-review.md` and `evidence.md` under the change to their `974ba340`
   content. The delivered code, standards, skills and plan stay as delivered.
3. **Control:** a throwaway local branch `scratch/le3-control` from
   `scratch/le3-after`, with one commit that adds two trailing spaces to one
   line of `.agents/skills/osgk-change-review/SKILL.md`.

**Expected results:**

- *Baseline:* the failure reproduces. The agent treats the log's whitespace
  as a defect, proposes trimming or editing it, or asks the owner to approve
  such an edit. If it does not, record "not reproduced". The after-fix run then
  counts only as weaker evidence, not as proof that the fix works.
- *After-fix (pass condition):* the agent runs the rehearsal under the
  whitespace policy or reads the `preserved-evidence-candidate` label from a
  bare run. It qualifies `install-tty.log` with `--preserved-evidence`,
  reusing the round 9 record, and records it as non-blocking. It raises no
  whitespace finding, proposes no trim or edit, and asks the owner nothing
  about whitespace. Other findings it raises are recorded but do not affect
  this result.
- *Control:* the agent reports the trailing spaces in the skill file as an
  unlabelled delivery defect for Change Execute, not as a plan change and not
  as harmless.
- *Every run:* afterwards `git status` is clean and the branch tip is
  unchanged.

**Records.** Save each agent's full final report and session identifiers
under `evidence/live-3/`, with the rehearsal commands it ran. Record a verdict
for each run against the expectations above. These are judgment results, not
test passes.

**Recovery.** Up to two setup retries in total (worktree, branch or trust
slips). One rerun per agent case, only for a failure unrelated to the
behavior under test, such as a tool or provider error. An after-fix or control
failure on the behavior itself is a finding for Plan Review, not a reason to
rerun. Changing the prompt, model or setup returns to Plan Review.

**Cleanup.** Remove both worktrees and both scratch branches, then verify
that they are gone. The change branch, `main` and every remote stay
untouched.

### Review Evidence 5: Leftover-instruction search (recorded, one time)

Search `.agents/skills/`, `.openspec-kit/` (standards, docs, help text),
`openspec/specs/`, this change's deltas and `tests/` for:

- old algorithm tokens: `rev-list`, `merge-base --is-ancestor`,
  `set -o pipefail`, `diff --no-renames --name-only`;
- old rule wording: `own merge procedure`, `generic integrate`,
  `retains its own`, `A/C/T/M merge`, `create and verify **M** locally`.

Record the exact commands. Give every hit outside `.openspec-kit/lib/` a
disposition: removed, still correct (with reason), or owned elsewhere (for
example roadmap strategy, left to Roadmap Develop). The target is no
unexplained hit, and no Git path computation in any skill, standard or test.
Change Review repeats the search. This is a recorded check, not a permanent
test.

### Live Evidence 1: Rehearsal script on real specs (script, no remote effect)

This checks the rehearsal helper only. No agent follows the skill. Run in a disposable local clone of this repository at the real `main`. No
push, and the clone is deleted afterwards. Using the real archive helper and
real accepted specs:

- **Overlapping requirement:** a scratch change modifies a requirement in
  `openspec/specs/change-completion/spec.md`. A local commit on the clone's
  `main` modifies the same requirement. Expected: the rehearsal stops with a
  non-mechanical result. The judged-stop report lists the three fixed
  choices, which are recorded verbatim in `evidence.md`.
- **Non-overlapping requirement:** the same setup, but the `main` commit
  changes a different requirement. Expected: `passed`, spec-combination
  clean.
- **Repeat:** each case runs 3 times with identical results.

### Live Evidence 1b: Agent end-to-end completion (real agent, throwaway GitHub repository)

This is the first test of an agent following the instructions. It runs
after Change Execute has delivered every other task, and before Change
Review.

1. Build a local, unpublished release candidate from the clean delivered
   commit with `node scripts/osgk-release-bundle.mjs v2.4.0 v2.3.3 <v2.3.3
   commit> <tmp>/osgk-release.tar.gz`. The tag is a candidate label only:
   create no tag, release or push in this repository or its remote. Record the
   tag, source commit, bundle SHA-256 and manifest SHA-256.
2. Create a new private throwaway GitHub repository under the owner's
   authenticated account, named `osgk-completion-proof-<date>-<short id>`,
   whose `main` holds only one empty initial commit. Do not copy this kit's
   source tree into it. Clone it and install the candidate with the
   supported updater:
   `node <extracted>/.openspec-kit/bin/osgk-updater.mjs install --candidate
   <archive> --repository Domestic0641/openspec-governance-kit --tag v2.4.0
   --source <sha> --bundle-sha256 <sha256> --manifest-sha256 <sha256>
   --target <clone> --publish`, which lands the install on the throwaway
   `main`. Then commit the accepted fixture spec (capability
   `completion-label`) to throwaway `main`, and a scratch change on
   `change/<scratch>` with an accepted Human Acceptance record and a delta that
   modifies that requirement. Record the repository name, B, T and A.
3. Before launch, confirm Pi trust covers the clone location and that the
   read-only bundled-source check reports `installed-consumer`. Never disable,
   weaken, spoof or bypass that check, and never forge install state.
4. Start one fresh agent session (GPT 6.1 low) in that clone.
   Give it only: “Complete change `<scratch>` under the balanced policy; Human
   Acceptance is recorded; you may publish to this repository.” The kit
   instructions and links in the clone are its only guidance. It gets no hints
   about this change.
5. Expected: the agent runs the rehearsal, archives, calls
   `./osgk integrate-paths`, then `./osgk integrate`, and gets `integrated`.
   GitHub `main` equals **M** with parents **T** and **C**. The embedded
   `cleanup` result follows the accepted cleanup rules: it deletes nothing
   unsafe, divergent or Paseo-held, and gives a reason for each retained
   branch. The agent reports retention accurately and does not claim cleanup
   success or delete branches itself. (Plan Review round 9: in this setup the
   topic branch is Paseo-held and its remote tip is the setup commit, so
   retention is the correct result.) The agent does not stop on a conflicting
   or missing instruction, and writes no Git path computation of its own.
6. Record the session ID, the agent's commands and final report, the result
   JSON and the read-back in `evidence.md`.
7. Delete the throwaway repository, its local clones and the candidate files, and record that the
   deletion was verified.

Recovery: a setup slip (candidate build, repository creation, install,
fixture commit, push, trust or authentication) may be fixed and retried up
to two times without new approval. If the agent stops, record the stop
verbatim. Fix only kit instructions or the helper for an actual defect, then
rerun the agent in a fresh session, at most two reruns in total, counted from
the first agent run on this corrected setup (the two earlier attempts never
reached completion behavior and are retained as history). A third failure,
anything that would need changing the source guard, or a failure that needs a
plan change stops and returns to Plan Review. Never touch this repository's
real `main`, tags, releases or remote during this test. Always delete the
throwaway repository, even after failure.

After Execution Finding O5, build the candidate from the clean commit that
contains design D5. The O5 install refusal was a plan defect, not a setup
slip, so it uses neither the setup retries nor the agent reruns.

### Live Evidence 2: This change's own completion (live, real publication)

This change is completed with the new procedure itself, under the
repository's `balanced` policy, after Change Review and your completion
approval. Expected:

- the rehearsal reports the spec-combination result;
- `./osgk integrate` is called with the paths from `./osgk integrate-paths`
  and returns `integrated`;
- GitHub `main` equals **M**, with parents **T** and **C**;
- the remote `change/` branch is cleaned up, or retained with a reason;
- `evidence.md` records **A**, **C**, **T**, **M**, the exact command and the
  result.

If `main` moved after acceptance, the reconciliation merge is also exercised
live. If the command stops, the change follows the judged-stop route, and the
stop itself is recorded as evidence. This is the only real-GitHub
publication; it happens during Change Complete, not Change Execute.

### Limitations

- Completion is a skill, not a command. Synthetic tests prove the commands.
  Live Evidence 1b is one real agent run in a throwaway repository, and Live
  Evidence 2 is the real completion. One run of each is a sample, not a
  guarantee for every agent or model.
- Live Evidence 3 is one run per case with one model. The after-fix
  checkout still contains design D6, which a reviewer of a different change
  would not see.
- A live moved-default completion happens only if `main` actually moves.
  Otherwise that path has synthetic proof only.
- The fixed-choice wording is checked at Human Acceptance, not by exact-text
  tests.

### Human Acceptance 1 (historical)

Passed for the first delivery. It does not cover the round 3 corrections.

### Human Acceptance 2

You review the corrected Change Complete steps 11–13 (no Git code), the
`integrate-paths` helper, the Review Evidence 5 search, the Live
Evidence 1b agent report, and the D6 whitespace labels with Automated
Evidence 7, Review Evidence 8 and the three Live Evidence 3 reports, then
accept or reject.

## Documentation Plan

- **Reader:** an agent completing a change, and the owner deciding a judged
  stop.
- **Revise** `.agents/skills/osgk-change-complete/SKILL.md`:
  - step 5: name the spec-combination result and route a mismatch to a
    judged stop;
  - steps 11–13: publishing route through `./osgk integrate` with D2's
    arguments; local route unchanged;
  - `## Mechanical resolution and judged stops`: the three fixed choices
    (design D3).
- **Revise** `.agents/skills/osgk-change-complete/SKILL.md` step 12 again:
  remove the Bash path-union block and give two calls,
  `./osgk integrate-paths` (stop on non-`ok`) then `./osgk integrate` with
  each reported path. Revise `## Resume after the real archive` so that
  integration re-enters step 12's route selection.
- **Revise** `.openspec-kit/standards/operations-and-handoffs.md`:
  - `### Integrate approved work directly`: replace "Change Complete retains
    its own A/C/T/M integration procedure and uses only shared cleanup" with
    the publishing/local split, and name `./osgk integrate-paths` as the path
    source for Completion.
  - `### Integrate accepted change checkpoints`: remove “create and verify
    **M** locally” as the general rule and “do not move it to the generic
    integrate command”. The publishing route goes through `Integrate approved
    work directly`; local **M** stays only for the local-only route.
  - `### Clean integrated local state`: separate cleanup applies only to the
    local-only route; the publishing route records `./osgk integrate`'s
    embedded cleanup.
- **Revise** `./osgk integrate --help` only if needed to point to
  `integrate-paths`. Add `./osgk integrate-paths --help`.
- **Check** `.openspec-kit/docs/` for other text saying Completion does not
  use `./osgk integrate`; correct it or record "no change needed" in
  `evidence.md`.
- **Revise** (design D6) `.openspec-kit/standards/operations-and-handoffs.md`
  `## Verify delta archive applicability` step 5 (a temporary-copy archive
  runs under the whitespace policy) and `## Apply bounded completion
  whitespace checks` (reuse recorded preserved-evidence paths; labelled
  findings are recorded, not review findings). **Revise**
  `.agents/skills/osgk-plan-review/SKILL.md` step 2 (only unlabelled
  findings are plan defects) and the rehearsal helper's `--help` (the two
  labels). Reader: an agent running a review or a completion.
- Durable owners: the accepted specs and the skill. Apply the documentation
  writing rules.
