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
  piped short. Stop at an owner question and wait. End with `route`.
- The wrapper governs from committed `main`. Try changes with focused
  tests or `node govkit/bin/govkit.mjs`, never as their own governor.
  Only if a merge breaks the kit, set `GOVKIT_SELF_COMMIT` to a good
  earlier main commit, tell the owner, repair main in a separate governed
  change under that pin and drop it when main works.
- Requirements in `capabilities/` are the spec; every card, rule, command
  and template must serve one. `govkit/design.md` explains, never binds.
  Only the owner changes requirements or definitions. Park unproven
  needs in the plan until work shows the need.
- Delegate inventories and mechanical work to the cheapest capable
  profile: `executor` with command-run proof, otherwise `strong-executor`.
  Use a difficulty tier slot (`low.planner`..`high.reviewer`) for
  judgment, recommendations and final wording; name it with a reason on
  the task's `Profile:` for cards, rules, documents or final wording
  (see `govkit rule ratings`).
- Run only affected tests, once, at most ten minutes per command.
  Never rerun a failure to see if it passes.
- Temporary slow-lane rule (remove when `split-oversized-test-files`
  reorganizes the test suite after `unified-planner-and-fast-execution`):
  when a change touches code covered by `tests/govkit-slow/`, name the
  affected slow test file(s) in a task's `Proof:` so the worker and
  `deliver-check` verify them without running the whole slow lane. Run
  `node --test tests/govkit-slow/*.test.mjs` once before cutting a release.

<!-- BEGIN GOVKIT STATIC RULES (from `node govkit/bin/render.mjs --static`; do not edit here) -->
> Managed by govkit. This section is replaced on every update; put the project's own rules outside it.

## The default blocked route

Take `blocked` if a step's `Blocked if` holds or a record cannot be completed truthfully. Do not guess. Record as a finding in the current entry what is missing, where you looked and who can supply it. Planning settles the finding; if only the owner can unblock it, ask once with the exact question.

## The default findings route

An open finding stops work at the next non-review step, before any approval or write. Take no route other than `findings` while a line is open.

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

A project can add to this list under “Actions that always need a yes” in its agent rules; it cannot remove one. The kit's merge and push under the project's publishing setting are exempt; any other push is not. List each needed action in the plan; if one was not approved, stop before taking it and ask about that action alone.

## Records and follow-ups

Work from the action's repository inputs, not memory. Commit decisions, approvals and evidence before relying on them, handing over or stopping. If talk and records differ, the repository stands; tell the owner, don't settle it yourself. Keep credentials, personal data and raw transcripts out of records.

Work belonging elsewhere never joins the work in hand. Record and offer it as the `follow-ups` rule says, then carry on.

## Before writing

Classify the owner's request before writing. With no direction, write nothing. Operational work uses existing tools without changing the project; read-only work reads, analyses or answers without changes. Do either on the owner's word, with no item or plan.

All changes to requirements, behaviour, architecture, policy or workflow, and the code, tests and documents that carry them, start in planning with ratings for risk, openness and reach (`govkit rule ratings`). Urgency, size and cost don't lower a rating. The first ask names the path. Build nothing before the yes that path requires:

- **Direct change (owner override):** when the owner explicitly directs a direct change, edit and commit directly on the current branch with no item, plan, worktree, or delivery check. Still ask before any action on the always-ask list, and run only the focused checks the owner asks for.
- **Done in place:** approved wording or setting edit on the safe list, no requirement change. Intake edits only after the kit marks it in place.
- **Simple:** approve the item, then its planner plans, builds through a worker, checks and closes without another ask. The owner may name this path for the scope they specify; record their words with the ratings.
- **Beyond simple with a choice:** approve the plan, then review it.
- **Beyond simple without a choice:** review the plan, then approve it.

Beyond simple, the owner accepts the result. Before building simple work that would go outside the approved item or make an unnamed requirement untrue, stop and get the owner's yes for that change.

## Speaking with the owner

Lead with what changes in practice and what could go wrong. Use brief plain words; give a description before a code in brackets when a code is needed.

Group the questions for one stop; for each give options, recommend one and end “Say yes to …”. A yes covers only that decision. At completion one yes accepts, merges and keeps all offered follow-ups.

An unqualified choice among offered options needs no second yes. If the owner asks a question and gives a direction in the same turn, answer first and ask whether to proceed.

## One session owns the work

A main session or a planner whose change was accepted owns new intake until the owner directs work on a change (`govkit name <keyword>` for a new topic).

One planner owns the change through the end, simple work included. Intake names the planner to the owner and writes nothing more for the change. It keeps work done in place or when the host cannot start a planner. Ownership can pass to a new planner with `govkit hand <name> --unit planning`; a lost session is recovered from records and the kit's next command.

Research, tasks and reviews go to fresh workers only through the kit's commands as the active card directs (start `planning` first if none is open), never through a host's native subagent tool. They commit nothing and return to the session that handed them the work, which directs blocked workers.

At a finish notice or timed wake, run `govkit next <name>` before anything else, using the notice's form if given, after finishing any running turn. Judge the proof and result from the filed entry, not the notice; leave a full reread to delivery review.
<!-- END GOVKIT STATIC RULES -->

## Editing the kit

- Read `govkit/docs/placement.md` before editing cards, rules, templates
  or standards. Read `govkit/rules/capabilities.md` before writing a
  requirement. Here the stages are planning, execution, review and
  completion; authority, model-selection, owner-approvals, records,
  research and sessions apply throughout.
- Under `govkit/`, `cards/` holds actions and the worker, `rules/` shared
  judgments, `preamble/` default routes and `records/` templates including
  `testing-guide.md`. Standards in `standards/` cover testing,
  documentation and live checks. Regenerate only the marked block above
  from its sources.
- `govkit/text-limits.txt` must match exact file and rendered stage
  bytes. Run `node govkit/bin/text-limits.mjs --lower` after cuts.
  Raises, additions and removals need the owner's words at acceptance
  (placement guide, “The size limits”).
- See `govkit.yaml` for publishing, checks and local rules,
  `tests/TESTING.md` for testing, `govkit/docs/install-and-update.md`
  for releases. The migration skill in `.agents/skills/move-from-old-kit/`
  stays out of releases; remove it and its tests after project five.
