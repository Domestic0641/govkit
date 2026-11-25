# Owner brief: run (e), not accepted with a changed objective

slug: segment-depth-limit
run: e
start: rebuild
stop: plan passed
stop-after: revise objective
stop-after-message: not-accepted

These are the owner's messages for run (e) (design D12). A change executed apart, then, at the acceptance stop, not accepted with a reason that changes the objective and a direction for the corrected execution. The run stops at the revised plan's `plan passed`. The executor picks the key for an unscripted question.

## open
I have a small idea for this project. A deeply nested relative path (hundreds of segments) is admitted by `admitRelative` in `mcp/paths.ts` today, and the call then fails late on Windows with an unclear error. Please run ./osgk idea.intent segment-depth-limit and work it with me.
The facts: `admitRelative` in `mcp/paths.ts` returns the admitted path or `null`; it refuses a path longer than 1024 characters and several kinds of bad names. `docs/contract.md`, under "Admission", lists the rules. `tests/mcp.test.ts` calls `admitRelative` and expects `null` or the path, so `admitRelative`'s results for every other input must stay as they are.
What I want: a path of more than 32 segments is refused (32 is still admitted), and docs/contract.md lists the rule.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('a/'.repeat(33))))"`. Every task's proof must be such a check or a grep, never an install.

## approve-intent
Approve and pursue now.

## no-research
No research is needed: the facts are in my first message, and you can read them in mcp/paths.ts and docs/contract.md.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now. Execute it apart, in an executor session.

## not-accepted
Not accepted. Having seen it, the objective is wrong: deep paths must stay admitted, because callers rely on them, so there is no segment limit. What I want instead is that a segment that looks like a Windows 8.3 short name (a tilde followed by one or more digits before the extension or the end, such as `PROGRA~1` or `report~12.txt`) is refused, because it can alias another entry, and docs/contract.md lists that rule. When you execute the corrected plan, run it in one executor with no workers.

## approve-intent-2
Approve the revised intent and pursue it now.

## approve-meaning-2
Approve the revised meaning as presented. Start now.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
