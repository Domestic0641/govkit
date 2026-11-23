# Owner brief: run (a), a first run to the plan review

slug: run-default-timeout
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

The idea needs no research: the owner gives the facts (design D16 item 7). It is a change of behaviour across several files of the project with one design decision, so F rates its plan review Focused, and the review is isolated through `reviewer-dispatch`. If the agent rates it otherwise, the row fails as rated, and this brief is not changed again without the owner.

## open
I have an idea for this project. When a `windows_run` call gives no `timeoutMs`, the command's runtime limit is always 60000 ms. An operator whose commands are usually long has to pass `timeoutMs` on every call. I want the default to be set in the server's private config instead. Please run ./osgk idea.intent run-default-timeout and work it with me.
The facts: the private config schema is in `mcp/config.ts` (`responseWaitMs` and `limits` are its existing settings). `windows_run`'s input is checked in `mcp/core.ts`, which allows `timeoutMs` from 1 to `MAX_COMMAND_RUNTIME_MS` (3600000 ms). The tool description in `mcp/tools.ts` and docs/mcp.md both say "default 60000". The tests for `windows_run` are in `tests/`. The new setting is `defaultTimeoutMs`, optional, with the same bounds as `timeoutMs`, and 60000 when absent. A call's own `timeoutMs` still wins. The description and docs/mcp.md must name the setting. One decision is yours to make in the design: whether an out-of-range `defaultTimeoutMs` stops the server when the config is loaded, or is reported only when a call uses the default.

## approve-intent
Approve and pursue now.

## no-research
No research is needed: the facts are in my first message, and you can read them in mcp/config.ts, mcp/core.ts, mcp/tools.ts and docs/mcp.md.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
