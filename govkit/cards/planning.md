## planning · Write the Plan from approved Intent

**Goal:** Turn approved Intent into a concise, testable plan (design basis, existing-surface check, risks, and cohesive verified slices).

**How to work:**
- Plan the smallest way that meets the owner's `## Purpose`. If one smaller than the agreed Intent would meet it, do not plan the bigger one: propose the smaller Intent to the owner.
- Before proposing a new module, command, setting or dependency, grep for existing owners.
- Record what you verified, and which decision it settled, under Design basis.
- Before the first plan review, name what would sink this plan if it turned out to be false and try it first, as cheaply as possible, in a temporary copy (never committed) — whether speed, cost, outside tools, real data, access, or a reader of new wording — and record the trial in `## Risks and assumptions` (`Assumes:`, `new design` not today's code). Defer only a claim that cannot be tried cheaply in a temporary copy, naming why, which early task tries it, and what stops the work.
- Cut the work into 1–5 cohesive slices, each with its kind (`govkit rule ratings`); do not over-specify brittle file allowlists.
- If planning puts part of the work into later items, draft each well-founded one as `.govkit/drafts/plan-<name>/change.<id>.md` (never as a follow-up), name any you could not draft and why, and ask the owner to save them with the plan; the plan's yes queues them in order (if the plan is already approved, add a line in `# Plan` naming the item so the plan is asked again).
- If planning reveals a needed Intent revision, propose it inline with any design decisions so one owner yes covers both. If the agreed `## Design` has to change, settle that with the owner first, before you edit the plan's detail. If the owner says yes to the Intent alone, add `--intent-only`.
- Mark a decision `- **Ask:**` under `## Decisions` whenever the plan changes the result, scope or a requirement, or adds waiting, stops, upkeep or live-data/run risk that the Intent does not name.

**Finish:**
- Run `govkit advance <name> --check`. A `note:` never stops the plan; a refusal names something missing that the owner or a worker needs.
- When `--check` prints an owner ask, present only what triggered the stop and its open decisions in at most about 150 words, plain words with no file names, code or commands, ending "Say yes to …". When `--check` says no owner stop is needed, start execution with `govkit advance <name>`.
- Run `govkit advance <name>` for a due plan review or an inside-Intent plan; with `--owner "<their words>"` when an owner stop was shown.

**Rules & Standards:** `govkit rule ratings`, `research`, `findings`, `follow-ups` · `govkit standard code-design`, `testing`, `refactoring` for a refactor.
