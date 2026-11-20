# The trial of outcome cards

This folder holds the trial of roadmap item M2 (`roadmaps/action-framework/roadmap.md`): the four built planning actions, rewritten by one placement model and run once. **Nothing here is adopted.** `openspec-kit2/framework.md` and the kit's templates keep the text they had; the trial runs from a copy built outside the repository.

Short names: **K** is `openspec-kit2/`; **the base** is `main@402a420b8`.

## What is here

| Path | What it is |
|---|---|
| [`placement-model.md`](placement-model.md) | The test for where a piece of content lives, and the reasons a removal may give |
| [`table/actions.md`](table/actions.md) | One row for every sentence of the four actions' Purpose and steps |
| [`table/rules.md`](table/rules.md) | One row for every sentence of the 29 rules that those steps cite at the base |
| [`originals/actions.md`](originals/actions.md) | The four actions as they stand at the base, whole |
| [`text/actions.md`](text/actions.md) | The four actions as the trial writes them, in the form of `framework.md` |
| [`text/rules.md`](text/rules.md) | The Statement of each of the 12 rules that the trial changes |
| [`text/templates/`](text/templates/) | The five record templates that the trial changes |
| `patch/` | The trial's command changes, as patch files (`../design.md`, D5). `00-nested-lists.patch` is written with the plan; the rest at execution |
| [`tools/`](tools/) | The tools below |

## The tools

Run each from the repository root. None writes inside the repository except where it says so.

| Tool | Use |
|---|---|
| `node <trial>/tools/split.mjs K <action or rule id>` | Prints the sentences of an action or a rule at the base, with the numbers the table uses |
| `node <trial>/tools/check.mjs K` | Checks the table. It reports `0 problems` when every sentence has one row and every row holds (the list is at the top of the file). `--summary` prints one line for each row. `--owner` prints every removed sentence with its text, reason and trace, the `later` rows, and the rules printed on demand |
| `node <trial>/tools/trace.mjs rows <ledger> <row>…` | Prints ledger rows of the conversion: the original kit's file and paragraph, its statement and its destination |
| `node <trial>/tools/build.mjs . <dest>` | Builds the trial kit at `<dest>/openspec-kit2`, in a clone outside the repository. `--originals` prints the four actions at the base |
| `node <trial>/tools/sizes.mjs <kit>` | Prints the size of the four cards as one session receives them in order |

`<trial>` is this folder.

## How to read a row

| Column | Meaning |
|---|---|
| **Sentences** | The sentences the row covers. For an action: the step's name (or `purpose`) and sentence numbers. For a rule: `<paragraph>.<sentence>`. A row may cover a run of sentences that share one placement |
| **Placement** | Where the content lives in the trial (below) |
| **What holds it now, and why** | For a removal: what the instruction was for and what holds that purpose now. For a move: the place it moved to. Empty only for a sentence kept unchanged |
| **Trace** | Where the sentence came from (below). Required for every removal, every shortened sentence and every move into code or a template |

### Placements

| Placement | Meaning |
|---|---|
| `card · kept` | In the trial step, word for word. `card (<action>) · kept` names the card when a rule's sentence moves onto one |
| `card · shortened` | In the trial step, in fewer words or joined with another sentence |
| `rule · kept` | In the trial text of the same rule, word for word, and pasted on the cards that cite it. `rule (<id>) · kept` names another rule that now holds the sentence |
| `rule (<id>) · shortened` | In that rule, reworded |
| `rule · on demand` | In the rule, unchanged, and pasted on no trial card. A trial step names the condition and the command that prints it |
| `template` | A heading or a question in a record template |
| `code` | A built command does it or refuses it. The row names the command |
| `later` | A paragraph of a rule that none of the four built actions needs. It stays in the rule, for the action the row names. The trial text of the rule leaves it out so that the trial card does not carry it. It is not a removal, and it is not one of the roadmap's five places |
| `removed · repeats` | Removed; other text that the same session reads says it |
| `removed · held` | Removed; a command, a record, a template or an exit holds the purpose |
| `removed · unprompted` | Removed only because a capable model does it unprompted. The trial has none |

A row marked `M3:` names work that a command could hold once it is built. The text stays until then.

### The trace

The walk from a row back to the original kit has four links.

1. **The row names its element:** the step or the rule, by the name the conversion's mapping files use.
2. **The element's mapping** is in `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/planning.mapping.md` (steps) and in the rule's own "Kit source" field in `framework.md` (rules). It lists the distillation groups (`G…`) and ledger rows (`R…`) of the element.
3. **The ledger row** is in `roadmaps/action-framework-conversion/workspace/conversion/<ledger>/ledger.md`. A Trace cell such as `planning R1213` names the ledger and the rows. `trace.mjs` prints them.
4. **The ledger row names the original kit's file and paragraph**, and quotes its statement.

Where a sentence has no original in the old kit, the Trace cites the decision that added it: the owner's direction with its date, or the change and design decision. Sentences that are kept unchanged carry no Trace cell: the element-level link (1 and 2) covers them.

The trace shows where an instruction came from and why it was removed. It does not prove that the removal is safe. The run, and the later items' runs, test that.

## Restoring a sentence

Copy it from `originals/actions.md`, or for a rule from `framework.md`, into the trial text, and change its row. `check.mjs` must report `0 problems` again.
