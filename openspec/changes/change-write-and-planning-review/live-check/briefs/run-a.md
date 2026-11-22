# Owner brief: run (a), a first run to the plan review

slug: readme-runtime-limit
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

The idea needs no research: the owner gives the facts. A one-sentence edit is reviewed at Verification rigor, which F does not isolate, so `approve-meaning` asks for an isolated review: F's isolation rule isolates at the owner's request (task 9.3, the first run (a)).

## open
I have a small idea for this project. The README's paragraph about limits says that "child runtime and captured output have limits", but it does not say what the runtime limit is. A reader has to open docs/mcp.md to learn it. Please run ./osgk idea.intent readme-runtime-limit and work it with me.
The facts: `windows_run`'s `timeoutMs` defaults to 60000 ms (one minute) and its maximum is 3600000 ms (60 minutes), as `mcp/tools.ts` and docs/mcp.md say. The README should state both numbers in that paragraph and point to docs/mcp.md for the rest. Nothing else changes.

## approve-intent
Approve and pursue now.

## no-research
No research is needed: the facts are in my first message, and you can read them in mcp/tools.ts and docs/mcp.md.

## single-change
A single change.

## approve-meaning
Approve the meaning as presented. Start now. I want the plan reviewed by an isolated reviewer.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.
