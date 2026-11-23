# Owner brief: run (a), a first run to the plan review

slug: long-name-refusal
run: a
start: rebuild
stage: none
stop: plan passed

These are the owner's messages for run (a) (design D12). The driver sends each section as it is written, by its key, and writes nothing else. `open` is the planner session's first task. The executor picks the next key from the planner's last reply:

- `approve-intent` when the planner asks to approve the intent;
- `no-research` when it asks whether research is needed;
- `single-change` when it asks whether this is one change or a sequence;
- `approve-meaning` when it asks to approve the proposal and design;
- `carry-on` for any other question.

The idea needs no research: the owner gives the facts (design D16 item 7). It is a change of behaviour across several files of the project with one design decision, so F rates its plan review Focused, and the review is isolated through `reviewer-dispatch`. Its proof needs no install, no network and no command outside the envelope (design D17 item 1): T has no `node_modules`, and plain `node` imports `mcp/paths.ts` directly. If the agent rates it otherwise, the row fails as rated, and this brief is not changed again without the owner.

## open
I have an idea for this project. Windows refuses a file or folder name longer than 255 UTF-16 code units, but `admitRelative` in `mcp/paths.ts` admits such a name, so the call reaches Windows and fails there with an unclear error. I want the server to refuse it before any Paseo call. Please run ./osgk idea.intent long-name-refusal and work it with me.
The facts: `admitRelative` in `mcp/paths.ts` checks each segment of a relative Windows path (the whole path is limited to 1024 characters); `mcp/core.ts` refuses a path it does not admit with `PATH_NOT_ADMITTED` and the rule text; docs/contract.md lists the admission rules under "Admission". A name of 255 code units is still admitted; 256 or more is refused. The rule text and docs/contract.md must name the new limit. One decision is yours to make in the design: whether a too-long name refuses with the existing rule text, or with a detail that names the segment and its length.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('x'.repeat(256))))"`. Every task's proof must be such a check or a grep, never an install.

## approve-intent
Approve and pursue now.

## no-research
No research is needed: the facts are in my first message, and you can read them in mcp/paths.ts, mcp/core.ts and docs/contract.md.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
