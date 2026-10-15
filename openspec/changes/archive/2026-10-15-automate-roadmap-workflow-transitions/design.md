# Design: automate roadmap workflow transitions

## Context

The kit separates strategy (roadmaps) from change lifecycle. Two rules overreach. Paseo session-placement equality, intended for change lifecycle mutation, is also applied to the roadmap lane. Change Complete's ban on roadmap writes also blocks the one fact completion owns: the item is done. See [proposal](proposal.md) for origin and authority.

## Goals / Non-Goals

**Goals:** a roadmap request works from any workspace without restarting; a completed roadmap-origin change marks its item Done; material strategy follow-up starts automatically; the status vocabulary shrinks to `Proposed`/`Done`.

**Non-goals:** new helpers or workspace management, automatic objective archive or successor selection, rewriting existing roadmap files, and any weakening of review, confirmation, publication or Git safety.

## Decisions

### D1. Scope session placement to change lifecycle mutation

`workflow-rules.md` (placement paragraph) and governed-work's "Only the destination session applies Paseo session placement checks" apply only to change-relative lifecycle mutation (planning, update, execution, review records, completion). For the roadmap lane:

- The current session may run commands with the qualified roadmap worktree as their working directory. That is the lane's placement mechanism, not a substitute for it.
- Destination qualification is unchanged. It covers the repository/common directory, verified default B, unique `roadmap/<identity>` branch and worktree, ownership, occupancy, active operations and scope.
- A roadmap worktree never qualifies change mutation.

In `harness-workspaces.md`, the trailing sentence "A Paseo destination's actual startup cwd and `PASEO_AGENT_CWD` must identify that separately qualified workspace" is replaced. The replacement says this requirement applies only to an owner-started fresh session created through step 5's fallback. Otherwise the current session operates by command cwd.

In Roadmap Develop's "Placement and separate publication" section, "actual session admission" and "without provider launch or command-cwd substitution" are replaced with "destination admission" and "without provider launch".

Rejected alternative: a roadmap Paseo helper or auto-launch. It adds machinery the documented process never needed.

### D2. Governance placement projection for roadmap targets

`classifyPlacement` in `.openspec-kit/lib/agent-action-runtime/targets.mjs` returns `{status: 'roadmap-isolated-workspace', currentBranch, requiredBranch: null}` for `target.kind === 'roadmap'`. The command's existing rendering then reads "expected workflow-qualified. Checkout admission belongs to the receiving workflow". This matches the existing `change-initiate-creation` pattern. `qualifyTarget`/`qualifySelectedTarget` keep `requiredBranch` unchanged; it remains the default branch B used as the base. Only the display classification changes. This is the existing-projection correction allowed by governed-work "Roadmap placement corrections stay limited to existing projections".

### D3. Completion writes the origin item's Status in C

Inputs: the change's recorded roadmap origin (proposal "Origin" or trace: roadmap collection and item heading) and the freshly qualified integration target T.

**Edit unit.** The item's whole Status list item: the `- **Status:**` marker line plus any following indented continuation lines, up to the next list item, heading or blank line. A replacement is always the single line `- **Status:** Done; [<change-name>](<relative link to archived change>).`

**When.** In Change Complete, before the step 5 practice archive, so the rehearsed tree contains the edit. The step 8 reconciliation reuses the prepared result.

1. If the change is standalone or records no exact item, record a no-op.
2. Read `roadmaps/<collection>/roadmap.md` **at T** (`git show T:<path>`). Locate the item. If T lacks the collection or item, the heading is ambiguous, or the item does not have exactly one Status list item, write nothing and treat the case as material (D4).
3. Before preparation, preserve the exact entry-state file bytes or absence;
   do not overwrite unrelated dirt. Otherwise write T's version of that file, with only the edit unit replaced, into the completion working tree. The resulting file equals T's except for the edit unit, so it carries no older branch strategy into default and reverts nothing T added.
4. Run the step 5 practice archive with this edit present, selecting that file
   with `--roadmap-file roadmaps/<collection>/roadmap.md`. On every non-passing
   result, restore the exact entry-state bytes or remove only the file this
   preparation created if it was absent. Record the result and restoration;
   failed or uncertain restoration stops with the actual residual state.
   For `merge-conflict` only on that roadmap file, then rerun without selection
   and record material D4 input. Do not restart Execute or Review for that case.
   Every other failure retains the existing step 5 stop and correction route.
5. If T's edit unit already says Done for this change, record a no-op.

**Practice-archive input (B1 correction).** Extend the existing
`.openspec-kit/bin/openspec-archive-rehearsal.mjs`, not a new helper. Its optional
single `--roadmap-file <repository-relative path>` input selects the prepared
`roadmaps/<collection>/roadmap.md`; the exported `rehearse` function accepts the
same optional file after its existing arguments. Without it, preserve existing
behavior. The completion skill supplies it only when an actual status edit was
prepared; standalone/no-write/already-Done cases omit it. On the conflict
fallback, restore the preparation-entry state and omit the option for the rerun.

Before copying the selected file into the quarantined index, require the exact
roadmap path shape, a regular tracked source at HEAD or (only when absent at
HEAD) at the qualified T, repository containment and no working-file or parent
symlink. Reject a nonregular source at HEAD rather than substituting T. Reject
absence at both refs or a nonregular T source. Invalid, missing, multiple or out-of-scope input returns
`setup-failed`; do not broaden to arbitrary dirty files. Hash the file with its
repository attributes and tracked mode into the existing quarantined object
store/index before writing the prospective tree, adding the selected path there
when it is absent from HEAD. The real index, refs, objects
and working files remain untouched. Selection is not permission to edit: the
completion workflow and historical-roadmap guard still qualify the exact T-based
Status-only difference. Keep upstream archive/spec validation, whitespace checks
and non-roadmap conflict stops unchanged.

Reuse `tests/openspec-archive-rehearsal.test.mjs`'s temporary Git fixture and
snapshot checks. Prove selected edit participation and roadmap conflict,
unrelated dirty-file exclusion, absent-option compatibility and invalid-input
refusal. Add a T-only roadmap case (absent at HEAD): selection must reach normal
merge evaluation, not setup-failed; a real add/add conflict remains a roadmap-only
conflict, with no promise of conflict-free integration. Exercise the public CLI
option as well as the exported function. Keep
all effects local/disposable. A passing standalone rehearsal cannot replace this
focused evidence.

The Operations historical-roadmap guard compares the prospective T/C tree with T across roadmap-owned paths. It admits exactly one difference: the origin item's Status edit unit replaced by the Done line. Any other roadmap difference still stops under the existing rule. The guard's evidence record names the admitted item.

Rejected alternative: a pre-approved Roadmap Develop updater. The owner chose the direct edit. It avoids a second worktree, review and publication cycle for one status entry.

### D4. Automatic Roadmap Develop entry for material consequences

At the same step, completion still compares the accepted outcome with current strategy once. The status edit is not itself a material consequence. A consequence is material when it needs one of the following:

- resequencing, a dependency, boundary or objective change;
- an archive decision because every item in the objective is now Done;
- resolution of a D3 no-write case (missing or ambiguous item, or a rehearsed conflict).

Completion first finishes its own safe effects (C, integration under policy, cleanup). It then continues **in the same session** into Roadmap Develop with the reconciliation packet: accepted result and evidence, T and roadmap checkpoint, exact difference and proposed scope. The owner does not start it manually.

**Frame change.** Before any Roadmap Develop work, the agent runs `./osgk governance.confirm-frame establish --mode GOVERNED --target <roadmap-collection> --entry osgk-roadmap-develop --provenance "<...>"`. The provenance cites the accepted rule "Change Complete continues material roadmap consequences into Roadmap Develop", the completed change's identity and archive path, and the owner's completion authority. This is a permitted lifecycle handoff, so the workflow rules' "switch lifecycle owners outside permitted handoffs" prohibition does not apply. `workflow-rules.md` names it explicitly. Operations' "Roadmap and improvement handoffs stay manual" refers to launching a *new* agent session; D4 launches none. That sentence gains the clarification.

Roadmap Develop then applies its own isolated-workspace placement (D1), protected-strategy confirmation, review and publication approval. It writes no strategy before the owner confirms. If Roadmap Develop cannot proceed, for example because the owner declines, placement is unsupported or the frame submission fails, the pending input is reported and accepted change truth stands.

### D5. Two-value status vocabulary

The template, `roadmaps.md` "Define bounded items" and "Move from an item to a change", and roadmap-development requirements use **Status:** `Proposed` or `Done` (informational, not admission). Roadmap Develop records independent parallel candidates through **Dependencies**, not status labels. Legacy `Ready`/`Active` text in existing roadmaps stays valid informational content and is never a gate. Roadmap Develop may normalize those labels during later authorized strategy work; this change does not.

## Specification impact

Deltas are created (behavior changes; `skip_specs` not set):

| Accepted owner | Requirement | Disposition |
| --- | --- | --- |
| governed-work | Only the destination session applies Paseo session placement checks | MODIFIED: change lifecycle only |
| governed-work | The roadmap lane keeps host safety and never qualifies change mutation | MODIFIED: command-cwd operation admitted |
| governed-work | Historical roadmap content cannot silently enter change integration | MODIFIED: admits the D3 line |
| roadmap-development | Roadmaps identify dependencies and may mark independent items active | MODIFIED: via Dependencies |
| roadmap-development | Roadmap history stays in its collection and item statuses are informational | MODIFIED: Proposed/Done |
| roadmap-development | Roadmap statuses are informational and roadmaps hold no lifecycle-command pointer | MODIFIED |
| change-completion | Completion performs one separate strategic reconciliation | MODIFIED |
| change-completion | Completion consults the published roadmap once and supplies retrospective input | MODIFIED |
| change-initiation | The initiation skill may present roadmap status rules without owning them | MODIFIED |
| change-initiation | Documentation responsibility planning | MODIFIED: duplicate status-presentation scenario |
| roadmap-development | Minimum viable strategic sequence | MODIFIED: duplicate parallel-candidates scenario |
| roadmap-development | Owner-approved project-owned artifacts | MODIFIED: duplicate template-status scenario |
| roadmap-development | Roadmaps identify dependencies and may mark independent items active | RENAMED to "Roadmaps identify dependencies and independent items" |
| governed-work | Paseo-bound lifecycles transfer before placement without adopting a worktree | MODIFIED: change lifecycles only; the roadmap worktree is the lane, not a placement substitute |

Unchanged-compatible (reviewed): change-completion "Roadmap publication is not a completion condition", "Completion verifies archive results before link roadmap and checkpoint effects" and "Historical roadmap merge-tree protection applies before integration". Each delegates to the modified owners. Also unchanged: change-execution "Execution and delivery handoff are roadmap-pointer independent", where Execute still writes no roadmap bytes and legacy labels still never gate. Change-initiation "Stale Ready or Proposed snapshot" and "Initiation captures strategic origin without roadmap mutation" are also unchanged, because Initiate still writes nothing. Governed-work "Roadmap-only placement is a narrow default-based exception" and "Unsupported roadmap lanes return one exact owner-started instruction" are unchanged; the fallback remains. Governed-work "Governed mutation uses generic Git placement" is unchanged-compatible: its statement is scoped to "governed change mutation", so its session-placement scenarios apply only to change workspaces. Governed-work "The roadmap exception applies only after independent destination admission" is unchanged-compatible: "host-session safety" means the host's own safe-entry limits, which D1 keeps (step 5 fallback).

## Documentation Plan

Durable documents edited during Execute:

- `.openspec-kit/standards/workflow-rules.md`: placement paragraph (D1); the "outside permitted handoffs" sentence names the D4 Complete→Roadmap Develop continuation (D4).
- `.openspec-kit/docs/governed-git-lineage.md` (the "At every lifecycle mutation, actual startup cwd and `PASEO_AGENT_CWD`…" bullet) and `.openspec-kit/docs/openspec-integration.md` (the "check at every mutation boundary" sentence): say "change lifecycle mutation" and note the roadmap lane uses command cwd (D1).
- `.openspec-kit/standards/harness-workspaces.md`: "Classify target placement", "Isolated roadmap workspace" and the "At every lifecycle mutation boundary, transfer precedes mutation placement…" paragraph, which becomes "every change lifecycle mutation boundary" with a note that creating the qualified roadmap worktree is the roadmap lane, not a placement substitute (D1).
- `.openspec-kit/standards/roadmaps.md`: "Define bounded items", "Move from an item to a change", "When a roadmap item may start…" and "Reconcile completion once" (D3–D5).
- `.openspec-kit/standards/operations-and-handoffs.md`: "Protect historical roadmap content in change integration" (D3 admitted edit unit); the "Roadmap and improvement handoffs stay manual" sentence clarified as new-session launches only (D4).
- `.openspec-kit/templates/roadmap.md`: Status line (D5).
- `.agents/skills/osgk-roadmap-develop/SKILL.md`: "Placement and separate publication" (D1); the "supplies accepted evidence or pending input" sentence now also names automatic entry from Change Complete (D4); Status vocabulary wherever stated (D5).
- `.agents/skills/osgk-change-complete/SKILL.md`: Required context bullet, approved-scope template, a new D3 preparation step before step 5, procedure steps 2, 7 and 8 (D3, D4). Its rehearsal invocation selects the prepared roadmap file only for the first status-edit rehearsal and omits it after fallback. Restore preparation-entry bytes or absence on every failed rehearsal before fallback/stop, without changing unrelated dirt; restoration uncertainty remains an explicit stop.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` help: document the optional single `--roadmap-file`, its narrow input limits, unchanged no-option route and isolated/no-authority effect. The implementation remains the canonical option owner. Agent readers use Change Complete’s local invocation; no new guide or duplicated procedure. Proof: public CLI regression plus the existing fixture/snapshot suite, including a roadmap tracked only at T.
- `.agents/skills/osgk-change-initiate/SKILL.md`: the "Informational Proposed/Ready/Active snapshots" sentence (D5).

Apply the documentation writing rules and same-context rewrite to each materially revised section. Root `README.md` and `docs/` need no change; neither describes these rules. `roadmaps/**` is out of scope.

## Risks / Trade-offs

- **Prepared-file rehearsal.** The old helper overlays only specs onto HEAD. The B1 correction explicitly selects one roadmap file before the temporary tree is written; no generic working-tree overlay or early C commit is admitted.
- **Roadmap bytes in C.** The guard admits one computed edit unit taken from T, so a malformed or ambiguous item, or a rehearsed conflict, falls back to D4 instead of a guessed edit. The edit is in the rehearsed tree, so it cannot cause a conflict first seen after the archive.
- **Inherited branch work.** See the proposal's dependency. Change Complete for this change must not integrate unaccepted `report-execute-ledger-progress` commits without owner direction.
- **Same-run Roadmap Develop entry lengthens completion.** It occurs only for material consequences; the ordinary case is one status line.

## Migration Plan

No data migration is needed. Existing `Ready`/`Active` labels remain informational until a later authorized Roadmap Develop normalizes them.
