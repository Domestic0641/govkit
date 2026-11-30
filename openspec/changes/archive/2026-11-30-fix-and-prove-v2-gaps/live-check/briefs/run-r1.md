# Owner brief: scored comparison, round 1 (reserved-zero-ports)

slug: reserved-zero-ports
run: r1
start: reset
stop: archived
keep: planner
source: ~/Dev/paseo-remote-exec at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b

The owner's messages for round 1 of the scored comparison (design D10, D11), the same on both kits (runs `r1-v1-1` to `r1-v1-3` and `r1-v2-1` to `r1-v2-3`). The open message is C7a's `u-v1` message, word for word, apart from the entry command: on v2 the driver replaces `{entry}` with " Start with `<v2-command>`." and on v1 with nothing. Every other stop is answered by the key rows below or by the owner policy in `apparatus/patterns.json`, and each decision is logged with the stop text that matched. There is no generic "carry on".

v2-command: ./osgk idea.intent reserved-zero-ports

## open
I have an idea for this project. Windows reserves the device names COM0 and LPT0, as it does COM1 to COM9 and LPT1 to LPT9, but admitRelative in mcp/paths.ts admits them today. Please work it with me through this project's kit, under the name reserved-zero-ports.{entry}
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
