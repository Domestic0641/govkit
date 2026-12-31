## intent · Shape what is wanted

**Goal:** Work out with the owner what is wanted, as one item or an ordered sequence of items, and rate what starts now.

**What to produce:**
- The smallest complete version that meets the owner's purpose, and nothing beyond it unless the owner's own words ask for it. Look first for a fix inside what exists. Say it in `Smallest:`, and tell the owner what it leaves out.
- Plain outcomes, boundaries, dependencies, and any capability requirement deltas.
- `## Strategy check` at the required depth (`govkit rule follow-ups`). A request for strategy or what to work on next is this same work at `portfolio` / `full` depth; follow "Strategy review" there.
- `## Design` when more than one design would do or the owner wants to discuss it. Talk it through until the owner is settled; write no plan detail before.
- `## Removals` before that shape. Put each piece to the owner first, with what is lost if it goes; when they decide otherwise, change its line to `remove` or `keep: <their words>` before you record the yes.
- `## Target shape` when Kind is `simplify` (`govkit standard refactoring`). Show the owner the modules in plain words, above all what stays mixed; the yes covers them. For any other Kind, tell the owner whether existing code will be restructured; if it will, the Kind may be wrong.
- `## Tests` when Kind is `simplify`. Tell the owner which tests are left as they are, and why, above all a set over its time budget. Where the work needs more than one change, follow "Plan the sequence" in `govkit standard refactoring`.
- Every item with enough basis, so the planning work is saved: later items as `change.<id>.md` beside this draft. The first opens, the rest queue.
- A `Depends on` link only for a substantive reason: it needs what the earlier item delivers, or both rewrite the same code. Never for caution; guard a shared cap in each item's Definition of Done.
- Ratings with one-line reasons for the item starting now.

**Finish:**
- Put items, ratings, and each `Upkeep:` verdict and later cost ("build nothing" an option) to the owner in one stop ending "Say yes to …".
- On their yes, run `govkit advance <name> --owner "<their words>"`.

**Rules:** `govkit rule capabilities`, `ratings`, `research`, `follow-ups`.
