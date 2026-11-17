# Progress

Work session S1 (design side) of change `account-for-mechanics-and-code`, roadmap item A1d. Branch `change/account-for-mechanics-and-code`, from commit `b0b11c52`. Commits: `S1 steps` (`steps.md`), `S1 facts` (`facts-needed.md`) and `S1 done` (this file).

## What was read

Read in full:

- `M/units.md` (the 63 steps, 48 items, 9 facts, 26 commands and the H items it lists).
- The five drafts: `drafts/review.md`, `drafts/execute.md`, `drafts/complete.md`, `drafts/routing.md` and `drafts/sessions.md`.
- `openspec-kit2/docs/rule-mechanics.md` and `openspec-kit2/schema/action-schema.md`.
- `openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs`, `proposal.md`, `M/README.md` and the roadmap.

Read in part:

- `openspec-kit2/framework.md`: lines 1–545, 556–676 and 694–870 (the preamble and every action card), 2243–2384 (the facts) and the command definitions from 2385 that the steps name (`admission`, `integrate`, `openspec-archive-rehearsal`, `openspec-show`, `plan-readiness` and others). The rules between the cards and the facts (about 870–2242) were read only where a search for a fact or a policy led there (for example 1821 and 1845).
- `openspec/changes/account-for-mechanics-and-code/design.md`: lines 300–484.
- The mapping files, at their held items only: `routing.mapping.md` 174–330 and 395; `sessions.mapping.md` 13, 1000–1030 and 1095–1110; `execute.mapping.md` 3, 11 and 66–73; `complete.mapping.md` 65–75; `review.mapping.md` 122–133.

Not read: the kit's code and tests, which are S2's and S3's.

## Row counts

`steps.md`: 231 rows, `M1` to `M231`.

| Kind of first unit | Rows |
|---|---|
| `step:` | 98 |
| `item:` | 124 |
| `h:H-A1d-1` | 6 |
| `none` (a held item that changes a route, a route command or an action's Context) | 3 |

Every one of the 63 `step:` units and 48 `item:` units of `units.md` is named by at least one row. Rows sourced from a mapping file's held text: M50 and M215 to M231.

`facts-needed.md`: 43 rows, `FN1` to `FN43`. FN1 to FN9 are the nine defined facts. FN10 to FN43 are facts the design does not define that the text relies on. Every fact a step's `Ref` names is one of the nine defined facts.

`--check facts` at the `S1 facts` commit: `steps: ok`, `facts: ok`, `scope: ok`. The `code` and `tests` sections fail on missing files, as expected until S2 and S3 run.

## Not established

- Where the design says whether a change is being executed when `execution-stop` runs (FN28). `drafts/review.md` 384–400 does not say what it reads.
- Which unit reads an idea's derived state (FN39). `drafts/review.md` 340–383 says it is derived but names no reader.
- Where the `launch-approval` setting and the publication policy are kept and how they are read (FN29, FN30). The drafts and the mapping lines read name them but not their source or observer.
- How the clean-worktree condition is observed outside `git.changes` and `branch-cleanup` (FN13).
- The command units (`command:`) and the H items other than H-A1d-1 have no row of their own in `steps.md`. Rows name them in the "Named in the text" column where their text names them. `--check facts` does not require them in `steps.md`.
- The rules of `framework.md` between the action cards and the facts (about lines 870–2242) were not read in full, so a fixed-procedure read or write stated only there may have no row.
- `units.md` quirks, recorded in `steps.md`: the Where of `step:change.propose/single-change-or-sequence` (framework.md:343, not 419), `item:routing/information/follow-ups` (routing.md:13, not 544), and line 0 for `item:sessions/commands/Pi` and `item:sessions/commands/Paseo`.
