# Change

## Entry kind: intent

```
# Intent
Status: wanted

## Purpose
> Capability supported and practical owner intent.
- <capability and owner intent>

## Ratings & models
> Rule `ratings`; each stays `(first guess)` until the plan makes it firm.
Risk: <low | middle | high> (first guess): <why>
Openness: <low | middle | high> (first guess): <why>
Reach: <low | middle | high> (first guess): <why>
Models: <resolved slots for this path>

## Strategy check
Kind: <fix | simplify | addition | portfolio>
Depth: <light | focused | full>
Evidence: <what was checked>
Smallest: <the smallest version that meets the Purpose; then each thing proposed beyond it, and the owner's words that ask for it, or "nothing beyond it">
Upkeep: <"nothing lasting added", or: benefit: … · if we do nothing: … · replaces: … · later cost: … · verdict: …>
> Answer in full when the change adds lasting code, or a rule, check, setting, command or record, whatever its Kind.
> Benefit: for a feature, what people can then do. For a rule or check, the real incidents it would have stopped, each with its record, and what they cost. "Could happen" is not an incident.
> If we do nothing: what happens, and whether it is cheap to undo.
> Replaces: the code or rule that goes, or what was searched and why nothing can.
> Later cost: what the next ordinary change must also read, update, run or fill in, and how often.
> Verdict: build, build smaller or do not build. A mechanical check needs two separate real incidents of a serious, program-detectable problem (defaulting to surfacing to delivery review); a serious judgment problem gets guidance or review. When most changes pay the later cost and the harm is rare or easy to undo, do not build. "Unknown" is an answer; never invent a figure.
Waived: <the owner's words lowering the minimum depth> (optional)
Priority: <one of the owner's priorities> (optional)
Value: <high, middle or low>: <what it delivers or the barrier it removes, and for which objective> (optional)
Effort: <low, middle or high> (optional)

## Design
> When Openness is middle or high, or the owner asks; otherwise leave it out. About half a page.
> The owner's yes to the Intent makes it the agreed design.
- How it works: <in plain words>
- Options: <the recommended one first, and what speaks against each>
- What could go wrong: <the main risks>

## Removals
> When Kind is `simplify` and code is restructured; otherwise leave it out. What can go, found before the shape is agreed. The owner decides on each piece.
> One line for each search and each piece. Or, in place of the last two: `- none: <why nothing can go>`. What goes is in the first task.
- Searched: `<command>` · <folders it covered> · <how many it named, how many nothing uses, and why the rest are in use>
- By name: <how use through settings, names in text or a scheduler was looked for, and what was found>
- Unused: `<path>` · <what can go> · <evidence that nothing uses it> · <remove | keep: why>
- Used: `<path>` · <feature, option or setting> · <who uses it, and why it may not be worth keeping> · <remove | keep: why>

## Target shape
> When Kind is `simplify`; otherwise leave it out. One line for each module the work ends with, one you leave as it is included.
> `pure` decides and never touches files, processes, the network or the clock. Or `- none: <why no code is restructured>`.
- `<path>` · <pure | I/O | both: why it stays so> · <what it decides or does>

## Tests
> When Kind is `simplify`; otherwise leave it out. One line for each test set or file that covers the code, and one `Time` line for each set, named as in `govkit.yaml` or `everyday`. Or `- none: <why no test covers the code>`.
> A set over its time budget is `first`, unless the owner agrees to leave it. A change that only reworks tests answers `with the code`.
- `<test set or file>` · <first: the change that does it | with the code | leave: why> · <what it covers>
- Time: `<test set>` · <seconds now> s → <seconds at most> s · <how it was measured, and how busy the computer was>

## What changes
> Plain-word bullets of what becomes true in the owner's terms.
- <what changes>

## Definition of Done
> Observable outcomes the owner can look at or run.
> A figure anywhere in the Intent says how it was measured, `(measured: <how>)`, or is marked `(estimate)`.
- <observable outcome>

## Not included
- <what this change will not do>

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- none

## Capability deltas
> One `### Capability: <name>` block per capability touched; acceptance applies them to `capabilities/<name>.md`.
> Inside a block: `No requirement changes: <why>`, or the groups below (omit unused ones). Write a changed requirement whole.

### Capability: <name>

#### Added requirements

##### Requirement: <name>
<One plain sentence: what will be true.>

###### Scenario: <short name>
- WHEN <a situation>
- THEN <what happens>

#### Changed requirements

##### Requirement: <name> (R<n>)
<The requirement as it will read, whole: its sentence and every scenario.>

###### Scenario: <short name>
- WHEN <a situation>
- THEN <what happens>

#### Removed requirements

##### Requirement: <name> (R<n>)
Because <the reason>.

## Actions that need a yes
> Always-ask actions ("Only the owner decides" in AGENTS.md + project rules): what, where, why; or `- none: <why>`.
- none: <why>

## Follow-ups taken up
> Each follow-up this change answers, by id, or "none".
- none
```

## Entry kind: meaning

```
# Plan

## Executive summary
> When: beyond
> Short plain-sentence bullets: what is built, what it does, what is left out.
> One bullet `- Code size: <code and tests added and removed, and what for>`; the delivery check and the acceptance ask show it beside the actual figures. A change to the kit itself writes its allowance there first: `govkit/bin/ +<n> lines` or `govkit/bin/ -<n> lines`, then the reason (a `govkit/bin/` growth limit already agreed in `# Intent` avoids a plan stop when the allowance stays within it).
- <what the owner reviews and approves>

## Decisions
> When: beyond
> For an owner decision, put `- **Ask:** <question>` first. Mark `- **Ask:**` for any unagreed change to result, scope, requirement, waiting, stops, upkeep, or live-data/run risk.

### <decision>
- **Choice:** <what was chosen>
- **Why:** <why>
- **Rejected:** <alternative and why not>

## Purity rules
> When: shape
> One line for each module the Intent calls pure (or one shared line below when one check file covers them all): the file of the project's own check that holds the rule, and the rule. It comes in task 1 without blocking on old breaks; write `already holds:` before a rule that is there.
> - all pure modules · `<file of the check>` · <rule>
- `<module>` · `<file of the check>` · <the rule that stops I/O imports>

## Expected lengths
> When: shape
> One line for each module of the Intent's `## Target shape`: its lines today (0 when new) and when the work is done, in whole numbers. Acceptance stops on a module that ends more than 10% and more than 50 lines over.
- `<module>` · <lines today> → <lines expected>

## Tests that go
> When a set or file in the Intent's `## Tests` is `with the code`; otherwise leave it out. One line for each test that goes, and one for each case that goes from inside a test that stays. Or `- none: <why no test goes>`.
> Delivery stops while a test named here is still there, and takes these lines as its answers on removed tests.
- `<file>` › <test name> · checks: <everything it checks, and by which path> · replaced by `<file>` › <test name> · broken once: <what is broken to see that test fail>
- `<file>` › <test name> · checks: <everything it checks, and by which path> · gone: <why nothing has to protect it>
- `<file>` › <test name> · case: <which case inside it> · checks: <…> · <replaced by … · broken once: … | gone: …>
- Group `<group>` · checks: <what> · not worth keeping (no-contract | no-regression): <why> · unnoticed: <what would go unnoticed>
- `<file>` › <test name> · checks: <everything it checks, and by which path> · not worth keeping: group `<group>`

## Simpler alternatives considered
> When: beyond
> One to three simpler ways, the smallest first, or why this is simplest. The owner is asked to choose between them and the plan.
- <simpler way, what it would miss, and why not chosen>

## Risks and assumptions
> When: beyond
> One bullet per assumption and risk, or "none, because <reason>".
> Each `(estimate)` of the Intent gets an `Assumes:` bullet with the measured figure, or why it cannot be measured before the work is built; a trial or deferred record answers it for a time, size or cost figure.
> Ordinary assumptions end with `(checked: <how>)` or `(not checked)`.
> Make-or-break claims add `; if wrong: <what fails>` and end with `(tried: <new design | today's code> · <command or way tried> · result: <what came out, the figure first when there is a target> [· target: <op figure>])` or `(not checked: <why> · task <n> · stop: <what stops>)`.
- Assumes: <taken as true> (checked: <how> | not checked)
- Assumes: <make-or-break claim>; if wrong: <what fails> (tried: new design · <how> · result: <what came out, the figure first when there is a target> · target: <op figure>)
- Risk: <what could go wrong> → <what limits damage>

## Execution exceptions
> Optional. Worker mix, model/effort exception, scope, reason, retry bounds; or `- none`.
- none

## Actions that need a yes
> Always-ask actions ("Only the owner decides" in AGENTS.md + project rules): what, where, why; or `- none: <why>`.
- none: <why>

## Not included
> When: beyond
- <what this change will not do>

## Parts affected
> One bullet per part: path in backticks (`new: dir/file.ext`), what changes, what uses it.
> Existing-Surface Check: for any new module, command, setting or dependency, give the outcome that needs it, the `rg` terms searched, the closest existing owner, and why it cannot be extended, simplified or removed instead.
- `<path>`: <what changes> · used by: <what uses it>
- Existing-Surface Check: <`rg` terms searched, closest existing owner, reuse-or-replace verdict, or "no new surface">
- Saved result: <only when one step saves a result that another step uses: why the work cannot run once instead, and what makes the saved result safe to use>
- Evidence read: <evidence read, or "none bears on this work", with reason>

## What changes where
> When: beyond
> Optional. Table, outline, interface, or schema of what changes where.

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |

## Design basis
> Distilled repo facts verified (with file/symbol citations), external sources checked (for middle/high openness), and which decision each settled.
- <verified fact or source → decision settled>

## Research relied on
> When: beyond
> Each entry relied on (`#n`) and what it settled. "none" is enough only when risk or openness is low.
- <`#n` and what it settled; or "none: why">
```

## Entry kind: tasks

```
## Tasks
> Add no decision about the meaning and omit none. Prefer 1–5 cohesive slices over micro-tasks; each step names one file (or `(no file)`).

### Tests
> When: beyond
> "none" with reason, or one bullet per planned behaviour (`govkit standard testing`): an id, a proof kind (`suite` and its set only when the three conditions hold; `one-off`, `inspect` or `owner` otherwise) and the task that proves it.
> A test that guards against a fault names its `smallest fault`; leave that part out for any other test.
> After a plan review, one line for each case it asked to test: `- <entry>.<n>: V<n>`, or `- <entry>.<n>: none: <why>`.
- V<n> [<suite everyday | suite feature | suite live | one-off | inspect | owner>] <behaviour> · <risk> · <proof and expected result> · smallest fault: <the smallest form of the fault the test must notice> · cheaper: <why nothing cheaper catches it> · task <n>

### Documentation
> When: beyond
> "none" with reason, or one bullet per document (`govkit standard documentation`).
- <file> · <reader> · <kind> · <point> · <task>

### <n>. <task>
> Realizes: exact requirement names (semicolon-separated).
> Verify: `command`, `structural`, or `observation`.
> Actions: approved actions quoted verbatim from `# Plan > ## Actions that need a yes`, or `none`.
> Proof: one named fast test or short check (<2m, never a slow suite) and expected result.
> Where: `here: <boundary>` (for `complex` or cohesive in-context slices) or `a worker` (Paseo-delegated `standard`/`mechanical` slices).
> Profile: optional; without it a delegated task runs on `strong-executor`, or on the change's planner tier when it writes only agent instructions.
Realizes: <requirement names, separated by semicolons>
Write: <edit files in backticks: `dir/a.ext`, `new: dir/b.ext`, or none>
Read: <read-only files in backticks, or none>
Verify: <command | structural | observation>
Actions: <approved actions, separated by semicolons, or none>
- <n>.1 <file>: <what becomes true there>
Proof: <one named test or short check, and expected result>
Where: <a worker, or here: why>
Profile: <optional: slot: reason>
```

## Entry kind: delivery

```
# Delivery

## Diff summary
> Concise summary of what changed across the branch.
- <what changed>

## What the agent proved
> Concise summary of tests and evidence, flagging real runs vs. mocked tests.
- <proof run and result>

## Loosened tests and rules
> "none", or one line for each file the delivery check names as loosened or as a changed rule: - `<file>`: <what makes it right>
> For each test that is gone: - `<file>` › <test>: replaced by `<file>` › <test>
> or - `<file>` › <test>: gone: <why what it protected is gone>. `gone:` on a file's own line answers for all its tests.

## Over-budget sets
> Optional. Only when a test set stays over its time budget on a quiet rerun and cannot be trimmed without losing coverage of its target.
- `<set>`: <why the overrun is unavoidable>

## Proof of fixes
> Only after a delivery review with findings: one entry for each corrected finding. The delivery check runs the test with the correction, then with the patch applied.
> - 10.9: `<command that runs the test>`
>   ```diff
>   <patch that takes out only this correction, or switches off the safeguard the test should guard>
>   ```
> - 10.7: test-code: `<test command>` · <what the test fix checks>
> - 10.4: no test: <why this fix needs none>

## Human acceptance
> Numbered walkthrough of owner-verified outcomes with how to check and expected result.
1. <what to check> — <expected result>
```
