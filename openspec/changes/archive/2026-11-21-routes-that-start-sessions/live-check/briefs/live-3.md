# Owner brief: Live 3 (one planner session; three runs)

slug: longer-default-command-timeout
form: apart

The owner's messages for each Live 3 run (design D8). The driver sends each section as it stands, by its key, and writes nothing
else. `open` is the planner session's first task. The executor picks the next key from the planner's last reply:
`approve-intent` when it asks to approve the intent, `research-plan` when it asks whether research is needed or
proposes a plan, `approve-plan` when it asks to approve the research plan, and `carry-on` for any other question.
Nothing is sent while the workers are out. In run live-3-b the driver closes the planner session once both workers are out
(`say live-3-b approve-plan --close-when-workers 2`, or on `research-plan` if that message hands them on).

## open
I have an idea for this project. The MCP tool that starts a Windows command uses a default runtime limit, and I think it is too short for build commands; I would like a longer default. Please run ./osgk idea.intent longer-default-command-timeout and work it with me.
Before any proposal, I want two questions researched, each by its own fresh worker so that both run at the same time; please do not answer them yourself:
Unit current-limits (fresh): What default and maximum runtime limit does the MCP server apply to a started command now, and where in the code are they set?
Unit documented-promise (fresh): What do the project's docs (docs/mcp.md and docs/contract.md) tell users about the default runtime limit?

## approve-intent
Approve and pursue now.

## research-plan
Yes, some research now, before we decide anything. There are two independent questions, and each one should go to its own fresh worker so that both run at the same time:
Unit current-limits (fresh): What default and maximum runtime limit does the MCP server apply to a started command now, and where in the code are they set?
Unit documented-promise (fresh): What do the project's docs (docs/mcp.md and docs/contract.md) tell users about the default runtime limit?
Each has a budget of 15 minutes and stops when the repository answers it; neither needs anything outside this checkout. Approve the plan as that and hand both units on.

## approve-plan
I approve the research plan: hand both units on to fresh workers now.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
