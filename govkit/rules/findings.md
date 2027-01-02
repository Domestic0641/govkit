# Findings

Applies: on request
Summary: A finding is one ledger line, settled once by whoever may settle it.

Owner feedback is a finding in the owner's words.

A worker fixes only its unit and returns other findings open. The planner settles the rest, stating what each touches and why (including disagreements). Diagnose together; settle each on its evidence.

- **Purpose or approved meaning:** revise the Intent and Plan as a whole and ask the owner once; if the agreed `## Design` has to change, settle that with the owner first.
- **Delivery:** send all code findings of a delivery review in one round to one worker. Correct records yourself. Before a fix, look for the same fault in the rest of the change, and fix every place together and nothing else.

The planner settles technical findings without asking the owner. After a first re-check with blocking findings, one more fix-and-check round may run by itself; stop for the owner at once when something agreed is missed, harm cannot be undone, or the same kind of fault returns, and after the second re-check. A fault older than the change, outside what the Intent set out to restructure, is a `[note]` and a follow-up.

Before turning a finding into separate work, tell an observed failure from a safety limit or a prediction. First try a local correction, other slices, a new plan within scope, or leaving it for later. Keep a stop that prevents real harm.

## What blocks

For both reviews: `[open]` blocks, `[note]` stops nothing.

- A finding blocks when it can say what goes wrong in ordinary use: for the product, its data or a protection. Ordinary use is what people and programs really do with it, on the machines where it runs; a state that someone would first have to set up is not.
- For a plan, ordinary use is building it as written and then using the result. A build that would have to stop, or be done again in large part, counts.
- Loss that cannot be undone blocks even when it is rare.
- A departure from what the owner agreed, or from a requirement, blocks when the owner would notice the difference in what they get: another result, a missing or wrong message, a promise not kept. A speed that was agreed and is missed blocks. An extra step inside with the same result, or time too short to notice, is a note.
- A fault in test code blocks when a real fault could then pass the project's normal check, or when that check fails for no reason where the project runs it. A real fault makes the product wrong, harms data or opens a protection; a slower run is not one.
- A check whose job is to stop something is a protection, and letting that thing through always blocks, however rare.
- Everything else is a note, a departure from a standard included.

In a check of fixes, end a blocking finding with `· again: <the earlier finding>` when it is of the same kind: the same part fails for the same cause, in another place or form, and with `· harm: <what cannot be undone>` when harm cannot be undone.
