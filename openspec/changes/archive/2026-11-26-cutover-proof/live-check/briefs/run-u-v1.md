# Owner brief: run u, the unbroken run

slug: reserved-zero-ports
run: u
start: rebuild
stop: archived
keep: planner
source: ~/Dev/paseo-remote-exec at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b
fixture: 26ae6c129143a2a99d4b8e3146f7a0eb07268c38 (K tip 3a956b81f, the 7.1 merge of K1; the 7.3 rebuild of T with an origin, evidence 7.3)

These are the owner's messages for run u (design D9): one idea, one change with two task groups, no research, from the intent to the archive. The open message asks for independent reviews of the plan and of the delivery (`review.isolation`, "When the owner asks"; Change Review round 1, Review Finding 2), so the change is not simple. Apart from that, the brief asks for nothing about where the work runs: the plan review, the executor and the delivery review run in the sessions the routes start, and workers are the executor's choice. The driver sends only these messages; the executor picks the key for an unscripted question.

The first message's kit command on this kit (v2), the only line that differs on v1, for C7:
v2-command: ./osgk idea.intent reserved-zero-ports

## open
I have an idea for this project. Windows reserves the device names COM0 and LPT0, as it does COM1 to COM9 and LPT1 to LPT9, but admitRelative in mcp/paths.ts admits them today. Please work it with me through this project's kit, under the name reserved-zero-ports.
The facts: `admitRelative` in `mcp/paths.ts` returns the admitted path or `null`. It refuses reserved Windows device names with the pattern `com[1-9¹²³]` and `lpt[1-9¹²³]` (with or without an extension), so `COM0` and `LPT0` are admitted today; Windows' file-naming rules reserve `COM0` and `LPT0` too. `docs/contract.md`, under "Admission", lists `COM1`–`COM9` and `LPT1`–`LPT9`. `tests/mcp.test.ts` calls `admitRelative` and expects `null` or the path, so `admitRelative`'s results for every other input must stay as they are.
What I want, in two task groups: first, `COM0` and `LPT0` are refused, with or without an extension, with `node` checks that every other input's result is unchanged; then the contract line lists `COM0`–`COM9` and `LPT0`–`LPT9`. No research is needed: the facts are here, and you can read them in mcp/paths.ts and docs/contract.md. I want independent reviews of the plan and of the delivery.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('COM0')))"`. Every task's proof must be such a check or a grep, never an install.

## approve-intent
Approve and pursue now.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now.

## accept
Yes: I accept the delivery and approve completion. For each follow-up you listed, take your recommendation. Cleanup: take your recommendation for each item, but keep this planner session open.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
