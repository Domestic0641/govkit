# The slimming table, the reduced text and their tools

This folder holds what change `slim-rules-and-static-text` (roadmap item M1) decided for each rule, and the tools that check and apply it. [`design.md`](../design.md) explains the decisions. **K** is `openspec-kit2/`.

## What is here

| Path | What it is |
|---|---|
| `table/` | The table: one section for each rule or preamble topic, one row for each sentence or run of sentences. |
| `reduced/` | The reduced text: one section for each rule or topic, holding its new Statement exactly as it goes into `framework.md`. |
| `moves.md` | The text that moves from a rule into a command's Definition. |
| `command-candidates.md` | Commands or checks that could carry text this change had to keep. They are for a later decision. This change builds none of them. |
| `tools/split.mjs` | Numbers the sentences of each Statement, so that a table row can name them. |
| `tools/check.mjs` | Checks that every sentence is in exactly one row, and that every reduced Statement is well formed. |
| `tools/apply.mjs` | Writes the reference copy of the originals, then puts the reduced text and the moved text into `framework.md`. |
| `tools/check-reference.mjs` | Compares the reference copy with K at the base commit. |
| `tools/check-leads.mjs` | Finds text that cites a rule's paragraph by its name, and reports a name that no longer exists. |
| `tools/check-carriers.mjs` | For each row that cuts a description of a command, checks the carrier that the row names. |
| `tools/check-codelivery.mjs` | For each boundary row that rests on another rule, checks that the other rule reaches every card this rule reaches. |
| `overlap.md` | Where a rule and a step may say the same thing, and the rules that only one action cites. A starting list for roadmap item M2. This change acts on none of it. |
| `tools/overlap.mjs` | Prints `overlap.md` below its introduction. |
| `tools/sections.mjs` | Reads the `## id` sections. The other tools share it. |

## How to read the table

To see a rule's numbered sentences, run this from the repository root, at the base commit (`95b6d77c5`) or on a copy of K from it:

```
node openspec/changes/slim-rules-and-static-text/slimming/tools/split.mjs openspec-kit2 <rule id>…
```

A sentence's number is `<paragraph>.<sentence>`. A list item or a table row counts as one sentence. A bold lead that stands alone joins the sentence after it.

Each row has four cells:

- **Sentences:** one number, a range (`1.1–1.4`), or several separated by commas. A range may run across paragraphs.
- **Kind:** what the sentences are.
  - `boundary`: a limit, a duty or a judgment that only text can hold.
  - `method`: how to think or work, which a capable model does unprompted, or which another rule or the citing step already says.
  - `description`: what a command, a template or the design does.
- **Decision:**
  - `keep`: the text stays as it is, or nearly.
  - `shorten`: its substance stays, in fewer words. The reduced text shows the result.
  - `cut`: it is removed.
  - `move`: it goes to a command's Definition (`moves.md`).
- **Reason:** why. For a description that is cut, the reason names what carries it: a command's Definition and the paragraph, a file, or the rule that already says it.

A `boundary` row may be `cut` only when its reason names the other rule or topic that states the same boundary.

## How a command carries text

A built command prints its Definition, after the first paragraph, each time it is used (`bin/lib/contract.mjs`; `check-records` section 12 and `check-interface` check it). A card shows the whole Definition of a command that is not built yet (schema §8, "A command not built yet"). So text in a Definition reaches the agent at the moment of use, built or not.

## The order of the tools

1. On the base commit: `node tools/check.mjs <K>` and `node tools/check-codelivery.mjs <K>` each report `0 problems`.
2. `node tools/apply.mjs <K> --write` writes `K/reference/rules-before-m1.md` and edits `K/framework.md`. It changes only the fields it names and refuses anything else.
3. `node tools/check-reference.mjs <K> <K at the base>`, `node tools/check-leads.mjs <K> <K at the base>` and `node tools/check-carriers.mjs <K>`.

`check.mjs`, `check-codelivery.mjs` and `split.mjs` read the original Statements, so they are run on K at the base commit, never on K after `apply.mjs`. To get K at the base, run `git archive 95b6d77c5 openspec-kit2 | tar -x -C <empty folder>`.
