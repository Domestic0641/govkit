## Context

`osgk-change-complete` steps 11–13 build no-fast-forward merge **M** (first
parent **T**, second parent **C**), publish it, read it back and then call
`./osgk branch-cleanup`. `./osgk integrate`
(`.openspec-kit/lib/integrate.mjs`) does the same for Capture, Roadmap and
upgrades: it fetches and compares **T**, checks source scope while excluding
proven default imports, builds **M** in a temporary worktree, checks parents
and tree scope, pushes once with a bound old tip, reads back and runs shared
cleanup. It always publishes; it has no local-only mode.

The archive rehearsal (`.openspec-kit/bin/openspec-archive-rehearsal.mjs`,
`rehearse`) archives the change in a quarantined copy of `HEAD` and then
checks the prospective merge with **T** through `checkTree`, which classifies
conflicts as `whitespace`, `generated` or `judgment`. A clean Git merge of
two spec edits passes `checkTree` without any check that the result is what
the delta means.

## Goals / Non-Goals

**Goals:** one merge/push/read-back implementation on the publishing route;
a script proof that merged accepted specs only combine the delta with **T**;
the same three judged-stop choices every time.

**Non-Goals:** changing `./osgk integrate`, the mechanical classes, the
rehearsal's other checks, roadmap Status handling, the resume route, or
item 4. No new conflict class, rebase or force push.

## Decisions

### D1. Route split

- **Publishing route** (`balanced`, `always`, or `manual` with an exact
  remote grant for this completion): step 11 keeps every existing recheck and
  reconciliation, then calls `./osgk integrate` (D2) instead of creating
  **M** itself. Step 12's publication and read-back are the command's.
  Step 13's cleanup is the command's embedded cleanup; Completion records its
  `cleanup` result and does not call `branch-cleanup` again.
- **Local-only route** (`manual` without a remote grant, or no compatible
  remote): unchanged. Completion creates local **M** and runs
  `./osgk branch-cleanup --local-only --integration-tip <M> --default-branch <name>`.

Why: `./osgk integrate` cannot run without publishing, and adding a local
mode to it is outside the confirmed scope.

Result handling: `integrated` or `already-integrated` with verified
publication is success; record **M** from the result. `stopped` before a
merge leaves **C** unchanged: record the reason; a moved default returns to
step 11's reconciliation, at most once, and otherwise gives a judged stop.
A merge conflict reported by the command is a judged stop (D3);
reconciliation stays in Completion before the call. `partial` with verified
publication preserves it and reports cleanup residue. Never retry a possibly
completed push. When the result has a non-null `recoverableWorktree`,
Completion reports its path with the result. It does not call the command
again until that worktree is released under the existing recovery or
cleanup rules.

Order on the publishing route: the command publishes and reads back, then
cleans up. The local route keeps Completion's local merge, then cleanup.
The accepted "Balanced and always policies…" requirement is changed to match.

### D2. Integrate arguments

```sh
./osgk integrate --branch change/<name> --tip <C> --base <B> \
  --expected-default <T> --path <p> ... --json
```

- **B** is the change's qualified planning base recorded at initiation (an
  ancestor of **A**).
- **T** is the freshly qualified default tip used in step 11.
- Paths are the union of exactly what the command checks
  (`verifyTopicHistory` in `.openspec-kit/lib/integrate.mjs`):
  - the net diff `git diff --no-renames --name-only $(git merge-base <T> <C>) <C>`;
  - for each commit in `git rev-list <C> ^<B> ^<T>`, its
    `git diff --no-renames --name-only <parent> <commit>`, where the parent
    is the default-side parent of a merge (a parent that is an ancestor of
    **T**) and otherwise the only parent.

  The per-commit part is needed because the archive deletes
  `openspec/changes/<name>/**`. Those files are in neither the merge base
  nor **C**, so they are missing from the net diff, but commits create and
  delete them. **A..C** alone is not enough either, because **M** also
  carries the delivered implementation. The skill gives this as one exact
  shell command; Automated Evidence 2 runs that same command.
- Add `--release-file`/`--operation-id` only with the existing shared release
  evidence from step 13.

### D3. Fixed judged-stop choices

For a conflict or failed proof involving the default branch, the judged-stop
report always lists these three choices, then recommends one:

1. **Keep the default branch's version** for the named paths.
2. **Keep the change's version** for the named paths.
3. **Route to Change Execute** (then Update and Review as the existing rules
   require).

Choices 1 and 2 are non-serious only when Completion judges that accepted
meaning is unaffected; the existing owner-grant rule applies. A choice that
changes accepted meaning is always choice 3. Other judged stops (archive
warnings, setup failures) keep their existing report.

### D4. Spec-combination proof in the rehearsal

After the existing rehearsal passes its merge check, `rehearse` runs the
same pinned archive a second time in another quarantined copy whose
`openspec/specs` comes from **T** and whose change directory comes from
`HEAD`. For each spec path the change's delta touches, it compares the bytes
in the prospective merge tree with that second archive's output (after the
same whitespace policy). Any difference returns
`spec-combination-mismatch` with the paths and both digests; a second-archive
failure returns that result. Both are judged stops under D3. The result field
is added to the JSON; other results are unchanged.

For step 11 after the real archive (no active change to rehearse): if
**T**'s `openspec/specs` changed since the rehearsal's **T** in a path the
change also changed, Completion gives a judged stop instead of merging.

## Risks / Trade-offs

- A second archive run makes the rehearsal slower; it runs once per
  completion.
- Two routes remain (publishing and local). The local route is rarely used
  and already tested.
- Byte comparison may flag a harmless formatting difference; that becomes a
  judged stop the owner can resolve with choice 1 or 2.

## Specification impact

Behavior changes, so delta specs are required:

- `change-completion`: rename and modify "Completion invokes shared cleanup
  without replacing its merge procedure"; modify "Completion verifies merge
  parents on direct and required-PR routes" and "Completion resolves
  mechanical problems and reports judged stops"; add the spec-combination
  requirement.
- `default-branch-integration`: add one requirement for the completion
  lineage. Every other requirement there is unchanged and compatible.
- `governed-work`: modify "Shared integration and cleanup have one
  procedural owner", which currently forbids Completion from using
  `./osgk integrate`.
- `change-completion`: also modify "Balanced and always policies publish and
  reconcile the integrated result" (order on the publishing route).
- Checked and unchanged-compatible: `change-completion` "Change Complete
  integrates and cleans the governed lineage safely" and "Local completion
  supplies its qualified default explicitly" (they describe outcomes, not who
  performs the merge).
