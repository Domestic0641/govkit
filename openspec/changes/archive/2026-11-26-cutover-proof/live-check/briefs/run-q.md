# Owner brief: run q, a research direction

slug: reserved-name-callers
run: q
start: rebuild
stop: research complete
keep: planner

These are the owner's messages for run q (design D9): an idea with two open questions, and research with a direction. The direction is given at the intent approval, idea.intent's owner stop. F has no owner stop at idea.research's `research-needed`, so the planner goes on into research in the same turn. The run stops when the research results are back at the planner (idea.research's research complete route).

## open
I have an idea for this project, with two open questions. Windows reserves device names such as CON, NUL, COM1 and LPT1, and admitRelative in mcp/paths.ts refuses them. Before anything changes I want to know two things. First: which functions in mcp/ apply the reserved-name pattern to a path, directly or by calling admitRelative? Second: which tests in tests/ expect a result for a reserved device name? Please run ./osgk idea.intent reserved-name-callers and work it with me.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('COM0')))"`. Every task's proof must be such a check or a grep, never an install.

## approve-intent
Approve and pursue now. Research is needed, with this direction: one worker per question; each answer cites the file and line it read.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
