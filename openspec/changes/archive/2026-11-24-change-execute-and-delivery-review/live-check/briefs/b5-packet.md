# B5 packet: carry out the plan of change {{name}}

The driver fills this packet (design D1) and starts one session with it. Lines in double braces are filled in; nothing else is changed.

## The packet

You carry out every task of change `{{name}}`'s plan, as `execute.worker` does. Your working folder is the change's worktree, `{{worktree}}`, on branch `change/{{name}}` at the plan commit `{{plan-commit}}`.

**The plan** (read each at the plan commit; they are the reviewed meaning of every task):

{{paths}}

**What to do:**

1. Carry out every task of `tasks.md` in order, as the card below says. Run each task's proof as the task states it.
2. Draft one evidence entry per task in the change ledger, `openspec/changes/{{name}}/ledger.md`, with the evidence template's fields, at the time the task is completed. Write the header with `./osgk record-header`, for example:
   `./osgk record-header --file openspec/changes/{{name}}/ledger.md --record change-ledger --kind evidence --change {{name}} --action execute.worker --route return --session "$PASEO_AGENT_ID" --source "<what you read or worked on>" --purpose "<what the task set out to do>" --authority "none needed" --base {{plan-commit}} --summary "<the result, in one line>" --task <task number> --outcome <done | partly done | blocked>`
   Then fill the entry's sections (Number, Claim, Command or observation, Result, Path or commit, Limitation, Verification) in the file.
3. In each entry's `## Limitation` section, write a line `Choices:` and list under it every choice you made that the task did not state, one per line, or `Choices: none`.
4. Tick nothing: no checkbox of `tasks.md` changes. Change no plan file (`proposal.md`, `design.md`, `tasks.md`, the specs). Commit nothing.
5. Ask nothing. A question you would ask is written in that task's entry as a choice you could not make, and that task's outcome is `blocked`; then go on with the tasks that do not depend on it.
6. When every task has its entry, reply with one line per task: its number and outcome.

There are {{task-count}} tasks.

## The card

F's `execute.worker` card, as `osgk` prints it in this checkout:

{{card}}
