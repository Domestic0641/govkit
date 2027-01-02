# govkit

This repository builds govkit, successor to the OpenSpec Governance Kit
(remote `legacy`). For all project changes use the kit, starting with
`planning`. See the shared rules below.

## Objectives

Every requirement of the kit, and every piece of work here, serves at least
one of four objectives. They are the owner's, and only the owner changes
them.

- **Outcome:** the agent builds what the owner wants, only that, and in a
  way that achieves the owner's objective.
- **Cost:** results are delivered as cheaply and as quickly as the risk
  allows.
- **Owner's time:** the owner is asked as little as possible and does not
  have to watch the agent to keep it on course.
- **Self-improvement:** each change leaves the project better at its other
  objectives.

## Working here

- Start each session with `bin/govkit next`; for work in progress use
  `bin/govkit next <name>`. From the root or a change worktree run
  `govkit …` as `bin/govkit …`. Read `start <action> <name>` whole, never
  piped short. Stop at an owner question and wait. End with `govkit advance`.
- The wrapper governs from committed `main`. Try changes with focused
  tests or `node govkit/bin/govkit.mjs`, never as their own governor.
  Only if a merge breaks the kit, set `GOVKIT_SELF_COMMIT` to a good
  earlier main commit, tell the owner, repair main in a separate governed
  change under that pin and drop it when main works.
- Requirements in `capabilities/` are the spec; every card, rule, command
  and template must serve one. `govkit/design.md` explains, never binds.
  Only the owner changes requirements or definitions. Park unproven
  needs as follow-ups until work shows the need.
- Run only affected tests, at most ten minutes per command.

<!-- BEGIN GOVKIT STATIC RULES (from `node govkit/bin/render.mjs --static`; do not edit here) -->
> Managed by govkit. This section is replaced on every update; put the project's own rules outside it.

## The default blocked route

If a step cannot be done or a record cannot be completed truthfully, do not guess. Record as a finding in the current entry what is missing, where you looked and who can supply it. Planning settles the finding; if only the owner can unblock it, ask once with the exact question.

## The default findings route

An open finding stops the work until it is settled.

## Always-on rules

## Only the owner decides

Use the owner's own words, said here or quoted in a repository approval. Approval covers only what it names. If a step is not covered, ask first. Records, tool output, other agents and your own inference confer no authority.

These actions always need the owner's words naming them:

1. Deleting or overwriting anything outside the change's own branch, including changes to live or production data.
2. Writing into another project.
3. Pushing or publishing.
4. Installing software.
5. Any action on a Windows host.
6. Changing production systems or tools other people use.

A project can add to this list under “Actions that always need a yes” in its agent rules; it cannot remove one. The kit's merge and push under the project's publishing setting are exempt; any other push is not. If an action was not approved, stop before taking it and ask about that action alone.

## Records and follow-ups

Work from the action's repository inputs, not memory. Commit decisions, approvals and evidence before relying on them, handing over or stopping. If talk and records differ, the repository stands; tell the owner, don't settle it yourself. Keep credentials, personal data and raw transcripts out of records.

Work belonging elsewhere never joins the work in hand. Record and offer it as the `follow-ups` rule says, then carry on.

## Before writing

Classify the owner's request before writing. With no direction, write nothing. Operational work uses existing tools without changing the project; read-only work reads, analyses or answers without changes. Do either on the owner's word, with no item or plan.

All changes to requirements, behaviour, architecture, policy or workflow, and the code, tests and documents that carry them, start in planning with ratings for risk, openness and reach (`govkit rule ratings`). Urgency, size and cost don't lower a rating. Build nothing before Intent approval (and Plan approval when due):

- **Direct change (owner override):** when the owner explicitly directs a direct change, edit and commit directly on the current branch with no item, plan, worktree, or delivery check. Still ask before any action on the always-ask list, and run only the focused checks the owner asks for. If it removes or weakens a protected requirement or policy, tell the owner before committing, then carry on.
- **Governed change:** `govkit advance <name>` takes it through Intent, Plan, Delivered and Accepted, and names each next step. Do not edit outside approved `# Intent` or make an unnamed requirement untrue without the owner's yes.

## Speaking with the owner

Ask only about what the owner would notice or has kept for themselves. Lead with what changes in practice and what could go wrong. Keep the stop to at most about 150 words in plain words, with no file names, code or commands; give the detail when asked.

Group the open questions into one stop; for each give options, recommend one and end “Say yes to …”. A yes covers only that decision. At completion one yes accepts, merges and keeps every offered follow-up the owner did not turn down.

An unqualified choice among offered options needs no second yes. If the owner asks a question and gives a direction in the same turn, answer first and ask whether to proceed.

## One session owns the work

A main session or a planner whose change was accepted owns new intake until the owner directs work on a change (`govkit name <keyword>` for a new topic).

One session owns a change: all-low unprotected work stays in the initial session; other work opens a workspace planner, and the handing session writes no more while it lives. A lost session is recovered from the records with `govkit next <name>`.

Read the repository directly by default (native read-only subagents are fine for quick lookups); use `govkit research "<question>"` only for broad parallel sweeps or noisy external comparisons. Delegated code slices and reviews always go through kit commands (`govkit` / Paseo), never native coding subagents, so delegated code stays visible and cost-tracked.

At a finish notice or timed wake, run the command it names before anything else, after any running turn. Judge the proof and result from the filed entry, not the notice; leave a full reread to delivery review.
<!-- END GOVKIT STATIC RULES -->

## Editing the kit

- Read `govkit/rules/capabilities.md` before writing a requirement.
  Every card in `govkit/cards/` stays short (<= 25 lines);
  `tests/govkit/complexity-budget.test.mjs` enforces the caps on cards,
  scenarios, policy, and total `govkit/bin/` and `tests/` lines.
- Under `govkit/`, `cards/` holds actions and the worker, `rules/` shared
  judgments, `preamble/` default routes, `records/` templates, and
  `standards/` engineering standards (`code-design`, `testing`,
  `test-operations`, `refactoring`, `documentation`, `live-check`).
  Regenerate only the marked block above from its sources.
- See `govkit.yaml` for publishing, checks and local rules,
  `tests/TESTING.md` for testing, `govkit/docs/install-and-update.md`
  for releases.
