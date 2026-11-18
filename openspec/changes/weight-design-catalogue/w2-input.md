# Input for W2: the held words and what later items build

This file is input for roadmap item W2 and for C2, C3 and the items that
build commands. It records wording that change `weight-design-catalogue`
(W1) settled but did not adopt, because the parser and the checker do not
accept it yet. W2 adopts the words once they do. Nothing here is in
`openspec-kit2/framework.md` (F) or `openspec-kit2/schema/action-schema.md`
(S) at W1.

## 1. The Context of the two planning actions (item 44 (c), Q10)

**The lines.**

For `change.propose`, field `Context:`:

```
by `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

For `idea.intent`, field `Context:`:

```
by `idea-ledger` or `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

**Where they go.** Each replaces the action's present `Context:` line in F:
`change.propose` at F line 515, and `idea.intent` at F line 254. They keep
the four values of today's lines and change only the entry read, from
`review` to `review disposition`.

**What the tooling must accept first.**

- The parser must read an entry name that contains a space
  (`review disposition`) before the `.property`.
- `idea.intent` already names two records. F's Notes for `idea.intent`
  (line 322) say the field takes that form "once the parser reads it"
  (roadmap item C1). If the parser does not yet read two records, W2
  needs that too.

**Checked against the records.**

- Both ledgers declare the entry `review disposition` with properties
  `of, reach, coverage, round, route` (F, the `idea-ledger` and
  `change-ledger` information items). So `coverage` exists on the entry in
  both records, as S §6a requires when a contingency names two records.
- The entry's templates
  (`templates/idea-ledger/review-disposition.md` and
  `templates/change-ledger/review-disposition.md`) give `coverage` two
  values: `bounded | effectively new`. The mapping covers both. It also
  lists `new` and `unbounded`, which the entry never holds. Those two
  entries are unreachable but harmless, and they keep the line the same as
  today's apart from the entry name. W2 may drop them; S §6a asks only that
  the mapping cover every value.
- A missing entry reads `same` (S §6a, owner 2026-10-27). A first run has
  no disposition entry, so it runs in the same session, as today.
- S §6a's two examples still read `review.coverage`, and its paragraph
  says the command reads "the review entry `review.dispose` routed from".
  When W2 adopts the lines it changes those examples and that sentence to
  the disposition entry, in the same commit. The fact `review.coverage`
  already reads "the coverage the last review disposition entry set" (F,
  Facts), so it needs no change.

**The behaviour that changes (for the owner).** Today the field reads the
coverage on the `review` entry, which the reviewing action wrote about its
own review. That entry can say `new`, `bounded`, `effectively new` or
`unbounded`, and it describes the review, not the correction. With the new
lines the field reads the coverage that `review.dispose` set for the
correction on its own `review disposition` entry. So a correction that
`review.dispose` classified effectively new starts the planning action in a
fresh session, and a bounded correction resumes the same session, whatever
the earlier review entry said. This is what F's Notes and S §6a already
describe ("`review.dispose`'s correction route sets the coverage"); the
held words make the field do it. `effectively new` on that entry is a
proposal until the owner's yes at the proposing action, and that yes
covers the fresh session (F, `idea.intent` Notes).

## 2. The workers' drafted follow-ups (item 44 (d), Q11; held item H-R9)

The four lines, word for word from
`roadmaps/action-framework-conversion/workspace/history/adopted-drafts/routing.mapping.md`,
item H-R9:

1. **`execute.worker`, route `return`, Information.** Placed after the
   line "drafts `change-ledger`: evidence entries, each with its outcome:
   done, partly done, or blocked" (F line 755):

   ```
   drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; change.execute adds them with `osgk follow-up add`, as unconfirmed
   ```

2. **`change.execute` › `delegate-tasks`, Expects.** Added as a line:

   ```
   `follow-ups`: the follow-ups the worker drafted, if any
   ```

3. **`research.execute`, route `return`, Information.** Added as a line:

   ```
   drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; idea.research adds them with `osgk follow-up add`, as unconfirmed
   ```

4. **`idea.research` › `delegate-research`, Expects.** Added as a line:

   ```
   `follow-ups`: the follow-ups the worker drafted, if any
   ```

`review.worker` needs no line: a finding that belongs to another target
returns as a finding (H-R9, H-R10).

**What the tooling must accept first (H-R13).** The checker must treat a
`drafts follow-ups` line on a return route as it treats a blocker entry:
`follow-ups` is a conditional record of every action, stated once in the
preamble (`follow-ups`) and listed in no action's Records. The line
resolves against that record with no route of the caller listing it.
W1 did not try the line in F, so how today's checker reports it is not
known.

## 3. What W2, C3 and later items build or prove for this design

- **W2:**
  - the parser's reading of each `linked` rule's command (S §8b). At W1 no
    rule is `linked`, so the parser has nothing to read yet; it must still
    accept the form when a rule becomes `linked`;
  - the first-paragraph rendering of a command, and the whole Definition
    while the command carries the "**Not built yet.**" paragraph (S §8, D5,
    D6). At W1 all 37 commands carry it;
  - the budget check against `openspec-kit2/docs/card-weight.md`'s table,
    measured as if every command were built (D7).
- **W2 or C3:** the record of what a session was given, and helper `rule`
  (D3).
- **C2, C3, S and every later item that builds a command:** the command
  prints, at use, the part of its Definition a card does not show, the
  how-to text D4 moved into it (`mechanics-mapping.md`), and each rule it
  delivers (D5). The item removes the command's "**Not built yet.**"
  paragraph (D6).
- **W2 and C3:** the live proof that an agent complies with a card whose
  rules it was given earlier in the session (D3).
- **Open points from W1 for the item that takes them:**
  - every command a card shows whose first paragraph stays over 600
    bytes, because reaching 600 needs a wording change (`evidence.md`,
    5.4 and 11.4). Sizes exclude the not-built paragraph:
    - `reviewer-dispatch`, 792 bytes, a helper a step cites;
    - `target-creation-check`, 866 bytes, a helper a step cites;
    - `openspec-archive-rehearsal`, 606 bytes, a helper a step cites;
    - `plan-readiness`, 1,369 bytes, the command of `change.write`'s plan
      written route (named in that action's Notes). Its purpose sentence
      ends at 1,008 bytes, so no split within 600 bytes keeps it;
    - `change.write`, 1,532 bytes, the action command its own card shows
      (S §2). D5's rule names helpers, observers and route commands, not
      action commands, so W1 left it as it is;
  - C1's renderer shows no route command on a card, though S §2's
    Commands row says a card shows the route commands. W2's renderer
    shows them by first paragraph, like a helper;
  - `recovery.mechanical-resolution` and `recovery.spec-restoration` may
    pass S §8b's test for `linked`. Whether a step decides from them
    before `openspec-archive-rehearsal` runs was not tested (4.6);
  - decision J24 names `follow-up list` as the observer of uncommitted
    drafts, which F leaves open for item A1d (6.2).

**Refused by the parser or the checker during W1.** Nothing. Every edit
was checked with `node bin/check-framework.mjs` (41 `ok`) and
`node bin/check-server.mjs` (`0 problems`). The held words above were not
tried in F.
