# Design-text drafts: the exact words this change puts into K

K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md` and CW is `K/docs/card-weight.md`. This file
holds every sentence the change adds to or replaces in the design text and
on a card. The executor copies from here and writes none of it. A passage
is located by its text, not by a line number: the line numbers given are
those at `main@2c949aa19` and move when C2 merges. If a "from" text is not
found exactly once after C2 has merged, work stops and returns to the
planner (design, "When execution returns to the planner").

## 1. The held words (design D7)

The source is `openspec/changes/archive/2026-11-18-weight-design-catalogue/w2-input.md`,
sections 1 and 2. The lines below are copied from it, word for word.

### 1.1 The two Context lines (F)

`idea.intent`, field `Context:` (line 254). From:

```
by `idea-ledger` or `change-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

To:

```
by `idea-ledger` or `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

`change.propose`, field `Context:` (line 515). From:

```
by `change-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

To:

```
by `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

All four coverage values stay, including `new` and `unbounded`, which the
entry never holds. The lines then match the wording the owner confirmed.

### 1.2 The four follow-up lines (F)

1. `execute.worker`, route `return`, Information. A new line directly after
   the line that begins "drafts `change-ledger`: evidence entries, each
   with its outcome":

   ```
       - drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; change.execute adds them with `osgk follow-up add`, as unconfirmed
   ```

2. `change.execute`, step `delegate-tasks`, field `Expects`. The field is
   one line whose items are separated by `;`. Append to the end of that
   line:

   ```
   ; `follow-ups`: the follow-ups the worker drafted, if any
   ```

3. `research.execute`, route `return`, Information. A new line directly
   after the line that begins "drafts `research`: report entries":

   ```
       - drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; idea.research adds them with `osgk follow-up add`, as unconfirmed
   ```

4. `idea.research`, step `delegate-research`, field `Expects`. Append to
   the end of that line:

   ```
   ; `follow-ups`: the follow-ups the worker drafted, if any
   ```

### 1.3 Schema §6a (S)

The two examples change as the two Context lines above do: in each,
`review.coverage` becomes `review disposition.coverage` (lines 337 and
346). The sentence after the second example changes. From:

> The command reads the entry whose open line is addressed to this action
> (§6b), in whichever record holds it: the review entry `review.dispose`
> routed from, in the idea ledger for a line raised against the idea or in the
> change ledger for a line raised against the change.

To:

> The command reads the entry for the open line addressed to this action
> (§6b), in whichever record holds it: the review disposition entry that
> `review.dispose` wrote for that line, in the idea ledger for a line raised
> against the idea or in the change ledger for a line raised against the
> change.

Nothing else in §6a changes. The fact `review.coverage` in F is not
edited: it already reads "the coverage the last review disposition entry
set".

## 2. The rename of `Intent` to `Summary` (design D8)

Only the rule field is renamed. The idea's intent entry, the word "intent"
in prose, and history text in a Kit source or in S §11 keep their words.

| File | Where | From | To |
|---|---|---|---|
| F | each of the 58 rules, the field label line | `**Intent:**` | `**Summary:**` |
| S | §8, table row "Rules", Item fields | `Status, Applies (…), Intent, Statement, Kit source` | `Status, Applies (…), Summary, Statement, Kit source` |
| S | §8, the paragraph that begins "**Intent (owner, 2026-11-18; replaces the form of 2026-10-26).** Every rule carries an Intent before its Statement" | that lead and first clause | "**Summary (owner, 2026-11-18; the field was named Intent until change `lighter-design-tooling`).** Every rule carries a Summary before its Statement" |
| S | §8, "Statement style" | "The Intent gives the purpose;" | "The Summary gives the purpose;" |
| S | §8b, table, first row | "with its title, id and Intent or Summary" | "with its title, id and Summary" |
| S | §8b, table, third row | "One line: title, id, Intent and the command that delivers it." | "One line: title, id, Summary and the command that delivers it." |
| S | §8b, "Every card shows the summary." | "shows that rule's Intent, whatever else it shows" | "shows that rule's Summary, whatever else it shows" |
| S | §8b, "Full text once per session." | "one line: title, id and Intent." | "one line: title, id and Summary." |
| CW | "Where each rule is delivered", last paragraph | "the rule's `Intent` field (schema §8)" | "the rule's `Summary` field (schema §8)" |

After the edit, `grep -n 'Intent' schema/action-schema.md` finds only the
new §8 lead ("was named Intent") and §11's history line, and
`grep -c '^\*\*Intent:\*\*' framework.md` prints 0.

## 3. The sentences the renderer owns (design D1, D2)

A card's text comes from F or a template. These are the only sentences the
renderer itself writes. Each restates S §8b.

| Place on the card | Text |
|---|---|
| Under `# Always-on rules`, before the list | `Each of these is given in full in the session's instruction file, which was loaded when the session started.` |
| Under `## Open items`, after the topic's Summary | ``(full rule: `open-items`, in the session's instruction file)`` |
| Heading for the commands of routes | ``## Command `<id>` · <Title>`` |
| Heading for `linked` rules | `## Rules delivered by a command` |
| One line for a `linked` rule | ``- **<Title>** (`<id>`): <Summary> Delivered by command `<command id>`.`` |
| Heading for rules given earlier | `## Rules given in full earlier in this session` |
| The paragraph under that heading | ``This session was given these rules in full earlier. If you no longer have a rule's full text, for example after the conversation was compacted, print it with `osgk rule <id>` before the step that cites it.`` |
| One line for a rule given earlier | ``- **<Title>** (`<id>`): <Summary>`` |

The first two replace C1's sentences "Each rule is given in full under
Rules in full below." and "(full rule: `open-items`, under Rules in
full)", which are no longer true once the static items leave the card.

For the reference arm of the live comparison only, the evidence apparatus
replaces the paragraph under "Rules given in full earlier in this session"
with the text in `live-comparison.md`, "The three card forms". The renderer
does not carry that text.

## 4. The two provisional passages, after the owner's decision (design D11)

The owner decides at task 8.1. Wording A applies if the owner confirms
once-per-session printing. Wording B applies if the owner reverts to every
cited rule in full. `<date>` is the date of the owner's decision. If the
owner chooses anything else, such as delivery by reference, no wording here
applies and the work returns to the planner.

### 4.1 S §8b, the paragraph "**Once per session is conditional (owner, 2026-11-18).**"

The whole paragraph is replaced.

**Wording A:**

> **Once per session, where the runtime can tell (owner, 2026-11-18 and
> \<date\>).** A command prints a `pasted` rule once per session only where
> the runtime can tell that the session still holds the rule's full text.
> The runtime tells from the harness's own record of the session: a rule
> printed in full before the session's latest compaction, and not kept by
> it, counts as not given and is printed in full again. An adapter that
> cannot read such a record treats every rule as not given and prints it in
> full. The live comparison of change `lighter-design-tooling` (roadmap item
> W2) supports this design in one run of each option; its `evidence.md`
> holds the result. C3 builds the detection with its record of what a
> session was given.

**Wording B:**

> **Every cited rule in full (owner, \<date\>).** After the live comparison
> of change `lighter-design-tooling` (roadmap item W2), the owner chose to
> print every cited `pasted` rule in full on every card. This paragraph
> overrides "Full text once per session" and "How the command knows" above
> and the once-per-session wording of §2 and §8: the action command renders
> every card as its option for the whole card in full does. The renderer
> keeps the once-per-session form, and only a later governed change may
> adopt it. The change's `evidence.md` holds the result of the comparison.

### 4.2 CW, the paragraph "**The designed limit is provisional.**" and its table row

**Wording A.** The table row label "Reference small change, designed
(provisional)" becomes "Reference small change, designed". The paragraph is
replaced by:

> **The designed limit is confirmed (owner, \<date\>).** The limit for the
> reference small change, designed, assumes that a `pasted` rule is printed
> in full once in each session. The live comparison of change
> `lighter-design-tooling` (roadmap item W2) supports that design, under
> schema §8b's condition that the runtime can tell the session still holds
> the rule. Where it cannot tell, cards are printed in full and the limit
> for the reference small change in full applies.

**Wording B.** The table row label becomes "Reference small change,
designed (not in use)". The paragraph is replaced by:

> **The design prints every cited rule in full (owner, \<date\>).** After
> the live comparison of change `lighter-design-tooling` (roadmap item W2),
> the owner chose to print every cited `pasted` rule in full on every card.
> The limit for the reference small change in full is the one that holds.
> The designed row is kept for comparison, and no card is rendered that
> way. This paragraph overrides the once-per-session wording under "Where
> each rule is delivered" and "The reference small change".

In both wordings the budget numbers stay as they are.
