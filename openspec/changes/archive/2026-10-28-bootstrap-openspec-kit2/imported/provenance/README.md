# Provenance: from the kit to the framework

Draft by the agent, 2026-10-21.

This folder traces where each part of the current Governance Kit goes in the
action framework (`framework.md`), so nothing is lost by accident and every
drop or move has a reason and a decision behind it.

## Files

- `build.py`: the mapping, and the generator for both files.
- `kit-references.json`: which skills link each rule of the first catalogue draft (input to the catalogue's reference table).
- `rules-ledger.md`: one row for every section of the kit's shared standards
  (`.openspec-kit/standards/`, 18 files) and of the AGENTS.md block template
  (`.openspec-kit/templates/agents-block.md`), read at kit commit `25154c6b`.
  It ends with tables translating earlier rule names (the current
  `framework.md` rules, the Change Initiate rule candidates and the extracted
  `rules/` files) to the new ids.

Skills (`.agents/skills/osgk-*`) are not ledgered here. They are traced action
by action as each workflow is converted, as in `conversion/change-initiate/`.

## Columns

| Column | Meaning |
|---|---|
| Row | `L<n>`, stable within one ledger version |
| Source | `file#Heading` in the kit at the stated commit. A bare file name is the text before its first section. `↳` marks a subsection |
| Disposition | One of the values below |
| Destination | Where the content now lives: a rule id, an action, a record or template, a helper, or project config |
| Reason | Why, when it is not obvious from the destination |
| Decided | Who settled it, and when |

## Disposition values

| Value | Meaning |
|---|---|
| kept as rule | The section is the main source of a rule in the Rules catalogue |
| merged into rule | The section's judgment joins a rule whose main source is another section |
| moved to action | It becomes part of an action card: a decision, a criterion, a parameter or the purpose |
| moved to template or record | It becomes a record's Location or Write rules, or an entry template |
| mechanized | A kit helper, a planned framework piece (transition command, automatic status) or a future helper (`H<n>`, see `docs/rule-mechanics.md`) does it |
| superseded | The framework's structure makes it unnecessary (for example, actions name the rules they use) |
| dropped | Deliberately not carried over |
| pending | Not decided yet; the reason column says what is open |
| left to project | Belongs in the project's own guidance or config (added to the agreed list: needs the owner's yes) |

## Decided

| Value | Meaning |
|---|---|
| owner 2026-10-21 | Follows the catalogue draft, the rule-question answers and the mechanics placements (`docs/rule-mechanics.md`) the owner agreed on 2026-10-21, or the owner's routing direction that day |
| owner 2026-10-20 | The owner's own wording in `framework.md` |
| conversion-brief D7 | External Advisory is dropped (`docs/conversion-brief.md`) |
| proposed | The agent's placement, not yet seen by the owner |
| — | A pointer or a bare heading; nothing to decide |

## Keeping it current

The ledger and `docs/rule-catalogue-draft.md` are generated together from one
mapping (`provenance/build.py`, run as `python3 provenance/build.py ../openspec-governance-kit`), which checks that every kit section has exactly one row and every
rule exactly one "kept as rule" row. When the owner changes a disposition,
change the mapping and regenerate both; when the kit moves on, re-read it at
the new commit and add rows for new sections.
