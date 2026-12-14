# Plan

## Entry kind: meaning

```
> Items: one item by default; several only when the owner says so or they cannot be delivered apart.
> Risk, Openness, Reach: rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected.
Items: <item id>[, <item id>]
Risk: <low | middle | high> (first guess): <one line: why it is rated so>
Openness: <low | middle | high> (first guess): <one line: why it is rated so>
Reach: <low | middle | high> (first guess): <one line: why it is rated so>

## Executive summary
> When: beyond
> Short bullets, one plain sentence each: what will be built, what each item
> adds, what it does in practice, what is left out.
- <what the owner reviews and approves, one plain sentence>

## Parts affected
> One bullet per affected part: path in backticks (folder ends in `/`;
> `new: dir/file.ext` for a new part), what changes there, and what uses it.
> Last bullet: project evidence read (logs, measurements, checks, records),
> or why none bears on the work.
- `<path>`: <what changes there> · used by: <what uses it>
- Evidence read: <the project's own evidence that was read, or "none bears on this work", with the reason>

## Actions that need a yes
> One bullet per needed action on the always-ask list (rule `always` plus the
> project's agent rules): what it is, where it happens, and why it is needed;
> or `- none`, with the reason.
- <the action: what it is, where it happens, why the work needs it>

## What changes where
> When: beyond
> Optional. Table, outline, interface, or schema of what changes where.

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |

## Kit text proof
> When: kit-text
> One row per sentence of kit text added or removed (a changed sentence is a remove row and an add row).
> Sentence: exact text (`\|` for pipe; a long removal may be `first words … last words`).
> Place: where `capabilities/kit-text.md` puts it. Why: why no command or record holds it, or why it goes.

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| <file> | <add or remove> | <the sentence> | <where it goes> | <why> |

## Simpler alternatives considered
> When: beyond
> One to three bullets: each simpler way weighed and why not chosen; or one
> bullet saying this is the simplest way, and why.
- <a simpler way, and why it was not chosen; or "this is the simplest way", and why>

## Decisions
> When: beyond
> Each decision shaping how it is built. For an owner decision, put first:
> `- **Ask:** <the question, in the owner's words>`.

### <decision>
- **Choice:** <what was chosen>
- **Why:** <why>
- **Rejected:** <the alternative, and why not>

## Risks and assumptions
> When: beyond
> One bullet per assumption and risk (as below), or "none" with the reason.
- Assumes: <what is taken as true> (checked: <how> | not checked)
- Risk: <what could go wrong> → <what limits the damage>

## How each scenario is shown
> When: beyond
> Fill the last two cells of each row: "What the owner will see" in the owner's
> terms (no test, file or command), and "Confirmed by": `owner` (the owner
> would notice it in practice) or `proof` (a test or check shows it).

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| <item id> | <requirement name> | <scenario name> | <what the owner will see> | <owner or proof> |

## Not included
> When: beyond
- <what this change will not do>

## Research relied on
> When: beyond
> Research entries the Meaning rests on (`#n` and what it settled), or "none
> needed" with the reason.
- <`#n` and the one thing it settled; or "none needed", with the reason>
```

## Entry kind: tasks

```
## Tasks
> Add no decision about the meaning and omit none. Each step names one file
> and says what becomes true there (or `(no file)`).

### Tests
> When: beyond
> "none" with the reason, or one bullet per added or changed test as below.
> A materially expensive group also states its distinct value, when it runs,
> and its narrowing or retirement condition (`govkit standard testing`).

- <"none", with the reason: what proves the change instead>
- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>

### Documentation
> When: beyond
> "none" with the reason, or one bullet per added or changed document
> (`govkit standard documentation`).

- <"none", with the reason>
- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>

### <n>. <task>
> Realizes: exact requirement names, separated by semicolons.
> Mechanical: `eligible` only for a small task with one short proof command and no judgment or final wording.
> Actions: approved actions from "Actions that need a yes" or a later owner yes with its ledger line, separated by semicolons, or `none`.
> Proof: one named test or short check (under two minutes, never a suite or long job) and its expected result.
> Where: `a worker` by default; `here` only for a small, bounded, low-risk edit cheaper in planning, with the reason.
> Profile: optional `<profile>: <reason>` (default `executor`; `normal-planner` for judgment, or another profile with why).
Realizes: <the names of the requirements it realizes, separated by semicolons>
Write: <edit files in backticks: `dir/a.ext`, `new: dir/b.ext`, or none>
Read: <read-only files in backticks, or none>
Mechanical: <eligible, or ineligible: reason>
Actions: <the approved actions the task takes, separated by semicolons, or none>
- <n>.1 <file>: <what becomes true there>
- <n>.2 (no file): <what becomes true>
Proof: <one named test or one short check, and its expected result>
Where: <a worker, or here: why it is small enough to do in the planning session>
Profile: <optional: a profile, and why this task is on it>
```
