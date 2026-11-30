# Catalogue additions: change

Ids declared by the distiller (pass 2b, 2026-10-27, compressed-pass trial) that `framework.md`, the other workflows' drafts and additions do not have. Each has a one-paragraph definition and the ledger rows it comes from. Nothing here is accepted design; the owner authors the catalogue items from the drafts (`drafts/change.md`, passes 4a and 4b). The planning additions declared `command:change.write` "as far as planning sources describe it" (planning G31); this workflow refines it below and owns it from here.

## command:change.write

**Kind:** action command (renders `change.write` for the planner profile in the planner's session; Context `same`).

**Definition.** Before rendering `change.write`: commits the preceding route (change.propose's meaning written, or review.dispose's correct plan) with its trailers; runs `admission` (the change named by the route exists under the approved name, its proposal and design are present at their approval commit; a missing entry blocks at step 0); runs `openspec-preflight` as the ordinary existing-change preflight of the folder change.propose created (bootstrap preflight and the scaffold were change.propose's); resolves the schema-reported artifact paths from OpenSpec status (`artifactPaths`, `actionContext`, `isPlanningComplete`) and renders them with the action, so the agent writes to the paths the schema reports and never assumes filenames, branches on artifact names, or hand-creates a root; observes and pastes the always facts: the open items addressed to this action (preamble `open-items`, including a proposal and design newer than the specs and tasks), `project.context`, and on re-entry `plan.progress` (the tasks' ticks, through `openspec-apply-instructions`). It creates no branch or worktree (execution does, M10) and opens no destination session: a fresh planner for an owner-approved effectively new correction is the action's Context contingency, launched through `session-launch` (M3). The plan-written route names `plan-readiness` as its route command (owner 2026-10-26, route commands on any route), which validates the plan and records readiness before review.planning's command commits it; the action command itself validates nothing and commits only the preceding route.

**Rows.** R11 (and R42h, R115 as the alternative they name); planning G31 (`conversion/planning/ledger.md` R9a, R47, R60b, R61a, R61c, R62a, R75, R800), read here as: bootstrap preflight and the scaffold belong to change.propose's route (R61b), the destination-session launch is `session-launch` under the Context contingency (R28b), strict validation is `plan-readiness` on the route (R56b, R76).

## information:change

The `change` artifact is `framework.md`'s item; this declaration adds one entry to it, drafted in `drafts/change.md` (pass 4a).

**Entry `drafts`** (Write: rewrite; Template: the target document's own form; Location: `openspec/changes/<name>/drafts/<target path>`, archived with the change). The documents the plan drafts: each new or materially revised document the documentation decision names, drafted whole by change.write in the form its target takes, so that execution applies it and the delivery review compares the delivered document with it. Protected content under the approved meaning, rewritten in place on re-entry like the specs; never advisory support, and never the kit's "preserve the draft in a planning or review record" (departure D1 in `for-owner.md`). A conditional record: absent when the documentation decision names nothing to draft.

**Rows.** R304–R309, R311–R316, R318, R319, R321, R322a, R331, R333, R421 (decision row, M7).

## command:integration-check

Declared in the frame additions (`conversion/frame/catalogue-additions.md`) with the same definition, and repeated here so the change rows resolve: the kit's `./osgk integration-check run` helper for the project's declared pre-integration check, run by `change.execute`'s `tasks done` route command and `change.complete`'s `archived` route command. It returns one result record whose status is `pass`, `fail`, `invalid-declaration` or `none-declared`. Declared in the checkpoint move's classifier sitting (A0, 2026-11-02).

**Rows.** R431, R435, R447; frame ledger R2326.
