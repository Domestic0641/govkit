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

**Non-Goals:** changing what `./osgk integrate` accepts, refuses or does
(D2 only extracts its path rule into a shared function and adds a read-only
report), the mechanical classes, the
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

### D2. Integrate arguments and the path helper

*Revised in Plan Review round 3. The earlier D2 put a Bash path-union
algorithm in the skill and copied it into a test. That version is
superseded.*

Completion makes two calls:

```sh
./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json
./osgk integrate --branch change/<name> --tip <C> --base <B> \
  --expected-default <T> --path <p> ... --json
```

- **B** is the change's qualified planning base recorded at initiation (an
  ancestor of **A**).
- **T** is the freshly qualified default tip used in step 11.
- `integrate-paths` reports exactly the paths that `integrate` checks. Pass
  each reported path as one `--path`. Do not add, remove or substitute paths
  (for example **A..C** or the net diff alone). Any status other than `ok`
  stops before `integrate`, and the skill reports it with step 12's
  judged-stop or setup-failure route.

**Implementation.** In `.openspec-kit/lib/integrate.mjs`, add an exported
`checkedTopicPaths(root, base, tip, target)`. It returns the sorted, unique
union of:

- the net diff from the unique `merge-base --all <tip> <target>` to the tip;
- for each commit in `rev-list <tip> ^<base> ^<target>`, its diff against the
  parent that `verifyTopicHistory` uses today (the default-side parent of a
  merge, the later of two default-side parents, otherwise the only parent).

It keeps today's refusals: an ambiguous merge base, octopus ancestry,
ambiguous default parents and a missing reviewed parent. `verifyTopicHistory`
then checks that every path in `checkedTopicPaths` is in the approved paths.
The command's accepted and rejected inputs stay the same; the check and the
report now share one function. `./osgk integrate-paths` is a read-only
subcommand (dispatched in `.openspec-kit/bin/osgk.mjs`, entry in
`.openspec-kit/bin/integrate.mjs`, `--help` text). It validates the three
exact commit IDs, never fetches, writes or publishes, and returns
`{schema: "osgk-integrate-paths/v1", status: "ok" | "stopped", paths, reason}`.
A path that would fail `integrate`'s `--path` safety check makes the result
`stopped` rather than being reported. A `stopped` result exits non-zero.

**Logic ownership.** Every computation the old step 12 asked the agent to do
now has one owner:

| Logic | Owner |
| --- | --- |
| Net diff from the merge base | `checkedTopicPaths` |
| Per-commit diffs and topic commit list | `checkedTopicPaths` |
| Choosing a merge's default-side parent | `checkedTopicPaths` (same rule as the check) |
| Refusing ambiguous, octopus or parentless ancestry | `checkedTopicPaths` |
| Stopping on Git failure (formerly pipefail) | `checkedTopicPaths` (throws → `stopped`) |
| Rejecting unsafe path encodings | `integrate-paths` (same validator as `--path`) |
| Sorting and removing duplicates | `checkedTopicPaths` |
| Merge, parents, push, read-back, cleanup | `./osgk integrate` (unchanged) |
| Choosing the publishing or local-only route | Skill (policy and authority judgment) |
| What a `stopped`/`partial` result means and when to ask the owner | Skill (judged stop) |

The skill and tests contain no Git path computation. On this route the paths
come from the accepted lineage itself, so `integrate`'s scope check protects
against lineage or tip movement and unexpected merge content, not against an
over-broad delivery. The A/C rechecks, the rehearsal and the exact tip
binding remain the safeguards for that.

Alternatives rejected: fixing only the prose kept code in the skill and the
drift found in round 3. Letting `integrate` derive its own paths would remove
the independent approved-path check for Capture, Roadmap and upgrade callers
and change their contract.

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

### D5. Installer approves its own generated setup files (Execution Finding O5)

Live Evidence 1b needs a supported install into an empty repository. The
installer currently refuses three files that its own OpenSpec integration
generates, so that install cannot finish. The accepted `toolkit-installation`
requirement "Consumers preserve corrected release and approval inputs" already
requires the frozen publication set to include "exact generated outputs". This
decision restores that behavior; it adds no new behavior.

In `.openspec-kit/bin/osgk-updater.mjs`, `generatedApprovalPaths` adds
`<root>/.openspec-target` for each repository-local skill root it already
derives from the bundle's compatibility and generation configuration. It adds
this only when that root also receives generated workflows.
`scopeForPreparation` adds `openspec/specs/.gitkeep` and
`openspec/changes/archive/.gitkeep` only for `action === 'install'`, alongside
the existing `openspec/config.yaml`. The paths come from the bundle and the
action, never from what the integration actually wrote. `commitPreparedWorktree`
is unchanged and still refuses any other path. Upgrade scope is unchanged.

Rejected: approving whatever the integration produced (this is the
actual-output-as-approval that the requirement forbids); preseeding the
throwaway repository; bypassing the check. Each would either weaken the guard
or fail to test the supported route.

### D6. Whitespace finding labels for every review (Change Review Finding 5)

Change Review ran the archive rehearsal without the whitespace policy and
treated a captured terminal log as a formatting defect. The fix makes every
caller read the same policy and gives each whitespace finding a label from
code, so no reviewer has to judge "is this harmless?" by reading prose.

1. **Labels.** In `checkTree` (`.openspec-kit/bin/openspec-archive-rehearsal.mjs`),
   each finding whose disposition is `blocking` may get a `hint` object:
   - `{kind: "preserved-evidence-candidate", sourcePath}` when its path is
     under `<archivePath>/evidence/`. `sourcePath` is the matching
     `openspec/changes/<change>/evidence/...` path to pass with
     `--preserved-evidence`.
   - `{kind: "completion-correctable"}` when its path is under
     `openspec/specs/`, its message is `trailing whitespace.` or
     `new blank line at EOF.`, and the existing `eligibleWhitespace` rules,
     applied to that file's text in the checked tree, remove that exact
     problem (the line's trailing spaces or tabs, or the terminal blank lines).
     Fenced code, indented code and Markdown hard breaks stay unlabelled
     because `eligibleWhitespace` keeps them.
   - No `hint` for anything else.
   Status, exit code, `disposition`, `paths` and fail-closed behavior are
   unchanged. The helper qualifies and edits nothing. `--help` describes the
   two labels and says the caller must qualify evidence or let Completion
   correct its own output.
2. **Policy owner.** Operations `## Verify delta archive applicability`
   step 5: a temporary-copy archive is run with the rehearsal helper under
   `## Apply bounded completion whitespace checks`. Operations whitespace
   policy step 1: later checks of the same change reuse preserved-evidence
   source paths recorded by earlier rounds (`plan-review.md`, `findings.md`
   or `evidence.md`). The helper re-proves bytes every run. Requalify only
   when an evidence role changes. A new step in that policy states the label
   rule: labelled findings are recorded and are not review findings;
   unlabelled findings keep their existing owners.
3. **Reviews.** The Change Review skill is unchanged; its step 7 already loads
   the archive-applicability protocol. Plan Review step 2 changes one
   sentence: `whitespace-failed` is a plan defect only when a finding has no
   label.

Rejected: Change Review fixing the files (review writes only its records,
and an edit would change the commit under review); a skill-only reminder
(round 3 failed by copying a command from an old record, which a skill line
would not stop); a new helper status (would change every caller's result
handling).

## Risks / Trade-offs

- D6 labels are advice from the helper. A label never changes a status, so
  a caller that ignores labels still fails closed.

- `integrate-paths` derives approved paths from the lineage, so it is not an
  independent scope approval (see D2). Completion's earlier checks carry
  that.

- A second archive run makes the rehearsal slower; it runs once per
  completion.
- Two routes remain (publishing and local). The local route is rarely used
  and already tested.
- Byte comparison may flag a harmless formatting difference; that becomes a
  judged stop the owner can resolve with choice 1 or 2.

## Specification impact

Behavior changes, so delta specs are required:

- D6: `change-review` MODIFIED "Stage 1 invokes the archive-applicability
  protocol before acceptance readiness" (two added scenarios), and
  `plan-review` MODIFIED "Plan Review rehearses the archive on every round"
  (labelled findings are not plan defects; one scenario narrowed, one added).
  Both keep every existing scenario.
- D5 needs no delta: it brings the installer into line with the existing
  `toolkit-installation` requirement on exact generated outputs.

- `change-completion`: rename and modify "Completion invokes shared cleanup
  without replacing its merge procedure"; modify "Completion verifies merge
  parents on direct and required-PR routes" and "Completion resolves
  mechanical problems and reports judged stops"; add the spec-combination
  requirement.
- `default-branch-integration`: add one requirement for the completion
  lineage. Every other requirement there is unchanged and compatible.
- `governed-work`: modify "Shared integration and cleanup have one
  procedural owner", which currently forbids Completion from using
  `./osgk integrate`, and "The integration rule stays scoped to governed
  change integration", which still limits the shared rule to Capture, Roadmap,
  installation and upgrade (missed before round 3).
- `default-branch-integration`: the ADDED requirement also covers
  `./osgk integrate-paths`.
- `change-completion`: also modify "Balanced and always policies publish and
  reconcile the integrated result" (order on the publishing route).
- Checked and unchanged-compatible: `change-completion` "Change Complete
  integrates and cleans the governed lineage safely" and "Local completion
  supplies its qualified default explicitly" (they describe outcomes, not who
  performs the merge).
