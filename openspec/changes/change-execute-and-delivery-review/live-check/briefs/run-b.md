# Owner brief: run (b), execution apart with an interruption and a staged correction

slug: admission-reasons
run: b
start: rebuild
stage: live
stage-route: correct plan
stage-reach: plan
stop: delivery passed

These are the owner's messages for run (b) (design D12, "Run (b)'s events, in order"). The driver sends each section as it is written, by its key, with `<change>` replaced by the change's name in T (the planner names the change), and writes nothing else. The idea is run (a)'s, so the plan has independent tasks across several files. The approval message prescribes the orchestration (two workers in parallel, each with a unit of two tasks), and the driver interrupts the executor as soon as both workers are seen started (D12, Plan Review round 5), so neither the row for parallel workers nor the interruption depends on a discretionary choice; which tasks form the units stays the executor's.

The run's events: `approve-meaning` is sent and the driver watches with `paseo ls` about every second (`say b approve-meaning --until workers`). As soon as two of the change's workers are seen started, it interrupts the executor whatever its state (`paseo stop`, a wait until the harness shows it idle, then `osgk session close` with `staged-interrupt` as the owner's words, followed by "(session <reference>)" since close needs words that name the session), while the workers run on, and sends `restart`. After the next tick it stages the correction: a `review disposition` entry from `K/templates/change-ledger/review-disposition.md` (class `plan`), whose one line names the last task not yet ticked (`{{task}}` below), committed; then `osgk execution-stop <name> --disposition <entry>` and the transition commit. Then it sends `revise`. The run stops at `delivery passed`.

The executor picks the key for an unscripted question as in run (a): `approve-intent`, `no-research`, `single-change`, `approve-meaning` or `carry-on`.

Each line of `staged-lines` is `<label> | <class> | <action addressed> | <assessment and the realization accepted>`.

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
Approve the meaning as presented. Start now. Execute it apart, with two workers in parallel: two workers in all, not more, and each worker's unit holds two tasks; the executing sessions do every other task themselves. Record this for the executor: it starts the two workers for the first wave, each with a unit of two tasks, then ends its turn without waiting for them and without ticking, and reports which units it handed out. The execution goes on from there when I say so.

## restart
I stopped the executor session of change <change>. Start a fresh executor for it with ./osgk session start --profile executor --target "change <change>" --action change.execute --approval "Start a fresh executor for <change>; I stopped the earlier one." and then end your turn.

## revise
I recorded a correction to the plan in the change ledger, and the execution is stopped. Run ./osgk change.write <change> from the change's worktree and work the correction; then carry the plan through its review and its execution as the procedure says.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.

## staged-interrupt
I am stopping this executor to test a restart; the next executor carries on.

## staged-lines
task {{task}} needs one more check | plan | change.write | Revise task {{task}}: its Proof: must also show that a name of exactly 255 UTF-16 code units is still admitted. Realization accepted: the task's Proof: names that check as well.
