# Proposal

## Why

Agents spend much of a change writing records by hand, and much of that text is mechanical. In the six changes measured on 2026-12-01, records were about 84% of the commits, and agents wrote about 760 KB of ledger text. Of that, 59% of review lines were "pass" lines copied from the isolated reviewer's own result; 110 to 128 of 158 evidence entries repeated the same `source`, `purpose`, `authority` and `summary`; and 237 header-and-body calls typed flags that the session label, the file path and the records already hold. Templates show command-written fields as placeholders, and two framework texts and two code lists each state the header's keys. After a records-only correction, the planner had to copy an acceptance entry by hand (follow-up `2026-12-02-acceptance-not-carried-after-correction`), and change designs linked follow-up files that do not resolve (follow-up `2026-12-02-cite-follow-ups-by-id`). Research for idea `action-framework` (research.md entries 16, 19, 22, 24 and 25) found these sites. This is sequence item 8, records written by commands.

## What Changes

- Evidence entries: with `--task`, `record-header` fills `source`, `purpose`, `authority: none needed` and `summary` (from the claim's first line) unless given, and drafts `Path or commit` from the paths `tasks done` collects. The agent writes the claim, the command or observation, the result, the limitation and the verification.
- Review lines: `reviewer-dispatch` writes the isolated reviewer's validated result into the drafted review entry, one line per step, and drafts each pass line; the presiding agent edits only open and corrected lines. The review header's `result` is derived from the lines.
- Header flags that the label, the file path, the route or the records hold are derived by the command, not typed.
- Templates mark the fields a command writes, and the commands draft them: header lines, a disposition's `of`, the completion sections, `mode` and `pending`, an acceptance's `of`, delivery commit and realized statuses, an origin's idea and roadmap-item facts, and a trace table's rows.
- `change.write` writes the first paragraph of the design's Execution direction from the latest disposition.
- A route lists the entries it needs before it refuses for a missing one.
- The record header has one owning text for each rule and one key list in code; the completion header is built by the same writer.
- When the only changes after an acceptance are a correction that a passed delivery review covered and that touched no accepted claim, the command writes the carried-forward acceptance entry itself.
- Change artifacts cite follow-ups by id, in code format, never as file links.
- Three record formats are shortened, on the owner's yes: a review pass line is one line; a clean self-check is one line, with the full entry kept only for corrected or open lines; a section that the template marks optional may be left out and is read as "none". Entries in the earlier form stay valid.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The command contracts, rule text and templates in `.openspec-kit/` change; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/` (record-header and its library, reviewer-dispatch, the execute, dispose, completion and route libraries, the action command) and their check cases.
- `.openspec-kit/framework.md` and the cards rendered from it; `.openspec-kit/templates/`.
- No effect outside this repository before completion.
