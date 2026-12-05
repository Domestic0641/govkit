# Notes on the two samples

## Line counts (before -> after)
- Item: 61 lines (record on `records`, 12 header lines) -> 100 lines (every scenario now has WHEN/THEN on its own lines).
- Plan: 146 lines (many very long lines) -> about 231 lines (shorter lines, one step per file).

## Content that did not fit the new shape
- Plan: the "what changes where" table (12 rows) is the "Shown to the owner" content. It is too long for the 25-line summary, so it became an extra section `## What changes where` after the summary. The summary points to it.
- Plan: the original "Budget" and "Independent review" lines have no heading in the new shape. I put them in the summary and again under `## Record`.
- Plan: the sentence "How the scenarios are shown at completion" has no place in the shape. I kept it as a paragraph under `## How each scenario is shown`.
- Plan: the originals have no "Read:" lines and no per-file steps. I built `Read:` from the files each task names; the steps are the original `Do:` split by file. Task 1 step 1.8 (`govkit open`) names no file in the original.
- Plan: the original Tests section holds test names, line numbers and fixtures. They are kept in the Tests bullets, which is more than "the point to make".
- Plan: each Decision's **Why** is partly implied in the original (decision 3, 4). I restated it, adding no reason that was not there.
- Item: requirement R1 and "added" requirements had no scenario names. I wrote short names from each scenario's text. The plan's table reuses them for this item only. The other three items' scenarios are shown by number, because I did not read their items.
- Item: "Changed requirements" kept the number R1 in the heading, `(R1)`, since the original used `change R1`. The shape has no place for the number.
- Item: scenarios with two outcomes became two THEN lines.
- Plan: the plan ledger text said "Approved by the owner ..." in the Meaning intro. I moved it to `## Record`.

## What a parser needs (fixed headings)
- Item: `# <title>`, `## Why`, `## What changes`, `## Not included`, `## Depends on`, `## Capability: <name>` (repeatable), `### Added|Changed|Removed requirements`, `#### Requirement: <name>`, `##### Scenario: <name>`, lines starting `- WHEN` and `- THEN`, `## Follow-ups taken up`, `## Record` (one `- key: value` per line).
- Plan: `# Plan: <name>`, an `Items:` line, `## Executive summary`, `## Decisions` with `###` per decision and bold Choice/Why/Rejected, `## How each scenario is shown` (a 4-column table), `## Not included`, `## Research relied on`, `## Tasks`, `### Tests`, `### Documentation`, `### <n>. <task>`, lines `Realizes:`, `Read:`, `- <n>.<m> <file>: ...`, `Proof:`, `Where:`.
- Open question for the shape: `Where:` (worker or here) is kept because the kit uses it; it is not in the brief. Also `Items:` and `## What changes where` are not in the brief.
- The Record block needs `entry`, `kind`, `record`, `action`, `route`, `date`, `session`, `authority`, `base`, `summary`, `status`, `note`. Keys with empty values (`note:`) stay.
- Removed requirements: none in this item, so that heading is absent. A parser must allow any of the three to be missing.
- A requirement's "one plain sentence" has no SHALL/MUST in the original already.

## Not understood well enough
- The item's "Appprve" in `authority` is copied as written (looks like a typo for "Approve"). I did not correct it.
- The plan's research `#6` is a reference to a research entry I cannot see; I kept its summary only.
- "Ledger entry 10" in task 4 refers to a plan ledger I did not read.
