# Cutover adapter

This document belongs to the design text `../framework.md`: the rules, commands and helpers it names are items of that file.

What replaces each part of today's Governance routing at cutover. Cutover is a straight replacement: none of today's routing runs beside the actions. Each item names the rule, command or helper of `framework.md` that carries it. Until cutover, today's working modes, frame confirmation and footer stay as they are in today's kit (v1).

## A1 · Target kinds

The target kinds are **idea** and **change**. Today's roadmap target is an idea with a sequence, and today's improvement target is an idea left at its intent (`routing.target`, "Target kinds"). Each action's admission requires its own kind and the exact identity: the planning actions an idea, the others a change (helper `admission`). It reads and writes through command `admission`.

## A2 · Entry actions

The entry table that replaces today's entry routes (`routing.entry-action`, "Latest admitted action"). `osgk help` prints it, with each action marked built or not built (`bin/lib/entry-table.mjs`; `check-interface` compares the two):

| Owner intent | Target | Entry action | v1 entry it replaces |
|---|---|---|---|
| Record or develop an objective: a new idea, defect, enhancement or strategy, or a return to one | new or existing idea | `idea.intent` | `osgk-improvement-capture`; `osgk-roadmap-develop` (the objective) |
| Research an idea's open questions | existing idea | `idea.research` | `osgk-roadmap-develop` (discovery) |
| Develop or revise a sequence: priorities, order, dependencies | existing idea | `idea.propose-sequence` | `osgk-roadmap-develop` |
| Propose the solution for one change, standalone or a sequence item | existing idea | `change.propose` | `osgk-change-initiate` |
| Review a complete plan | existing change | `review.planning` | `osgk-plan-review` |
| Execute or resume a reviewed plan | existing change | `change.execute` | `osgk-change-execute` |
| Review a completed delivery | existing change | `review.delivery` | `osgk-change-review` |
| Accept and archive | existing change | `change.complete` | `osgk-change-complete` |

Not entered on owner direction (`routing.entry-action`, "Not owner entries"): `change.write`, `review.dispose`, `research.execute`, `execute.worker`, `review.worker`. Today's `osgk-change-update` has no entry: a plan correction reaches `change.write` by the **correct plan** route of `review.dispose`. An idea for another repository, such as a Governance Kit improvement noticed in a project, is raised in that repository through its own `idea.intent` (preamble `follow-ups`, "Another repository").

## A3 · Owner feedback

Owner feedback on drafted or approved work is written as an open review line and sent to `review.dispose` (`routing.feedback`). `framework.md` also names this destination `feedback.routing`. Feedback about a target other than the one being worked on is noted as a follow-up for that target (preamble `follow-ups`, "Feedback about another target"). Its writes are the record template's and the route's.

## A4 · Route elsewhere

The **route elsewhere** escape of `idea.intent` and `change.propose` arrives at `governance.routing` with the idea's intent and research. The route is taken with `--to "<idea <slug> | change <name>>" --entry <action id>`, which names the existing target and its entry action. `routing.primary-idea-first` carries it out:

1. The existing target is the primary. Its ordinary action is entered with the intent and research that were passed.
2. The idea that was routed is the other side. If it has committed records, the route commits a follow-up for it that says it is to be closed. The route then starts the entry action's planner session for the target, or sends the work to the planner session it has; an entry action that is not built starts nothing.
3. Once the primary has committed what it took, the routed idea's own action closes it with a trace (`routing.close-with-a-trace`). It takes **route elsewhere** again (the second form), now with its trace complete and the follow-up listed in the disposition's open items, and that route writes the disposition and marks the follow-up done in the same commit.
4. This second **route elsewhere** has nothing left to route, because the primary already holds the content. Routing reports the close, names the target and the commit, and enters no action.

If nothing was written for the routed idea, nothing is recorded. Its writes are the record template's and the route's.

## A5 · Withdraw

The **withdraw** escape closes the idea as withdrawn, with a trace when it has committed records (`routing.close-with-a-trace`). Before anything is written it records nothing, as the adopted text of `framework.md` already has it. For an overlap with an item of another idea's sequence, the split the owner approves is carried out as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects. Its writes are the record template's and the route's.

## A6 · The label in place of the frame

At cutover the session label takes the place of the confirmed frame and its submission (`routing.focus`, command `session-label`). The per-message delivery of instructions, the within-turn reminder and the session binding are not carried. It reads and writes through command `session-label`.

## A7 · Launches

At cutover the session interface, `osgk session` (command `session`), takes the place of today's session helper. Its `start` replaces the helper's `start`; `return` replaces the return to the planner; `wait` replaces the review poll; `close` replaces the close of a source session; and the session's label, with profile `planner`, replaces the planner mark. `send` and `branch` have no counterpart in today's helper, which starts a fresh session at every handoff: they carry work on in the session that holds it, or in a copy of it (`sessions.context`). The session's name in the harness's own list takes the place of the footer (`sessions.planner`, "No state line"). A follow-up the owner wants started now gets a fresh planner session in one step (`sessions.from-a-follow-up`). A session in another repository starts as `sessions.another-repository` says.
