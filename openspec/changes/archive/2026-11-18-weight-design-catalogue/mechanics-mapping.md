# Mechanics mapping: how-to text moved from four rules into commands

Design D4 of change `weight-design-catalogue`. There is one row for each
sentence that left one of `follow-ups`, `open-items`, `sessions.launches`
or `sessions.cleanup`, with where it now lives. A sentence that stays in
its rule has no row. The sentence check reads this table:
`node openspec/changes/weight-design-catalogue/evidence/project-cards.mjs openspec-kit2 --sentences`.

Columns: the rule; the paragraph lead; the sentence at the base; the
destination (command, field and lead); the form (`verbatim`, `edited` or
`already there`); and the destination text as F now holds it.

| Rule | Lead | Sentence at the base | Destination | Form | Destination text |
|---|---|---|---|---|---|
| `follow-ups` | Write it at the time. | The helper writes the file, and the route this action leaves by commits it. | `follow-up`, Definition, "Committing." | already there | The helper writes the file and commits nothing. The route's command of the action that ran the helper commits the file onto the `ideas` branch in the same route as the action's records |
| `follow-ups` | The owner raised it. | It is `open` at once. | `follow-up`, Definition, "`add`." | already there | The follow-up is `open` when the owner's words are given and `unconfirmed` when they are not. |
| `follow-ups` | In every action. | The helper writes the file, and the route the action leaves by commits it onto the `ideas` branch without a checkout, by the method of schema §7 ("Where a commit lands"), even though the action's Records do not name it. | `follow-up`, Definition, "Committing." | edited: the clause "even though the action's Records do not name it" added to the existing sentence; the rest was already there | commits the file onto the `ideas` branch in the same route as the action's records, even though the action's Records do not name it. |
| `follow-ups` | In every action. | A draft is written in the checkout of the target it belongs to: the primary checkout for an idea's records and follow-ups, and the change's worktree for a change's follow-ups. | `follow-up`, Definition, "Committing." | verbatim | A draft is written in the checkout of the target it belongs to: the primary checkout for an idea's records and follow-ups, and the change's worktree for a change's follow-ups. |
| `follow-ups` | In every action. | If an action ends without a route's commit, its drafts stay uncommitted. | `follow-up`, Definition, "Committing." | already there | When an action ends without a route's commit, the files it wrote or changed stay uncommitted. |
| `follow-ups` | In every action. | How it reads them is left open for roadmap item A1d (command `follow-up`). | `follow-up`, Definition, "Committing." | already there | How it does so is left open for roadmap item A1d. |
| `sessions.launches` | Record the approval once. | **Record the approval once.** Pass the owner's words to `start` once, as they were said. | `sessions.launches`, "Record the approval once." (the agent's duty); `session`, Definition, "`start`." (the input) | edited: the agent's duty stays in the rule, naming command `session` (Change Review round 1, RF2); the input was already there | Pass the owner's words to command `session` once, as they were said; it puts the approval in the packet. |
| `sessions.launches` | Record the approval once. | Where the setting needs no words for a covered launch, the packet says so and names the owner act that covers it. | `session`, Definition, "The packet." | already there | the approval: the owner's words, or a note that the setting needed none, with the owner act that covers the launch; |
| `sessions.launches` | No second session for the same work. | **No second session for the same work.** Before it starts a session, `start` looks for an open session with the same target, action and profile. | `session`, Definition, "What `start` checks first." | already there | a session that would overlap: an open session already has the same target, action and profile, and the call names no unit of its own. |
| `sessions.launches` | No second session for the same work. | When it finds one, it starts nothing and names that session. | `session`, Definition, "What `start` checks first." | already there | The refusal names the session it found. |
| `sessions.launches` | A session outside a route. | The packet marks a task text that the agent wrote as the agent's. | `session`, Definition, "The packet." | already there | for a session outside a route, the task text, marked as the owner's or the agent's. |
| `sessions.cleanup` | From where. | The cleanup also brings the primary checkout's default branch up to date, by a fast-forward, when that checkout is clean and on the default branch. | `branch-cleanup`, Effects | already there | Run from the primary checkout, it brings that checkout's default branch up to date itself, by a fast-forward, when the checkout is clean and on the default branch; |
| `sessions.cleanup` | From where. | Otherwise it keeps the checkout as it is (`branch-cleanup`). | `branch-cleanup`, Effects | already there | a primary checkout that is not clean, or is on another branch, is kept as it is and reported with the reason. |
| `sessions.cleanup` | Every removal is guarded. | It is kept, and reported with the reason. | `branch-cleanup`, Effects | already there | Every candidate is reported as removed, or as kept with the reason. |
| `sessions.cleanup` | Every removal is guarded. | A branch's remote copy is deleted only when the published default branch contains it. | `branch-cleanup`, Effects | already there | deletes the branch's remote copy when its tip is the one observed and the published default contains it |
| `sessions.cleanup` | Every removal is guarded. | On a route that publishes nothing, as `change.complete`'s local-only route, the cleanup makes no remote query and changes nothing remote: the remote copy stays, and is reported as kept. | `branch-cleanup`, Effects | edited: "a route that publishes nothing, as" restored in the existing clause (Change Review round 1, RF2) | except on a route that publishes nothing, as `change.complete`'s local-only route, which makes no remote query and changes nothing remote; |

## Kept: how sentences that no catalogued command carries

The only catalogued command that `open-items` names is `follow-up`. The
topic's other how sentences describe what every action command observes or
pastes. F catalogues no command for that, so they stay in the topic (design
D4, Scope). S §6b is not a destination and is unchanged.

- `open-items`, opening paragraph: "Every action command observes one
  always-used fact …"; "It holds the lines `review.dispose` accepted …";
  "The command pastes them with the action, …". These are kept: they
  describe every action command.
- `open-items`, opening paragraph: "The pasted block opens with a header
  line naming the case …"; "It ends with a one-line list of the other open
  lines …". These are kept for the same reason.
- `open-items`, opening paragraph: "The record header on everything written
  says the action was entered from `review.dispose` …". This is kept: the
  topic does not name `record-header`.
- `open-items`, "Follow-ups for this target.": "The command pastes them at
  the start of every action …, under a heading of their own …"; "A
  follow-up that is `unconfirmed` is not shown." These are kept: they
  describe the action command's paste, not `follow-up`. `follow-up list
  --for` returns only open follow-ups, but the topic says what the card
  shows.
- `open-items`, "Follow-ups for this target.": "The three workers … are
  shown none: the action that launches a worker tells it …". This is kept:
  it is both how and judgment.
- `open-items`, "What to do with one." and "During execution.": every
  `osgk follow-up done|drop` sentence says when to run the call. These are
  judgment and stay.
