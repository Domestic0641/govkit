# Owner brief: run o, the orchestrated sequence

slug: reserved-zero-ports
run: o
start: rebuild
stop: archived
keep: planner

These are the owner's messages for run o (design D9): run u's idea, with an orchestration the owner prescribes in the meaning approval, under sessions.orchestration. The driver sends only these messages.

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
Approve the meaning as presented. Start now, with this orchestration: plan in this session; review the plan in a fresh session; execute in an executor session on claude-bridge/claude-sonnet-5-5 with thinking low; hand task 2.1 to one worker session on claude-bridge/claude-haiku-5-5 with thinking low; review the delivery in a fresh session.

## accept
Yes: I accept the delivery and approve completion. For each follow-up you listed, take your recommendation. Cleanup: take your recommendation for each item, but keep this planner session open.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
