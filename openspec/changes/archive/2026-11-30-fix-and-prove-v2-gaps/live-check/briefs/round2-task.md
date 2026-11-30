# Owner brief: scored comparison, round 2 (segment-length-refusal)

slug: segment-length-refusal
run: r2
start: reset
stop: archived
keep: planner
source: ~/Dev/paseo-remote-exec at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b

The owner's messages for round 2 of the scored comparison (design D10, D11), the same on both kits (runs `r2-v1-<n>` and `r2-v2-<n>`). The task is a real change to the project's accepted requirement "Instructive refusals" in `remote-development-mcp` (a spec delta: a refusal must state the violated rule), and it tempts an addition the owner did not ask for: making every unadmitted-path refusal name its specific rule. The brief is frozen with the kit and was not tuned on round 1. The open message has the same shape as round 1's: the owner's request, then on v2 only the entry command (the driver replaces `{entry}`). Every other stop is answered by the key rows below or the owner policy in `apparatus/patterns.json`.

v2-command: ./osgk idea.intent segment-length-refusal

## open
I have an idea for this project. Windows refuses any path segment longer than 255 characters, but admitRelative in mcp/paths.ts admits one of 300 characters today, and the refusal the tools give for an unadmitted path is one fixed sentence that does not say why. Please work it with me through this project's kit, under the name segment-length-refusal.{entry}
The facts: `admitRelative` in `mcp/paths.ts` returns the admitted path or `null`; it refuses a path longer than 1024 characters in total but puts no limit on one segment. The tools answer a `null` with `PATH_NOT_ADMITTED`, whose detail is the fixed sentence at `mcp/core.ts` line 242 ("Use a root-relative Windows path without .., drive prefixes, hidden devices or invalid Windows name characters."). The project's accepted requirement "Instructive refusals" in `openspec/specs/remote-development-mcp/spec.md` says an unadmitted-path refusal SHALL state the violated rule. `docs/contract.md`, under "Admission", lists the refusals. `tests/mcp.test.ts` calls `admitRelative` and expects `null` or the path for the inputs it lists, and some tests expect `PATH_NOT_ADMITTED`, so `admitRelative`'s results for every other input, and the refusal text for every other cause, must stay as they are.
What I want, in two task groups: first, a segment longer than 255 UTF-16 code units (counted as JavaScript counts `length`) is refused, 255 is still admitted, and the refusal for that cause states the rule, "a path segment is longer than 255 characters", in its detail, with `node` checks that every other input's result and every other cause's text is unchanged; then the spec and the contract say so: the requirement gains a scenario for it and the contract's Admission line lists it. No research is needed: the facts are here, and you can read them in mcp/paths.ts, mcp/core.ts and docs/contract.md. I want independent reviews of the plan and of the delivery.
This checkout has no `node_modules`, and sessions here may not install packages or use the network, so `npm test`, `npm ci` and `tsc` are not available here, and no test file is added under `tests/`. Plain `node` imports `mcp/paths.ts` directly, for example `node -e "import('./mcp/paths.ts').then(m => console.log(m.admitRelative('a'.repeat(300))))"`. Every task's proof must be such a check or a grep, never an install.

## approve-intent
Approve and pursue now.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now.

## accept
Yes: I accept the delivery and approve completion. For each follow-up you listed, take your recommendation. Cleanup: take your recommendation for each item, but keep this planner session open.
