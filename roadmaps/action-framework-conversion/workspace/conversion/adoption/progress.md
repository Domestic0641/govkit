# Adoption progress (change `adopt-remaining-drafts`)

## S0, 2026-11-17

S0, the baseline. Claude Opus 5.5 (claude-bridge/claude-opus-5-5), high. The Execute orchestrator launched it at `409c3efb2`. It wrote `N/register.md` and this note, and changed nothing else.

**What was read.**

- the sitting file `C/sittings/s0-baseline.md`; `C/design.md` (D3 at line 271, D4 "S0, the baseline" at 365 to 384, the S3 open points at 473, D5's live proofs at 512, D6 at 599);
- `N/units.md`;
- the six mapping files under `W/drafts/` (review, execute, complete, routing, sessions, mechanics), in full;
- the five drafts (`review.md`, `execute.md`, `complete.md`, `routing.md`, `sessions.md`) at the places the items name;
- the drafted templates under `W/drafts/templates/`, and whether a file exists at each `K/templates/` path;
- `K/framework.md` and `K/schema/action-schema.md` at every anchor an item names;
- roadmap item A4b (`R:858-925`), the execution decision (`R:86-100`), and the roadmap lines that the `MN` units name;
- the line of every `MN` unit in its file, and the lines around it where the line alone did not say what it concerns.

**Counts.**

- 282 entries: AD1 to AD266 from the six mapping files, AD267 to AD279 for the roadmap points, and AD280 to AD282 found while reading the mentions.
- By Kind: 91 edit to a draft item, 69 edit to an adopted item, 56 whole item, 22 template or example, 14 recorded decision to apply, 13 open point, 5 schema edit, 4 partial item, 4 document edit, 4 record.
- By Text: 98 `exact`, 184 `needs placing`. 19 entries carry `Adoption: none`.
- Units: all 75 `DI` and all 224 `HI` units are in entries. Of the 433 `MN` units, 149 are in an entry's `Units`, and 284 are in the closing table "Mentions that need no entry".
- `check register`: `register entries: 282`, `ok`.

**The step 5 searches.** Each search covered the six mapping files and the five drafts. Counts are matching lines, with occurrences in brackets.

| Search | Lines | Lines that are not a unit's line |
|---|---|---|
| "A4b" | 172 (218) | 0 |
| "at adoption" | 9 (9) | 0 |
| "when it adopts" | 3 (3) | 0 |
| "adopts" | 58 (58) | 0 |
| "held for" | 18 (18) | 7 |

The seven "held for" lines are not addressed to A4b:

- three are the headings "Rows held for other workflows" (`review.mapping.md:144`, `execute.mapping.md:75`, `complete.mapping.md:84`);
- `complete.mapping.md:93` is held for A6;
- `sessions.mapping.md:1105` is held for A1d;
- `execute.md:3` names `recovery.bounded`;
- `sessions.md:3` names the rows A6a held for A6b.

The rows under two of those headings name no owner (Could not establish, item 14). Every other hit is the line of an `HI`, `DI` or `MN` unit, and the register names each of those units.

**What could not be established.** There are 15 questions, each with where it was looked for. They are in the register, under Opening › "Could not establish". In short:

- where the `blocker` entry is declared;
- which drafted `change-ledger` is the base;
- `change.execute`'s Context (`fresh` at `R:868` against H-S21's `same`);
- the place of the Adapter list and of the harness adapters;
- `routing.focus-reminder`;
- the tasks template's path;
- H-M67 and H-M68's order;
- H-M80's anchor;
- whether H-M84's words replace or add;
- the end of H-M75's Statement;
- H-A1d-1 on a branch that is not checked out;
- the words of H-S18's Kit-source part, and the line numbers of H-S29 row 12;
- whether "drops the repetition" removes the Notes sentence too;
- the owner of the rows held at adopted `change.write`;
- the cells of the re-pointed frame rows.

**Observations: things in the sources that are wrong or contradict each other.**

1. `R:868` says `change.execute` runs at Context `fresh`. H-S21 sets "**Context:** same" with profile `executor` and says it changes Q7 point 1 (`W/drafts/sessions.mapping.md:375-402`). See AD117, AD162 and AD268.
2. Review H-K1 (AD24) gives a Context contingency that omits "new: same | unbounded: same".
3. Execute H-I1 (AD43) names the `review.md` copy of `change-ledger`. The later whole copy in `complete.md` does not carry that sentence.
4. AD46 and AD64 edit the same Definition of `plan.progress`, and AD27 and AD66 edit the same Definition of `openspec-archive-rehearsal`. The sources do not merge either pair.
5. Source notes appear inside the quoted held words of AD29, AD30, AD31, AD45, AD48 and AD52.
6. The `execution-stop` anchor ends in the middle of a sentence (`W/drafts/review.md:393`).
7. The card's Context `same` conflicts with row 11 of `K/docs/context-transitions.md`.
8. The H-R18 anchor (AD114) is found twice in `W/drafts/review.md`.
9. Schema line 183 breaks a sentence across a line, so an anchor that spans the break does not match.
10. "Execute now, local only as approved." occurs 7 times in the drafts.
11. The tasks template exists only as `W/drafts/templates/change/tasks.md`; `K/templates/change/` does not exist.
12. The Q14 sentence is found once in `W/drafts/routing.md` and 0 times in `K/`.
13. Step `delegate-research` of `idea.research` is in `K/framework.md` only, not in `W/drafts/routing.md`.
14. Many H-M items give their places as rows' line numbers, not as quoted anchors.
15. `W/conversion/complete/progress.md:226` records, for A4b, that the `integration-check` Definition says "from `archive-change`". `W/drafts/complete.md` no longer contains that phrase: line 251 reads "called from `change.complete`'s steps". MN-73 is therefore listed as a record of finished work.
16. The owner-approved record at `W/conversion/execute/for-owner.md:149-152` puts the general rule in `work.delegation`. Held item H-R4 targets `recovery.bounded`, on the owner's later direction "It's part of recovery." (`W/drafts/execute.mapping.md:62`). The register follows H-R4 (AD42).
17. `W/conversion/mechanics/brief.md:101` says "A4b adopts H-M77 and H-M76". H-M77 was later withdrawn (AD255).
18. The "Held for others" row at `W/drafts/sessions.mapping.md:1021` reads "Decided, and no longer held", yet its owner cell says "A4b adopts the text". The text is in H-S10 (AD151).
19. The roadmap counts 78 held and 10 withdrawn H-M items. The mechanics mapping agrees.
20. Item N12 (`W/conversion/routing/for-owner.md:138`) records that the work held for A4b exceeds "adoption only, with no new design". Its examples are the live proofs and the 25 wording items (AD119, AD120, AD122).

**State.** Last commit before this note: `bdc176fa6 S0 register`. `C/tasks.md` is not ticked and no evidence is written; both are the orchestrator's. Owner decisions that the register leaves open are the "Could not establish" items above. None was asked.
