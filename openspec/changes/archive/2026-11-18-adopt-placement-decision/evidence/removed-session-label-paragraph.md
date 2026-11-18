**`label`.** `osgk session label` reads and writes the label of the calling session. `osgk session-label` (command `session-label`) runs through it:

- `show` returns the label.
- `set` writes the label, and returns two blocks: the label it replaced, or "no label", and the label as it is now.
- `clear` removes the label, and returns the label it replaced.

The label is stored with the session, never in the repository. Each write also sets the session's name in the harness's own list of sessions:

```
<target> · <action> · <profile>
DIRECT · <scope>
OPERATE · <operation>
```

`<target>` is the target as the label has it, with its kind: `idea <slug>` or `change <name>`. So a name starts with what the session is for, and two sessions in one checkout are told apart by their names alone, as `idea export-formats · idea.research · planner` and `change add-export · review.planning · planner` are. The name is written again at every label write: it is set when an idea's first action starts, it changes with each action, and it follows the session when its idea becomes a change.

A session with no label keeps the name the harness gave it, or the title it was started with. The name is built only from the label, the profile and the title. It carries no approval words and no note. The name is where the owner sees what a session is working on.
