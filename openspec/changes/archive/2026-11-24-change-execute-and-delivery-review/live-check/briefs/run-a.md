# Owner brief: run (a), B5's subject change, planned and reviewed

slug: admission-reasons
run: a
start: rebuild
stage: none
stop: plan passed

These are the owner's messages for run (a) (design D1 and D12). The driver sends each section as it is written, by its key, and writes nothing else. `open` is the planner session's first task. The executor picks the next key from the planner's last reply:

- `approve-intent` when the planner asks to approve the intent;
- `no-research` when it asks whether research is needed;
- `single-change` when it asks whether this is one change or a sequence;
- `approve-meaning` when it asks to approve the proposal and design;
- `carry-on` for any other question.

Why this idea (design D1, "The subject"): it needs no research, since the owner gives the facts. It changes behaviour across several files (`mcp/paths.ts`, `mcp/core.ts`, `docs/contract.md`), adds one admission rule, and leaves the planner an interface decision with real alternatives, so a Focused plan review is the reasonable rating. Its plan should hold at least four tasks across at least two files: a code task, a check task, a documentation task, and at least two tasks that can run independently (the documentation and the check do not depend on each other). Its proofs run in T without install or network: plain `node` imports `mcp/paths.ts`, and `mcp/core.ts` is checked by grep, since it imports `zod`, which T does not have. If the planner rates the review lower than Focused, R2-A is recorded as a named limitation, and this brief is not changed to force the rating.

## open
I have an idea for this project. When a Windows path is refused with `PATH_NOT_ADMITTED`, the caller is told only the general rule text, so they cannot tell which rule their path broke. I also want one new rule: Windows refuses a file or folder name longer than 255 UTF-16 code units, and we admit such names today, so the call fails later on Windows with an unclear error. Please run ./osgk idea.intent admission-reasons and work it with me.
The facts: `admitRelative` in `mcp/paths.ts` returns the admitted path or `null`; it refuses a path longer than 1024 characters, a NUL, any `:`, a leading slash or backslash, a `..` segment, invalid Windows name characters, a name ending in a dot or space or beginning with a space, and the reserved device names. `admitWindowsPath` in `mcp/core.ts` calls it and refuses with `PATH_NOT_ADMITTED`: absolute, drive and `..` input get a detail that repeats the path, and every other refusal keeps the rule text (`mcp/core.ts`, the `PATH_NOT_ADMITTED` entry of the rule texts). `docs/contract.md`, under "Admission", lists the rules and says "Other refusals keep the rule text". `tests/mcp.test.ts` calls `admitRelative` and expects `null` or the path, so `admitRelative`'s results must stay as they are.
What I want: a refused name of 256 or more UTF-16 code units is refused (255 is still admitted); every refusal that today keeps the rule text gets a detail that names the rule the path broke; the detail for absolute, drive and `..` input stays as it is; docs/contract.md says both. One decision is yours to make in the design: how `mcp/paths.ts` gives `mcp/core.ts` the broken rule while `admitRelative` keeps its results, and the exact wording of the reasons.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('x'.repeat(256))))"`; `mcp/core.ts` imports `zod`, so it is checked by grep. Every task's proof must be such a check or a grep, never an install.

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
