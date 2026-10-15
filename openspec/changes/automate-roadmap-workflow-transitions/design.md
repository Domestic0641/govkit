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

Rule, applied at Change Complete procedure step 8 (replacing "Make no roadmap status/command/link/successor write"):

1. If the change is standalone or records no exact item, record a no-op.
2. Locate the item in `roadmaps/<collection>/roadmap.md` at T. If T lacks the collection or item, the heading is ambiguous, or the item has no single `- **Status:**` line, write nothing. Route to Roadmap Develop (D4).
3. Otherwise replace only that item's Status line with `- **Status:** Done; [<change-name>](<relative link to archived change>).` in the completion working tree. It is included in C with the archive, specs, links and evidence.
4. If the line already says Done for this change, record a no-op.

The Operations historical-roadmap guard compares the prospective T/C tree with T across roadmap-owned paths. It admits exactly one difference: the origin item's Status line, matching step 3's form and computed from T's content. Any other roadmap difference still stops under the existing rule. The guard's evidence record names the admitted line.

Rejected alternative: a pre-approved Roadmap Develop updater. The owner chose the direct edit. It avoids a second worktree, review and publication cycle for one status line.

### D4. Automatic Roadmap Develop entry for material consequences

At the same step, completion still compares the accepted outcome with current strategy once. The status edit is not itself a material consequence. A consequence is material when it needs one of the following:

- resequencing, a dependency, boundary or objective change;
- an archive decision because every item in the objective is now Done;
- resolution of D3's missing or ambiguous item.

Completion then finishes its own safe effects (C, integration under policy, cleanup) and continues in the same run into Roadmap Develop with the reconciliation packet: accepted result and evidence, T and roadmap checkpoint, exact difference and proposed scope. This is a lifecycle handoff under the shared workflow rules. The owner does not start it manually. Roadmap Develop applies its own isolated-workspace placement (D1), protected-strategy confirmation, review and publication approval. If Roadmap Develop cannot proceed, for example because the owner declines or placement is unsupported, the pending input is reported and accepted change truth stands.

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

Unchanged-compatible (reviewed): change-completion "Roadmap publication is not a completion condition", "Completion verifies archive results before link roadmap and checkpoint effects" and "Historical roadmap merge-tree protection applies before integration". Each delegates to the modified owners. Also unchanged: change-execution "Execution and delivery handoff are roadmap-pointer independent", where Execute still writes no roadmap bytes and legacy labels still never gate. Change-initiation "Stale Ready or Proposed snapshot" and "Initiation captures strategic origin without roadmap mutation" are also unchanged, because Initiate still writes nothing. Governed-work "Roadmap-only placement is a narrow default-based exception" and "Unsupported roadmap lanes return one exact owner-started instruction" are unchanged; the fallback remains.

## Documentation Plan

Durable documents edited during Execute:

- `.openspec-kit/standards/workflow-rules.md`: placement paragraph (D1).
- `.openspec-kit/standards/harness-workspaces.md`: "Classify target placement" and "Isolated roadmap workspace" (D1).
- `.openspec-kit/standards/roadmaps.md`: "Define bounded items", "Move from an item to a change", "When a roadmap item may start…" and "Reconcile completion once" (D3–D5).
- `.openspec-kit/standards/operations-and-handoffs.md`: "Protect historical roadmap content in change integration" (D3 admitted line).
- `.openspec-kit/templates/roadmap.md`: Status line (D5).
- `.agents/skills/osgk-roadmap-develop/SKILL.md`: "Placement and separate publication" (D1); Status vocabulary wherever stated (D5).
- `.agents/skills/osgk-change-complete/SKILL.md`: Required context bullet, approved-scope template, procedure steps 2, 7 and 8 (D3, D4).
- `.agents/skills/osgk-change-initiate/SKILL.md`: the "Informational Proposed/Ready/Active snapshots" sentence (D5).

Apply the documentation writing rules and same-context rewrite to each materially revised section. Root `README.md` and `docs/` need no change; neither describes these rules. `roadmaps/**` is out of scope.

## Risks / Trade-offs

- **Roadmap bytes in C.** The guard admits one computed line, so a malformed or ambiguous item falls back to D4 instead of a guessed edit.
- **Inherited branch work.** See the proposal's dependency. Change Complete for this change must not integrate unaccepted `report-execute-ledger-progress` commits without owner direction.
- **Same-run Roadmap Develop entry lengthens completion.** It occurs only for material consequences; the ordinary case is one status line.

## Migration Plan

No data migration is needed. Existing `Ready`/`Active` labels remain informational until a later authorized Roadmap Develop normalizes them.
