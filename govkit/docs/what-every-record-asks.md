# What every record asks for

Generated from the templates in `govkit/records/` on 2026-12-14 (regenerate with the templates). For reading, not for editing: change the template, not this file.

How to read it: each **bold line** is a section or field of the record. The text under it is the instruction the agent is given when the record is created, and again whenever that part is missing or wrong. "(written by the command)" means the agent does not fill it.

A line "Due only when …" under a section gives the condition its template carries (`> When: …`): the section is drafted, asked for and required only for work whose ratings meet it (rule `ratings`).

## Item (what the owner wants)

Template: [`govkit/records/items.md`](../records/items.md)

### Entry: item

See [`govkit/records/items.md`](../records/items.md) for the authoritative item fields and prompts.

## Capability: purpose and requirements

Template: `govkit/records/capability.md`

### Entry: purpose

**<capability name>**

**Purpose**

Fill each bullet below.

- `- **What it is:** <one or two sentences>`
- `- **Why it exists:** <the owner's objective it serves>`
- `- **Who uses it, and for what:** <the intended use>`
- `- **Scope:** <what it covers> / <what it leaves out>`
- `- **Success:** <how the owner will know the capability is succeeding>`

**Record**

- `- <header, as `header.md`>`

### Entry: requirements

**<capability name>**

**Requirements**

(written by the command)

**Requirement: <name> (R<n>)**

- `<One plain sentence: what is true. Not how it is built.>`

**Scenario: <short name>**

- `- WHEN <a situation>`
- `- THEN <what happens>`

**Scenario: <another short name, an edge case among them>**

- `- WHEN <another situation>`
- `- THEN <what happens>`

- `(plan `<name>`)`

## Research

Template: `govkit/records/research.md`

### Entry: question

- `<header, as `header.md`; `summary` is the question in one line>`
- `concerns: <capability, item, or plan name>`
- `status: open (written by the command)`

**Question**

The question and what decision changes on its answer. First question: which repository surfaces relate to this work? One question per entry (separate multiple entries with `---` and blank lines).

**Where to look**

Repository surfaces, project evidence, and any outside sources needed for this question (rule `research`). Prefer current primary sources.

**Budget and stop**

Effort cap and stop condition (decision settled, budget spent, or more looking will not change the decision).

**Handed to**

Answered here or handed to a worker, and why.

### Entry: report

- `<header, as `header.md`; `summary` is the answer in one line>`
- `concerns: <capability, item, or plan name>`
- `answers: <question entry numbers> (written by the command for a handed report)`
- `outcome: <answered | stopped at the budget | blocked>`

**Answer**

Answer to each question, separating observation from inference, with confidence and limits.

**Repository surfaces**

Related surfaces found (code, tests, config, docs, records, capabilities, open plans): path from repo root in backticks, what it shows, how it relates, and `exists`, `exists but not used`, or `missing`. Or "none found" with where was searched.

**External sources**

Each source with locator, date or version, what it showed, and options found (for real choices); or "none needed".

**What this changes**

What this rules in or out for the purpose, wanted items, or meaning.

**Not checked**

What was left unread or untested, and why.

**Supersedes**

Earlier report overturned and what changed, or "none".

### Entry: note

- `<header, as `header.md`; `summary` is the answer in one line>`
- `concerns: <capability, item, or plan name>`

**Question**

The question and the decision it serves (one or two lines).

**What was read**

Code, tests, and records read (paths from repo root in backticks).

**Answer**

What the repository shows, and confidence (one or two lines).

## Governance ledger (approvals before a plan exists)

Template: [`govkit/records/governance-ledger.md`](../records/governance-ledger.md)

### Entry: approval

See [`govkit/records/governance-ledger.md`](../records/governance-ledger.md) for the authoritative essay-free Phase 1 approval fields and prompts (metadata, owner words, section hashes, and command-written `Shown to the owner`).

### Entry: withdrawn

- `<header, as `header.md`>`
- `concerns: <the items the plan was for>`

**What was withdrawn**

(written by the command)

## Change (`plan` logical record)

Template: [`govkit/records/change.md`](../records/change.md)

### Entry: intent

See [`govkit/records/change.md`](../records/change.md) for the progressive `# Intent` fields (`Items`, `Purpose`, `Ratings & models`, `What changes`, `Definition of Done`, `Not included`, `Depends on`, `Capability deltas`, `Actions that need a yes`, `Follow-ups taken up`).

### Entry: meaning

Items: one item by default; several only when the owner says so or they cannot be delivered apart. Risk, Openness, Reach: rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected.

- `Items: <item id>[, <item id>]`
- `Risk: <low | middle | high> (first guess): <one line: why it is rated so>`
- `Openness: <low | middle | high> (first guess): <one line: why it is rated so>`
- `Reach: <low | middle | high> (first guess): <one line: why it is rated so>`

**Executive summary**

Due only when the work is beyond the simple path.

Short bullets, one plain sentence each: what will be built, what each item adds, what it does in practice, what is left out.

- `- <what the owner reviews and approves, one plain sentence>`

**Parts affected**

One bullet per affected part: path in backticks (folder ends in `/`; `new: dir/file.ext` for a new part), what changes there, and what uses it. Last bullet: project evidence read (logs, measurements, checks, records), or why none bears on the work.

- `- `<path>`: <what changes there> · used by: <what uses it>`
- `- Evidence read: <the project's own evidence that was read, or "none bears on this work", with the reason>`

**Actions that need a yes**

One bullet per needed action on the always-ask list (rule `always` plus the project's agent rules): what it is, where it happens, and why it is needed; or `- none`, with the reason.

- `- <the action: what it is, where it happens, why the work needs it>`

**What changes where**

Due only when the work is beyond the simple path.

Optional. Table, outline, interface, or schema of what changes where.

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |

**Kit text proof**

Due only when the change touches kit text.

One row per sentence of kit text added or removed (a changed sentence is a remove row and an add row). Sentence: exact text (`\|` for pipe; a long removal may be `first words … last words`). Place: where `capabilities/kit-text.md` puts it. Why: why no command or record holds it, or why it goes.

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| <file> | <add or remove> | <the sentence> | <where it goes> | <why> |

**Simpler alternatives considered**

Due only when the work is beyond the simple path.

One to three bullets: each simpler way weighed and why not chosen; or one bullet saying this is the simplest way, and why.

- `- <a simpler way, and why it was not chosen; or "this is the simplest way", and why>`

**Decisions**

Due only when the work is beyond the simple path.

Each decision shaping how it is built. For an owner decision, put first: `- **Ask:** <the question, in the owner's words>`.

**<decision>**

- `- **Choice:** <what was chosen>`
- `- **Why:** <why>`
- `- **Rejected:** <the alternative, and why not>`

**Risks and assumptions**

Due only when the work is beyond the simple path.

One bullet per assumption and risk (as below), or "none" with the reason.

- `- Assumes: <what is taken as true> (checked: <how> | not checked)`
- `- Risk: <what could go wrong> → <what limits the damage>`

**How each scenario is shown**

Due only when the work is beyond the simple path.

See [`govkit/records/change.md`](../records/change.md) for the current delta-row prompt, `## Execution exceptions`, and table columns.

**Not included**

Due only when the work is beyond the simple path.

- `- <what this change will not do>`

**Research relied on**

Due only when the work is beyond the simple path.

Research entries the Meaning rests on (`#n` and what it settled), or "none needed" with the reason.

- `- <`#n` and the one thing it settled; or "none needed", with the reason>`

### Entry: tasks

**Tasks**

Add no decision about the meaning and omit none. Each step names one file and says what becomes true there (or `(no file)`).

**Tests**

Due only when the work is beyond the simple path.

"none" with the reason, or one bullet per added or changed test as below. A materially expensive group also states its distinct value, when it runs, and its narrowing or retirement condition (`govkit standard testing`).

- `- <"none", with the reason: what proves the change instead>`
- `- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>`

**Documentation**

Due only when the work is beyond the simple path.

"none" with the reason, or one bullet per added or changed document (`govkit standard documentation`).

- `- <"none", with the reason>`
- `- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>`

**<n>. <task>**

Realizes: exact requirement names, separated by semicolons. Mechanical: `eligible` only for a small task with one short proof command and no judgment or final wording. Actions: approved actions from "Actions that need a yes" or a later owner yes with its ledger line, separated by semicolons, or `none`. Proof: one named test or short check (under two minutes, never a suite or long job) and its expected result. Where: `a worker` by default; `here` only for a small, bounded, low-risk edit cheaper in planning, with the reason. Profile: optional `<slot>: <reason>` (default `executor`; `cheap-executor` or `low.planner`..`high.reviewer` with why).

- `Realizes: <the names of the requirements it realizes, separated by semicolons>`
- `Write: <edit files in backticks: `dir/a.ext`, `new: dir/b.ext`, or none>`
- `Read: <read-only files in backticks, or none>`
- `Verify: <command | structural | observation>`
- `Actions: <the approved actions the task takes, separated by semicolons, or none>`
- `- <n>.1 <file>: <what becomes true there>`
- `- <n>.2 (no file): <what becomes true>`
- `Proof: <one named test or one short check, and its expected result>`
- `Where: <a worker, or here: why it is small enough to do in the planning session>`
- `Profile: <optional: a profile, and why this task is on it>`

### Entry: delivery

See [`govkit/records/change.md`](../records/change.md) for the `# Delivery` sections (`Diff summary`, `What the agent proved`, `Human acceptance`, command-written `Follow-ups raised`, `What acceptance does`).

## Plan ledger (approval, reviews, evidence, completion)

Template: [`govkit/records/plan-ledger.md`](../records/plan-ledger.md)

### Entry: approval

- `<header, as `header.md`>`
- `summary: <the first bullet of the Executive summary> (written by the command)`
- `approved: <meaning | revised meaning | what is wanted> (written by the command)`
- `re-check: <revised meaning only: "in context: <findings answered>" (default), or "fresh reviewer: <why: over half replaced or beyond the findings>">`
- `checked: <time of the check> (written by the command)`
- `recorded: <time the route recorded the entry> (written by the command)`

**Approved**

(written by the command)

**Shown to the owner**

(written by the command)

**What changed**

"first approval" (written by the command), or the parts of the Meaning that changed.

### Entry: plan-review

See [`govkit/records/plan-ledger.md`](../records/plan-ledger.md) for the authoritative plan-review fields and prompts (`Checked`, `Judgment` with optional `### Improvements`, `Findings`, and the short correction form).

### Entry: evidence

- `<header, as `header.md`; separate multiple entries with `---` and blank lines>`
- `task: <task number>`
- `outcome: <done | partly done | blocked>`
- `worker: <hand that did the task and its model; replace "this session" when a worker did it>`

**Done**

What changed, and where. For a document, name its file, reader and point (`govkit standard documentation`).

**Proof observed**

Check run and actual result, ending in `passed`; `not applicable` (why); `not verified` (why — never `passed` if skipped or unable to run); or `waived` (owner's words).

**Differs from the task**

How and why, or "no" (include any test/proof adjustment, worker split, or proofs to re-run on a corrected delivery).

**Actions that needed a yes**

Each approved action taken from the task's `Actions:` line as `- <action> · where: <target>`, or "none". Never take an unlisted action: return it as an open finding.

**What could be improved**

Follow-ups worth offering, or "none".

**Findings**

Open findings, notes, or "none".

### Entry: delivery-review

See [`govkit/records/plan-ledger.md`](../records/plan-ledger.md) for the authoritative delivery-review fields and prompts (`Proofs run`, `Mechanical check`, `Checked`, `Judgment` with optional `### Improvements`, and `Findings`).

### Entry: owner-answer

- `<header, as `header.md`>`

**Rounds answered**

(written by the command)

### Entry: completion

- `<header, as `header.md`>`
- `summary: <outcome and first Executive summary bullet> (written by the command)`
- `outcome: <accepted | not accepted> (written by the command)`
- `checked: <time of the check> (written by the command)`
- `recorded: <time the route recorded the entry> (written by the command)`

**Approved**

(written by the command)

**Shown to the owner**

(written by the command)

**Scenarios**

On each `owner` row after `observed:`, write what the owner saw in their words, or `not observed: <owner's words accepting>`. Update a `proof` row (`accepted on the proof: <proof>`) if another check showed it.

**Waived**

Requirements the owner set aside, with their words (replace "none" if any; an unlooked-at acceptance is `not observed:` under Scenarios, not a waiver).

**Follow-ups raised**

(written by the command)

**Not accepted**

Replace "none" with the owner's reasons (one finding line each) when not accepted.

**Integrated**

(written by the command)

## Follow-up

Template: `govkit/records/follow-ups.md`

### Entry: follow-up

**<the follow-up in one line>**

**Why it matters**

How this bears on the target's purpose, requirements, item, or plan; write only what the target's reader needs.

**What was seen**

What happened, with links to the commit, file, or entry (point, don't copy).

**Owner's words**

(written by the command)

**Possible approach**

Likely cause or possible fix as advice, or "none".

**Not checked**

What was not looked at, or "nothing".

**Record**

- `- <header, as `header.md`; `summary` is the follow-up in one line>`
- `- for: <target capability, or "new">`
- `- seen-in: <plan, or "direct work">`
- `- project: <source project when filed from another project, else "none">`
- `- raised-by: <owner | agent>`
- `- status: <offered | open | dropped | taken | merged | done>`
- `- note: <dropped: owner's words; done: how resolved; taken: item id>`

## Header (fields every entry carries)

Template: `govkit/records/header.md`

- `entry: <number, chronological in this ledger>`
- `kind: <approval | withdrawn | question | report | note | item | purpose | follow-up | plan-review | evidence | delivery-review | owner-answer | completion>`
- `record: <governance-ledger | research | items | capability | follow-ups | plan-ledger>`
- `plan: <name, for a plan-ledger entry>`
- `action: <the action that wrote it>`
- `route: <the route it left by>`
- `date: <yyyy-mm-dd>`
- `session: <session id>`
- `authority: <the owner's words given at the route, or none needed> (written by the command)`
- `base: <commit observed at entry>`
- `summary: <the result, in one line; this is what a list of entries shows>`

## Testing guide template

Template: `govkit/records/testing-guide.md`

**Level**

<`check.level` value; above Start: the owner's decision, change, and measurement.>

**Every level**

- **Sizes.** <Small, medium, and large in this project's terms, and how size is seen.>
- **Lanes.** <What the everyday and slow lanes run, how each starts, and who runs the slow lane.>
- **Budgets and timeouts.** <Per-test and per-lane budgets and timeouts, and whether timeouts bound a test or file.>
- **Time target.** <Everyday run time target on the lowest supported runtime.>
- **Failure reporting.** <Test command, failure summary in tail output, and full log path.>
- **Limits list.** <Checked-in exceptions over defaults, with measured limits, reasons, and owner-approved long tests.>
- **Quarantine.** <How the runner skips a flaky test.>

**Growing**

- **Time classes.** <Time classes per size and their bounds.>
- **Limits check.** <Check comparing the limits list against the merge base.>
- **Tests by changed path.** <Path-to-test mapping, fallback for unmapped paths, and sample proving it or "not yet proven".>
- **Lane time.** <Where runs print lane time and where the trend is kept.>
- **Slow-lane record.** <If large tests exist: where runs record commit, result, duration, machine, and known failures; cadence; who files follow-ups.>
- **Cost review.** <Threshold above which delivery review does a cost review.>
- **Changed lines.** <How delivery review sees untested changed lines, or "not yet measured".>

**Large**

- **Processor-time budgets.** <Per-suite budget in processor seconds, measured noise, and block/report mode.>
- **Reference machine.** <Machine lane timings are judged on.>
- **Size enforcement.** <How the runner enforces sizes mechanically.>
