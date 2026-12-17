# Always-on rules

Applies: always
Summary: Only the owner decides; use committed records, route project changes through the kit and keep one session in charge.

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
