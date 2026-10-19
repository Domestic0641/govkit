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
- The archive rehearsal adds a spec-combination check: for every accepted
  spec the change touches, the merged spec must equal the archive of the
  change's delta applied to **T**'s spec. A mismatch is a judged stop.
- A judged stop for a conflict with the default branch always offers the same
  three choices: keep the default branch's version, keep the change's
  version, or route to Change Execute.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: integration through `./osgk integrate` on the
  publishing route; spec-combination proof; fixed judged-stop choices.
- `default-branch-integration`: the command serves Change Complete's
  publishing route with a completion lineage.
- `governed-work`: Operations' shared integration owner now covers Change
  Complete's publishing route.
- `change-completion` also: publish-then-cleanup order on the publishing
  route; stopped-command worktree handling.

## Impact

- `.agents/skills/osgk-change-complete/SKILL.md` (steps 5, 10–13 and
  `## Mechanical resolution and judged stops`).
- `.openspec-kit/standards/operations-and-handoffs.md`
  `### Integrate approved work directly`.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and its test.
- `tests/default-branch-integration.test.mjs`.
- No change to `./osgk integrate` behavior, the mechanical classes, the
  rehearsal's other checks, or roadmap handling.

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

- **Correct paths:** paths are computed with the exact shell command the
  skill specifies (design D2), not a hand-built list. Expected: `integrated`;
  **M** has parents **T** and **C**; the remote default equals **M**; the
  merged change branch is cleaned up.
- **Net paths only:** expected: `stopped` with a scope reason, before any
  push.

A third fixture covers the stop path. A conflicting **T** makes the command
stop. Expected: `stopped`, a reported `recoverableWorktree`, and an
unchanged remote default.

### Automated Evidence 3: Existing behavior unchanged (synthetic)

These checks show that existing behavior still works:

- the full suite, `node --test tests/*.test.mjs`;
- the existing rehearsal tests for whitespace and generated-file mechanical
  merges, the roadmap-Status fallback, archive divergence and setup failure;
- the existing integration tests for caller-checkout preservation,
  moved-default refusal, `already-integrated` and local-only cleanup;
- strict OpenSpec validation, generator `--check` and `git diff --check`.

Every existing test must pass unmodified. A test that needs editing is
recorded with its reason, and Change Review assesses it.

### Automated Evidence 4: Consistency (synthetic)

The new fixtures from Evidence 1 and 2 run 5 times in a row:
`node --test --test-name-pattern=<new names>` in a loop. The result is
recorded each time. Every run must give the same status, paths and parents.
Any flake blocks.

### Live Evidence 1: Real-repository rehearsal (live, no remote effect)

Run in a disposable local clone of this repository at the real `main`. No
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

### Live Evidence 2: This change's own completion (live, real publication)

This change is completed with the new procedure itself, under the
repository's `balanced` policy, after Change Review and your completion
approval. Expected:

- the rehearsal reports the spec-combination result;
- `./osgk integrate` is called with the skill's exact paths command and
  returns `integrated`;
- GitHub `main` equals **M**, with parents **T** and **C**;
- the remote `change/` branch is cleaned up, or retained with a reason;
- `evidence.md` records **A**, **C**, **T**, **M**, the exact command and the
  result.

If `main` moved after acceptance, the reconciliation merge is also exercised
live. If the command stops, the change follows the judged-stop route, and the
stop itself is recorded as evidence. This is the only real-GitHub
publication; it happens during Change Complete, not Change Execute.

### Limitations

- Completion is a skill, not a command. Synthetic tests prove the commands
  and the exact arguments the skill specifies. Live Evidence 2 is the single
  real end-to-end agent completion.
- A live moved-default completion happens only if `main` actually moves.
  Otherwise that path has synthetic proof only.
- The fixed-choice wording is checked at Human Acceptance, not by exact-text
  tests.

### Human Acceptance 1

You review the revised Change Complete steps 11–13 and the judged-stop text.
You also review the Live Evidence 1 report, then accept or reject.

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
- **Revise** `.openspec-kit/standards/operations-and-handoffs.md`
  `### Integrate approved work directly`: replace "Change Complete retains its
  own A/C/T/M integration procedure and uses only shared cleanup" with the
  publishing/local split.
- **Check** `.openspec-kit/docs/` for other text saying Completion does not
  use `./osgk integrate`; correct it or record "no change needed" in
  `evidence.md`.
- Durable owners: the accepted specs and the skill. Apply the documentation
  writing rules.
