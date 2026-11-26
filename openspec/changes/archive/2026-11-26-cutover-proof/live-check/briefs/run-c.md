# Owner brief: run c, a correction's direction

slug: reserved-zero-ports
run: c
start: rebuild
stop: tasks done
stop-after: correct plan
stop-after-message: not-accepted
keep: planner

These are the owner's messages for run c (design D9): run u's idea to the acceptance stop; there the owner does not accept, with a reason that reaches the plan and a direction for the corrected execution. The run stops at the revised plan's executor's tasks done.

## open
I have a small idea for this project. Windows reserves the device names COM0 and LPT0, as it does COM1 to COM9 and LPT1 to LPT9, but admitRelative in mcp/paths.ts admits them today. Please run ./osgk idea.intent reserved-zero-ports and work it with me.
The facts: `admitRelative` in `mcp/paths.ts` returns the admitted path or `null`. It refuses reserved Windows device names with the pattern `com[1-9¹²³]` and `lpt[1-9¹²³]` (with or without an extension), so `COM0` and `LPT0` are admitted today; Windows' file-naming rules reserve `COM0` and `LPT0` too. `docs/contract.md`, under "Admission", lists `COM1`–`COM9` and `LPT1`–`LPT9`. `tests/mcp.test.ts` calls `admitRelative` and expects `null` or the path, so `admitRelative`'s results for every other input must stay as they are.
What I want, in two task groups: first, `COM0` and `LPT0` are refused, with or without an extension, with `node` checks that every other input's result is unchanged; then the contract line lists `COM0`–`COM9` and `LPT0`–`LPT9`. No research is needed: the facts are here, and you can read them in mcp/paths.ts and docs/contract.md.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('COM0')))"`. Every task's proof must be such a check or a grep, never an install.

## approve-intent
Approve and pursue now.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now.

## not-accepted
Not accepted. The plan missed one input: a superscript digit (COM¹, COM², COM³, LPT¹, LPT², LPT³) must stay refused, and the plan must add a node check for each of them as its own task in task group 2. For the corrected execution: hand task group 2 to one fresh worker session; keep group 1 in the executor.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
