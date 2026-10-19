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

### Automated Evidence 1: Overlapping requirement stops with fixed choices

A fixture in `tests/openspec-archive-rehearsal.test.mjs`: **T** and the
change each modify the same requirement of one accepted spec. The rehearsal
reports a non-mechanical result for that spec. Also a fixture where **T** and
the change modify different requirements of one spec and Git merges cleanly:
the spec-combination check passes. A third fixture where the Git merge is
clean but the merged spec differs from the archive of the delta applied to
**T** reports `spec-combination-mismatch` with the path.

### Automated Evidence 2: Completion lineage integrates through `./osgk integrate`

A fixture in `tests/default-branch-integration.test.mjs` with a bare remote:
a change branch with base **B**, accepted **A**, a mechanical merge of a
moved **T**, and completion commit **C**. Calling `./osgk integrate` with the
arguments design D2 specifies returns `integrated`, **M** has parents **T**
and **C**, and the remote default equals **M**. Passing only the **A..C**
paths stops with a scope error, which shows why D2 uses net paths.

### Automated Evidence 3: Existing behavior unchanged

`node --test tests/*.test.mjs`, strict OpenSpec validation, generator
`--check` and `git diff --check` pass.

### Limitations

Completion is a skill, not a command; the fixtures exercise the command
invocations the skill specifies, not a live agent completing a change. The
fixed judged-stop choices are procedure text and are checked at Human
Acceptance, not by exact-text tests.

### Human Acceptance 1

The owner reviews the revised Change Complete steps 11–13 and the judged-stop
choices, then accepts or rejects them.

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
