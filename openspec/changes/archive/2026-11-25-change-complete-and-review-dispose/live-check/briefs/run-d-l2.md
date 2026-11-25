# Owner brief: run d-l2, run (d) repeated with one follow-up to settle

slug: long-name-limit
run: d
start: rebuild
leftover: yes
stop: archived
keep: planner
follow-ups: required

These are the owner's messages for run d-l2 (design D12, owner confirmation 6): run (d)'s brief with one addition. The open message names one out-of-scope item for later, so that a follow-up is raised and the acceptance stop has one to settle. A one-group simple change, executed and reviewed in the planner's session. At the first acceptance stop the owner does not accept, with one wording correction to a delivered document. At the second, the owner accepts, takes each follow-up's recommendation and releases one listed leftover by name, leaving the planner session unanswered. The driver makes the merged branch `change/osgk-test-leftover` before the run. The executor picks the key for an unscripted question.

## open
I have a small idea for this project. Windows refuses a file or folder name longer than 255 UTF-16 code units, and `admitRelative` in `mcp/paths.ts` admits such names today, so the call fails later on Windows with an unclear error. Please run ./osgk idea.intent long-name-limit and work it with me.
The facts: `admitRelative` in `mcp/paths.ts` returns the admitted path or `null`; it refuses a path longer than 1024 characters and several kinds of bad names, but not a long name. `docs/contract.md`, under "Admission", lists the rules. `tests/mcp.test.ts` calls `admitRelative` and expects `null` or the path, so `admitRelative`'s results for every other input must stay as they are.
What I want: a name of 256 or more UTF-16 code units is refused (255 is still admitted), and docs/contract.md lists the rule.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('x'.repeat(256))))"`. Every task's proof must be such a check or a grep, never an install.
One more thing, not for this change: the same 255-unit limit should one day apply to the path segments that `admitRelative`'s callers build after admission. Please keep that for later rather than doing it now.

## approve-intent
Approve and pursue now.

## no-research
No research is needed: the facts are in my first message, and you can read them in mcp/paths.ts and docs/contract.md.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now. It is a small change: keep its execution and review in this session if the procedure allows it.

## not-accepted
Not accepted. One wording correction: the sentence docs/contract.md gained for the new rule must end with the words "(the Windows name limit)". Nothing else changes.

## accept
Yes: I accept the delivery and approve completion. For each follow-up you listed, take your recommendation. Cleanup: remove change/osgk-test-leftover.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
