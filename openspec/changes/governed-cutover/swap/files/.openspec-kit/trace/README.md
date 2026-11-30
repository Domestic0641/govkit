# The trace

Every sentence that a session of this kit reads can be walked back to the paragraph of the original kit it came from. This page says how to walk it, how to read a row of the tables, how to put a sentence back, and what an item must do when it changes a sentence.

It is for kit maintainers and for whoever traces a lapse: a session did something wrong, and you want to know which instruction addressed that behaviour, what became of it and why.

Nothing here reaches a session. The install copies none of `trace/`, `reference/` or `bin/trace.mjs`, and `check-framework` checks that no install list names them.

Run every command on this page from the repository root.

## Reading old paths

"The original kit" on this page is v1, the kit that governed this repository
until change `governed-cutover`. That change removed v1 from the tree and
renamed this kit's folder from `openspec-kit2/` to `.openspec-kit/`. The tables,
the ledgers, the mapping files and the reference copies were written before
the cutover, and they keep the old names. Read them like this:

- **`openspec-kit2/...`** is this kit before the rename. The same file is now
  at `.openspec-kit/...`. To follow the file's history from before the cutover,
  name the old path, for example `git log -- openspec-kit2/framework.md`.
- **`.openspec-kit/...`**, in a ledger row, a Kit source field or a mapping
  file, is a file of v1. A spec under `openspec/specs/...` that is no longer
  in the tree was retired with v1. Read either at the tag `v1-final`, the
  default branch's last commit before the cutover, where it still exists:
  `git show v1-final:<path>`.

## What is here

| Path | What it is |
|---|---|
| `trace/table/actions.md` | One section for each action: a row for every sentence of its Purpose and steps |
| `trace/table/rules.md` | One section for each rule that a card pastes or an agent fetches |
| `trace/table/always-on.md` | One section for each preamble topic and each rule that was always-on before item M3 |
| `trace/table/facts.md` | One section for each fact |
| `trace/m1/` | The table of item M1, which shortened the rules before item M3 placed them |
| `reference/framework-before-m3.md` | `framework.md` whole, as it stood before item M3 |
| `reference/templates-before-m3/` | Each record template that item M3 changed, as it stood before |
| `reference/rules-before-m1.md` | The rules and topics before item M1 |
| `bin/trace.mjs`, `trace/lib/` | The tool: `split`, `rows`, `original`, `check`, `owner` and `reading`. `reading` writes the packets of an independent reading (each row with its original and the text now that it names) into a folder outside the kit |

The test that decides where a sentence lives is in [`docs/placement-model.md`](../docs/placement-model.md). This page does not repeat it.

## The walk

The walk from a behaviour back to the original kit has six links.

| Link | Where it is | How to see it |
|---|---|---|
| 1. The text now | `framework.md` | `node .openspec-kit/bin/rule.mjs <id>` prints a rule or topic. `node .openspec-kit/bin/render.mjs <action>` prints a card. `node .openspec-kit/bin/trace.mjs split --now <id>` numbers the sentences |
| 2. Its row | The element's section in `trace/table/` | Open the table and find the heading `## <id>`. A sentence that moved has its row in the section of the element it came from; the head of the section it moved into says which that is |
| 3. Its original before M3 | `reference/framework-before-m3.md` | `node .openspec-kit/bin/trace.mjs split <id>` numbers the sentences as the rows name them. `trace.mjs original <id>` prints the element whole |
| 4. For a rule or a topic: what M1 did | `trace/m1/table/`, and `reference/rules-before-m1.md` | Find the heading `## <id>` in M1's table. `trace.mjs original --m1 <id>` prints the text before M1 |
| 5. The element's mapping | For a rule, a topic or a fact: its **Kit source** field. For an action: `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/history/adopted-drafts/<workflow>.mapping.md` | The field or file lists the distillation groups (`G…`) and the ledger rows (`R…`) the element was written from |
| 6. The ledger row | `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/<ledger>/ledger.md` | `node .openspec-kit/bin/trace.mjs rows <ledger> <row>…` prints the original kit's file and paragraph, its statement, and where it went |

A row's Trace cell names link 6 directly when the sentence was removed, shortened, restored or moved into code or a template. For a sentence kept word for word the Trace cell is empty, and link 5 gives the ledger rows.

**Between the first adopted draft and M1.** The mapping files are the drafts as first adopted. A sentence changed after that and before M1 has its change in the history of `framework.md`. `git log -S'<a few words of the sentence>' --oneline -- openspec-kit2/framework.md` (the file's path before the cutover) lists the commits that added or removed those words, and each commit names its change, whose archive under `openspec/changes/archive/` holds the reasons.

### A worked example

A session recorded a waived check as "passed". Which instruction addresses that, and where did it come from?

1. **The text now.** The rule on waivers is `owner.overrides`:

   ```
   node .openspec-kit/bin/rule.mjs owner.overrides
   ```

   Its paragraph "Before and after acting" holds the sentence: "Record `waived`, never `passed`, and do not request the same confirmation again." The rule is `fetched`: the agent prints it when the owner waives something. So the next question is whether the session was told to print it. `trace/table/rules.md`, section `owner.overrides`, names the line that does that: paragraph "Exact overrides" of `owner.authority`, which every card that pastes that rule carries.
2. **Its row.** The head of the section `owner.overrides` says that the rule holds sentences 7.1 to 7.6 of `owner.authority`. In the section `owner.authority` of the same table, the row `7.1–7.6` has the placement `rule (owner.overrides) · kept`: the sentences moved whole and word for word.
3. **Its original before M3.**

   ```
   node .openspec-kit/bin/trace.mjs split owner.authority
   ```

   Sentence 7.4 is the one. `trace.mjs original owner.authority` prints the rule as it stood, with its Kit source.
4. **What M1 did.** In `trace/m1/table/08-owner-docs.md`, section `owner.authority`, the row `7.1–8.2` reads `boundary | shorten`: M1 shortened these paragraphs. The text before it:

   ```
   node .openspec-kit/bin/trace.mjs original --m1 owner.authority
   ```

5. **The mapping.** The Kit source of `owner.authority` names `conversion/frame/distillation.md`, group G13, with the ledger row R11 among its rows.
6. **The ledger row.**

   ```
   node .openspec-kit/bin/trace.mjs rows frame R11
   ```

   It prints the source, `.openspec-kit/templates/agents-block.md#OpenSpec Governance Kit ¶8`, and the original kit's words. The source is a v1 file: read it with `git show v1-final:.openspec-kit/templates/agents-block.md`. The words are: "record “waived,” not “passed,” and do not request the same confirmation again".

The walk ends at a paragraph of the original kit. It shows where the instruction came from and what became of it. It does not show that a removal was safe: a run shows that.

## How to read a table

A table file has one section for each element, under a heading `## <id>`. A section holds:

- **A head**, in one or two lines: what became of the element as a whole. It is unchanged, rewritten, now `fetched`, split, folded into a card, or new. Where a rule's delivery kind changed, the head says "Applies: `pasted` at the base, `fetched` now".
- **The rows:** one for every sentence of the element as it stands in `reference/framework-before-m3.md`. A row may cover a run of sentences that share one placement.
- **"New text"**, when the element holds a sentence now that no sentence of the base stands behind: the sentence, why it was added, and its source. For an action, each line begins with the step it is in: `` `<step>`: "…" ``.
- **"Structural changes"**, in an action's section: every difference between the action's fields at the base and now, each with its reason and its source.

A rule that did not exist before has a section with a head and no row.

### The four cells of a row

| Cell | What it holds |
|---|---|
| **Sentences** | For an action, the step's name (or `purpose`) and sentence numbers: `develop-objective 1–3`. For a rule, a topic or a fact, `<paragraph>.<sentence>`: `7.1–7.6, 8.2` |
| **Placement** | Where the sentence lives now (the table below) |
| **What holds it now, and why** | For a removal: what the instruction was for and what holds that purpose now. For a move: the place it moved to. Empty only for a sentence kept unchanged. It may end with a mark (below) |
| **Trace** | Ledger rows, as `<ledger> R…, R…`, or the decision that added the sentence: the owner's direction with its date, or a change and its design decision. Several parts are separated by `;`. "The same" repeats the cell of the row above |

### Placements

| Placement | Meaning |
|---|---|
| `card · kept` | In the step, word for word. `card (<action>) · kept` names the card when a sentence of a rule, topic or fact moved onto one |
| `card · shortened` | In the step, in fewer words or joined with another sentence. The reason says what was cut and what holds it |
| `rule · kept` | In the same rule or topic, word for word. `rule (<id>) · kept` names another rule that now holds it |
| `rule · shortened` | In the same rule or topic, reworded. `rule (<id>) · shortened` names another rule |
| `rule · restored` | In the same rule or topic, with words put back from its original before item M1. The reason quotes them |
| `card (<action>) · restored` | The same, for a sentence of a rule that this change moved to one card |
| `fact · kept`, `fact · shortened` | In the fact's Definition |
| `template` | A heading or a question in a record template, which the row names |
| `code` | A built command does it or refuses it. The row names the command |
| `removed · repeats` | Removed. Other text that the same session reads says it. The row names the rule and paragraph, or the step |
| `removed · held` | Removed. A command, a record, a template or an exit holds the purpose. The row names it |
| `removed · unprompted` | Removed only because a capable model does it unprompted. A run is most likely to prove these wrong, so the check lists them |

### Marks

A reason cell may end with a mark: `Mark: <command> (<item>): <what the command would do>`. It names prose that a command could hold once it is built, and the roadmap item that would build it: `Sb`, `C4`, `C5`, `C6` or `after cutover`. The command is one of the Commands catalogue, an action's own command, or `new <name>`. The text stays until that item moves it. `node .openspec-kit/bin/trace.mjs owner` lists every mark by item.

## The check

```
node .openspec-kit/bin/trace.mjs check
```

It reports `0 problems` only when every sentence in scope has exactly one row and every row holds. `--summary` prints one line for each row. The head of `trace/lib/check.mjs` lists the eleven things it verifies. In short:

- **Coverage.** Every base sentence is in one row, and no row names a sentence that does not exist.
- **Kept is word for word,** in the place the row names.
- **A reason and a trace** where a row needs them, and every ledger row cited exists.
- **A removal names what carries it.** For `removed · repeats`, a rule, topic or step that exists now and reaches every session the sentence reached before. A removal from the always-on text must rest on the always-on text, unless only one action's session acts on the sentence: the row then says "Only `<action>` acts on it", and the check lists it. For `code`, a command that is built.
- **New text is listed.** Every sentence of a rule, topic or fact now is a kept sentence, comes from one shortened or restored row, or is listed under "New text".
- **Structure.** Every changed field of an action is listed, and a stop, a record or a route that is gone names an owner decision.
- **Fetched rules** are in no step's `Ref`, are named by a call of `osgk rule` that reaches a session, and that line reaches every card that carried the rule's sentences before.
- **Facts.** A Definition is at most 300 bytes, and a step's text names each fact in its `Ref`.
- **Marks** name a command and an item.
- **The reference copies** have the sha256 recorded below.

**What the check cannot show.** It shows that a removal names a carrier that exists and reaches the card. It does not show that the carrier says the same thing, and it does not show that a new step says no more than its original. A person or an independent reader has to read for that.

`node .openspec-kit/trace/lib/known-answers.mjs` runs the check on a small scratch kit with one planted defect for each kind of check, and shows that each is reported.

## The reference copies

The check fails when a copy differs from the sha256 recorded here, or when a file under `reference/` or `trace/m1/` is not in this table.

| Copy | What it is | sha256 |
|---|---|---|
| `reference/framework-before-m3.md` | `framework.md` whole, as it stood before item M3 (`main@46e1b8689`) | `183d381438c03c1979e27267648ff7f13998464bede8fc322f1d7841f82d061d` |
| `reference/rules-before-m1.md` | The rules and preamble topics before item M1 reduced them | `23a0caf5c8d7a89d565cf2f69fc2d6e2e04a990e32968464789fcd87493dee3b` |
| `reference/templates-before-m3/change-ledger/review.md` | A record template as it stood before item M3 | `4a5dc071396cae0faed11f22983aed407d65c4284945eb4d985af6164a255125` |
| `reference/templates-before-m3/idea-ledger/sequencing-decision.md` | A record template as it stood before item M3 | `c9e20ca040017be2b9bf144d3a8ca52722df984e28686a40fd5254e650c2cb74` |
| `reference/templates-before-m3/idea/intent.md` | A record template as it stood before item M3 | `5e2ea51828ffffa82b1db86cac4f4deb3303b4e33fd269c165a2624060bf2ff3` |
| `reference/templates-before-m3/idea/sequence.md` | A record template as it stood before item M3 | `983a077d04222a2526900b46c0c6753ffd343e63854d7dde5a9adc6eb0060b1f` |
| `reference/templates-before-m3/research/plan.md` | A record template as it stood before item M3 | `64e09da08196808b807063c91080e754140671f4137e0e20d5273c102bb2e604` |
| `reference/templates-before-m3/research/report.md` | A record template as it stood before item M3 | `439c9b80a3bedfbb89dd2beffa7490db383598a8b109c4db1e8c574e8237ccfe` |
| `trace/m1/moves.md` | M1's list of sentences moved between rules | `47d46ce061edbc3c6257a5110fa356465d2f308d2bf33233330da7bb40327730` |
| `trace/m1/table/01-topics.md` | M1's table: its decision for each sentence it read | `0b30005f45dbad3709656fc91e8a1060fc072ede0d0749a2c42f86ab45f1cf11` |
| `trace/m1/table/02-always-on.md` | M1's table: its decision for each sentence it read | `111adc628b40213e250dab8473843a840fcd745dbc728da98cd2edcd358047ee` |
| `trace/m1/table/03-routing-pasted.md` | M1's table: its decision for each sentence it read | `9c063fba5fdfaa9e901d8bc69e134c2baa707ffe8a14f4075803921f700e4d0b` |
| `trace/m1/table/04-sessions.md` | M1's table: its decision for each sentence it read | `9c3eef4339ccd4135d60539c043cb0f9fa07ebaa943082a97035167735d400ab` |
| `trace/m1/table/05-planning.md` | M1's table: its decision for each sentence it read | `a8ec4d68d9a91cb4773c976cbe7e2d02de11a801a12f4868c19c2cfa9c03ee6d` |
| `trace/m1/table/06-evidence.md` | M1's table: its decision for each sentence it read | `f70d8a18099c077b897fbdfe861a6c5962841bc55fc05871f3311ba34d28e823` |
| `trace/m1/table/07-review-recovery.md` | M1's table: its decision for each sentence it read | `74ca81e15a9c342c098624a446b8fb778450bda39715d24da538f12fdfc4232b` |
| `trace/m1/table/08-owner-docs.md` | M1's table: its decision for each sentence it read | `097d26d1b346aafeeabf34db69e75bdaad09abdede8d99916440fdfcf651772c` |

A reference copy is never edited. When a later item changes a record template that has no copy yet, it first adds the template as it stands to `reference/templates-before-m3/` and adds its line here.

## Restoring a sentence

Use this when a removal or a shortening proves wrong.

1. Find the sentence's row and its number (`trace.mjs split <id>`).
2. Copy the sentence from `trace.mjs original <id>` into `framework.md`, in the rule or step that should hold it. For words that item M1 cut from a rule or topic, copy them from `trace.mjs original --m1 <id>`.
3. Change the row: `rule · kept` or `card · kept` for a sentence that is back word for word; `rule · restored` for a rule or topic that has words back from before M1, with the words quoted in the reason and the finding or run that asked for them.
4. Run `trace.mjs check` until it reports `0 problems`, then `node .openspec-kit/bin/check-framework.mjs`.

Restoring needs no decision beyond the finding that asked for it. Any other change to a sentence follows the next section.

## When a later item changes a sentence

Every item that changes a sentence of an action's Purpose or steps, of a rule's or topic's Statement, or of a fact's Definition does all of this in the same change:

1. **Place it again** by the test of [`docs/placement-model.md`](../docs/placement-model.md).
2. **Update its row.** The row keeps naming the sentence of `reference/framework-before-m3.md`; its placement, reason and trace say what holds it now. A sentence the item adds is listed under "New text" with its source.
3. **List each structural change** of an action in its section, with its source. A stop, a record or a route may go only on an owner decision, which the line names.
4. **Move a mark's text only when its command holds it.** The item named in a mark moves the text into the command, removes it from the card, and changes the row to `code`.
5. **Run the check.** `check-framework` runs it, so a changed sentence without its row fails there.

The reference copy is not replaced when a later item changes text: the rows always describe the walk from the text now to the text before M3.

## After the conversion: changes the original kit made later

The original kit kept changing after the conversion read it. Change `carry-v1-changes` (roadmap item K1) carried the changes of `03d40b79..26f6c0f43` and moved every ledger to `main@26f6c0f43`. Two files let you walk from the original kit's later text to the text now.

- **The drift register**, `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/drift/register.md`, section "Drift register: 03d40b79 → 26f6c0f43". It has one row for each commit of the range: its subject, its files, one disposition (`carried`, `carried, adapted by owner decision`, `already covered`, `carried by reuse` or `not carried`), the reason, and the ledger rows it created or superseded.
- **The ledger rows.** A new or changed statement has a new row whose Note starts `T=26f6c0f43` and names a hunk (`K1-<ledger>-<n>`). The row it replaced says `superseded by R<n> (T=26f6c0f43)`.

To walk from a commit of the original kit: find the commit in the register, take its ledger rows, and read each with `node .openspec-kit/bin/trace.mjs rows <ledger> <row>…`. A row whose destination is a rule, a card step or a command names where the text now lives; a section of `trace/table/` lists each sentence K1 added under "New text", citing the same row. To walk from a superseded row: read its Note for the new row (`superseded by R<n>`), then take that row's destination in the same way.
