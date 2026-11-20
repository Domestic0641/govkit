# Text that moves to a command's Definition

Each section below is appended, as written, to the end of the named command's Definition in `framework.md`. The command prints its Definition after the first paragraph when it is used (`bin/lib/contract.mjs`), and a card shows the whole Definition of a command that is not built yet (schema §8). The table rows marked `move` name these sections.

## session-launch

**The kinds, by target action.** The kind follows from the target action and the session that takes the route:

| The target action | Kind |
|---|---|
| Profile `planner`, Context `same`, and this session is the target's planner session | continue here |
| Profile `planner`, Context `same`, and this session is a planner session while the target has none open | continue here; this session becomes the target's planner session |
| Profile `planner`, Context `same`, taken from any other session | return to the target's planner session |
| Any other Profile, such as `executor`, `worker` or `reviewer`; or Context `fresh` or `fork` | hand the work to another session |
| No target action: the route ends in an outcome, or goes to the routing layer | continue here |

A reset of a planner action's context (`sessions.context`) overrides the table. The route is then of the third kind, whatever the table gives: the target action runs in the target's planner session, which is now a new one (`sessions.route-kinds`, "A new planner session"). A new planner session needs the owner's yes that names the older one. When no earlier yes named it, the command asks for it, as part of the transition.

## session

**`--from-follow-up`.** With `--from-follow-up <id>`, `start` reads the follow-up and takes from it the target and the entry action: `idea.intent` for a new or an existing idea, and for a change the latest action its records allow to start (`routing.entry-action`). It starts a planner session labelled for that target, in the project's primary checkout (`sessions.launches`, "Where a session runs"). The packet carries the follow-up: its id, its summary, the owner's words and its analysis note. If the destination already has a planner session, the call starts nothing and returns that session's name.

## branch-cleanup

**The primary checkout.** It also brings the primary checkout's default branch up to date when it can, and says when it cannot. If it kept the primary checkout as it was, it says why, and what is left to do: bring its default branch up to date once the checkout is clean and on the default branch.
