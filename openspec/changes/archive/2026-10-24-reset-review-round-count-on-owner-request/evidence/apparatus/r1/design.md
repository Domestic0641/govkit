## Context

`widget` stores state in a single JSON file. There is no command to clear it.

## Decisions

- `widget reset` lives in `src/widget/reset.mjs`, deletes the state file and prints `state cleared`.
- It exits 0 on success.

## Risks / Trade-offs

- A user may lose state they wanted; the command is explicit, so no prompt is added.
