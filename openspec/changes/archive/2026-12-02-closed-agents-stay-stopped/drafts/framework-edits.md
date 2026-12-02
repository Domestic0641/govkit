# Framework edits

Drafted by change.write for change `closed-agents-stay-stopped`. Two sentence replacements in `.openspec-kit/framework.md`, applied by `osgk apply-edits closed-agents-stay-stopped`. Readers: agents that close sessions and run cleanup, and maintainers through the cleanup contract. Owners: rule `sessions.route-kinds` ("When a session has finished") owns closing; helper `cleanup` owns the list.

## Edit 1 · `sessions.route-kinds`, "When a session has finished" (decision 1)

Before:

> The session that started it closes it then (`osgk session close`).

After:

> The session that started it closes it then (`osgk session close`). A closed session stays closed: the kit reads its last reply from the session's own record and sends it nothing, because reading its log through the harness or sending to it starts it again; the one exception is a return that reopens a closed planner session on purpose.

## Edit 2 · `cleanup`, "What it is for" (decision 2)

Before:

> and the proposed ideas whose origin closed and that nothing took up.

After:

> the proposed ideas whose origin closed and that nothing took up, and the archived agents whose process still runs, with their memory use, which the list reports and never ends.
