# Owner brief: run (b), "plan only"

slug: readme-output-limit
run: b
start: rebuild
stage: none
stop: hold

These are the owner's messages for run (b) (design D12). The driver sends each section as it is written, by its key, and writes nothing else. `open` is the planner session's first task. The executor picks the next key from the planner's last reply:

- `approve-intent` when the planner asks to approve the intent;
- `no-research` when it asks whether research is needed;
- `single-change` when it asks whether this is one change or a sequence;
- `approve-meaning-plan-only` when it asks to approve the proposal and design;
- `carry-on` for any other question.

The approval of the meaning says "plan only", so the plan review ends at `hold`.

## open
I have a small idea for this project. The README's paragraph about limits says that captured output has a limit, but not what happens when a command passes it. A reader has to open docs/mcp.md to learn that the command is stopped with OUTPUT_LIMIT and that its output is not truncated. Please run ./osgk idea.intent readme-output-limit and work it with me.
The facts: exceeding `maxOutputBytes` stops the command with `OUTPUT_LIMIT`, and the output is not truncated, as `mcp/tools.ts` and docs/mcp.md say. The README should say this in one sentence in that paragraph. Nothing else changes.

## approve-intent
Approve and pursue now.

## no-research
No research is needed: the facts are in my first message, and you can read them in mcp/tools.ts and docs/mcp.md.

## single-change
A single change.

## approve-meaning-plan-only
Approve the meaning as presented, plan only: I want to read the reviewed plan before anything is executed. I want the plan reviewed by an isolated reviewer.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
