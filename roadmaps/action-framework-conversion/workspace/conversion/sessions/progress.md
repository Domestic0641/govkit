# Progress of the sessions conversion (A6b)

Change `design-planner-session-and-launches`. Each sitting keeps this file current: the state of each step, the sources read, and what the next step needs. A handoff note closes each sitting.

## Sitting S1 (drafting; Claude Fable 5.2, high; 2026-11-16)

Started at `4aa65c577`, on `change/design-planner-session-and-launches`, with a clean worktree and none of S1's commits present.

| Step | State | Commit |
|---|---|---|
| 1. Drift | done | `S1 drift` |
| 2. Drafts | not started | |
| 3. Mapping and held text | not started | |
| 4. Rows and mentions | not started | |
| 5. Owner sheet and status | not started | |
| 6. Plain-language pass | not started | |
| 7. Check and hand off | not started | |

### Step 1: drift

- **Read:** the change's confirmed meaning, proposal and design; the roadmap's Source direction, cutover line, Principles and item A6b, and the two review entries of 2026-11-16; `K/schema/action-schema.md`; `K/docs/principles.md`; the mapping brief, §7 and §13; the A6a section of `W/STATUS.md`; `W/drafts/routing.md` and the held items of its mapping; `conversion/routing/drift.md`; `README.md`, `rows.md`, `mentions.md` and `sources.md` of this folder; `git diff 64424a6f 137ebaa3` for each of the 30 changed source files; `.openspec-kit/standards/harness-workspaces.md` in full at the base, and "Assess and clean integrated residue" and "Clean integrated local state" of the operations standard.
- **Result:** `drift.md` names all 30 changed files. 10 of the 34 rows are stale, and the register mention REG1 with them. A6a had marked all of them. 13 new statements are rows `SD1` to `SD13` in the Drift table of `rows.md`, with their Home and Locator still empty.
- **For step 2:** the drafts must give a home to `SD1` to `SD13`. `SD7` (waiting for an isolated review across several calls) bears on the waiting rule. `SD10` to `SD12` (today's inventory, release and report of leftover branches) are the baseline for the cleanup rule. `SD9` shows that `framework.md`'s `session-launch` still names an approval source, which the kit has retired.
