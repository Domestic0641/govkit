# Change ledger · change records-written-by-commands · `openspec/changes/records-written-by-commands/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: records-written-by-commands
action: change.propose
route: meaning written
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: idea action-framework sequence version 9, item 8; research entries 16, 19, 21, 22, 24, 25
purpose: propose sequence item 8 as its own change
authority: owner, 2026-12-02: "Approve all"
base: 123243533a82f29e0027f5974844b6df845bc954
summary: change records-written-by-commands for sequence item 8: records written by commands
idea: action-framework
item: 8. Records written by commands
planning-only: none

## Idea
`action-framework`, records read at `ideas` commit 123243533: intent version 3, research entries 16, 19, 21, 22, 24 and 25, sequence version 9.

## Roadmap item
Item 8, "Records written by commands", of sequence version 9 at `ideas` commit 123243533. Inherited: the intent's limits (no change to an action boundary, an owner stop or review isolation; a saving that lowers quality does not ship); done items 2 and 5; the three format changes approved by the owner (2026-12-01, "2. yes"); entry 16 item 21 checked at this item's start. Depends on item 7 (delivered, archived 2026-12-02). Predecessor evidence: research entries 24 and 25 on main at c37ca2252. Sequence review state: written at idea.propose-sequence with the owner's approval; no separate sequence review recorded.

---

# 2 · review · review.planning / pending

entry: 2
kind: review
record: change-ledger
change: records-written-by-commands
action: review.planning
route: findings
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: the chain at plan commit 5da41e519
purpose: Independent review of the plan before execution
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: isolated plan review: 13 open lines, 1 pass
subject: specs and tasks
coverage: new
rigor: Deep
result: open
execution-approved: yes
of: change › tasks v1

## Coverage and rigor
Coverage new: first review, no baseline. Rigor Deep: the change rewrites how many record kinds are written and read across the kit's commands and templates, with archived-record compatibility and owner-stop preservation at risk; it is reversible by revert and proven by check cases.
reviewed commit: 5da41e51938571180d617c7ebf471cf04125fa8e
baseline: 5da41e51938571180d617c7ebf471cf04125fa8e

## Isolation
Isolated by review.isolation (first plan review at Deep rigor).
dispatch reasons: the first plan review of the change, at rigor Deep
selection source: owner-named pair, the Review pair line of the design's Execution direction
selected and requested pair: claude-bridge/claude-opus-5-5 medium
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 medium
validation: every line names a step, and every step has a line

## Lines
### objective-sound · line 1
of: change › tasks v1, design at 591042dec
- **Step and product**: objective-sound, at 5da41e519
- **Reference**: as the line names
- **Result**: pass: the objective, boundaries and constraints of the `action-framework` idea are unique. I checked them against the summaries of coding-and-testing-standards, domain-packs, guard-bulk-rewrite-commands, release-and-upgrade, unit-guard-scope and model-and-context, and against `openspec/changes` (this change is the only active folder in this checkout). No aligned proposed idea is open (packet part 6). Done items 1–8 and success measures 1–2 are observable claims, each with an observer. The plan rests on intent v3, the latest intent entry, through sequence v9 item 8. Limitation: active change `kit-upgrade-and-release-bundle`, which the design names, is not in this checkout, so its overlap (framework.md sections only) was not checked.

### research-settled · line 2
of: change › tasks v1, design at 591042dec
- **Step and product**: research-settled, at 5da41e519
- **Reference**: as the line names
- **Result**: open: one decision-critical measure has no unit, source or derivation. Item 8's quality guard and the sequence's revision trigger ("review findings rising") depend on comparing "review rounds, findings and agent-written record size". The design says `osgk measure` will produce this comparison. Evidence: `.openspec-kit/bin/lib/measure.mjs` counts sessions, tokens, cost, owner messages and approval stops. It has no counter for review rounds, open lines, findings or record size. Sequence item 9 is the item that adds "review rounds and open lines" to `osgk measure`. Research entry 24's sizing method is not cited as the method to use. Once commands write text into records, "agent-written" also needs a definition. Confidence: high that `osgk measure` cannot produce these today; medium on how material this is. Smallest remedy: in the design's Execution direction or task 8.3, name how each comparison figure is computed (for example, research entry 24's method for agent-written bytes, minus command-drafted sections; open and corrected lines counted from the review entries; rounds counted from the dispositions), where it comes from and what counts. Affected: design Execution direction, task 8.3, done item 2. Everything else passed: intent questions 1–5 are answered (entries 5–9), questions 6–7 are deferred with reopen conditions the plan does not depend on, and item 8's open question was settled at the stop ("Approve all"). The plan and research hold no experiment, so the `evidence.experiments` rule did not apply.

### solution-follows · line 3
of: change › tasks v1, design at 591042dec
- **Step and product**: solution-follows, at 5da41e519
- **Reference**: as the line names
- **Result**: open: two decisions gate on the meaning of free prose, and the design compares no structured alternative.
   - Decision 2 / task 3.2: the command sorts each reviewer line into pass, corrected or open and sets the entry's `result`. The reviewer's format is only "numbered lines, each naming a step" (`validate()` in `bin/lib/dispatch.mjs` checks step names only). An open finding misread as pass would be written in short form, with no agent marker, under `result: pass`. That hides a finding from the presiding agent and puts done item 5 (every isolated review still holds) at risk.
   - Decision 9 / task 7.1: the command carries acceptance forward when the delivery review "names no accepted claim as invalidated (its Lines)". Neither the review template nor the review lines have a structured field for invalidated accepted claims (I grepped `templates/`), so this can only be decided by matching words.
   Confidence: high that no structured field exists; medium on the risk. Smallest remedy: require each result line to carry a fixed token (e.g. `<step> · pass|open`), checked by `validate`. A line without one is treated as open, in full, with the agent marker. For decision 9, gate on a structured fact (no open line, and the correction's disposition reach not touching acceptance), or have the presiding agent confirm in one header field. Affected: design decisions 2 and 9; tasks 3.2 and 7.1. The rest passed: the outcome serves done items 2 and 5. A templates-only baseline and a no-format-change baseline were compared and rejected. Follow-ups were taken in or left open with the owner's words. The proposal and design read as the recommendation, the decisions and the file list.

### done-items-reached · line 4
of: change › tasks v1, design at 591042dec
- **Step and product**: done-items-reached, at 5da41e519
- **Reference**: as the line names
- **Result**: open: the plan says "no live check, by the owner's choice of models and comparison", but the recorded owner words ("opus low for planning… I want to compare the result to the previous change", "Approve all") choose models and ask for a comparison. They do not waive a live check. The plan changes what agents are told to write on every card and in every record kind. Confidence: medium. Smallest remedy: state the planner's own justification for why the mechanical cases faithfully prove the agent-facing claim, or record a live-check plan or an explicit waiver in the owner's words. Affected: tasks.md preamble, task 8.3.

### done-items-reached · line 5
of: change › tasks v1, design at 591042dec
- **Step and product**: done-items-reached, at 5da41e519
- **Reference**: as the line names
- **Result**: open: the proof says `check-all.mjs framework` "validates every archived ledger, so the earlier forms still validate". Evidence: `bin/check-framework.mjs` has no ledger validation (no `parseRecord`, `validateRecord` or archive-ledger read). `check-records.mjs` section 1 validates template round-trips, not the archived ledgers in the repository. The design's risk mitigation ("a check validates every archived ledger") therefore rests on a check that appears not to exist. Confidence: medium-high (I searched these files only, not every checker). Smallest remedy: task 4.1 adds a `check-records` case that parses, validates and reads the review lines of every `openspec/changes/archive/*/ledger.md` with the new catalogue. Affected: task 4.1, design Risks.

### done-items-reached · line 6
of: change › tasks v1, design at 591042dec
- **Step and product**: done-items-reached, at 5da41e519
- **Reference**: as the line names
- **Result**: open: `grep -r "(written by" .openspec-kit/templates | wc -l` ≥ 8, or name the templates. Affected: task 5.1. The rest of this step passed: done items 2 and 5 are reached through task 8.3 and the comparison at completion, and nothing is marked passed in advance.

### plan-faithful · line 7
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: task 1.1 says "delete the local `SUPPLIED` list and import the key list", and its proof checks `grep -c "const SUPPLIED" … prints 0`. Evidence: `SUPPLIED` (record.mjs:24) is the set the label supplies (idea, change, action, session, base, date); `headerFromLabel` uses it to refuse supplied flags. The duplicate of `AFTER_TARGET` that research entry 19 names is `FIXED` (record.mjs:81). Replacing `SUPPLIED` with the header keys would make `headerFromLabel` refuse `--source`, `--purpose`, `--authority` and `--summary`, so every `record-header` call in a session would fail. Confidence: high. Smallest remedy: task 1.1 replaces `FIXED` with the imported key list and keeps `SUPPLIED`. The proof greps `const FIXED` and adds a case where an in-session call with `--source` is still accepted. Affected: task 1.1, and tasks 2.1 and 6.1 downstream.

### plan-faithful · line 8
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: task 4.1 makes "`sectionLines` of a left-out optional section return `['none']`". `sectionLines(b, name)` is a generic text reader with no catalogue (records.mjs:98). If it returns `['none']` for any missing section, `hasText(sectionLines(design, 'Self-check'))` becomes true for a design with no Self-check section. The self-check-empty guard would then stop refusing it, against the plan's own "Preserve" list. Confidence: medium (depends on how it is implemented). Smallest remedy: add a separate catalogue-aware reader for optional sections, leave `sectionLines` unchanged, and add a case that a design or entry with no `## Self-check` is still refused. Affected: tasks 4.1 and 4.2.

### plan-faithful · line 9
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: task 3.1 calls `AD.hostLog(ref, {last: true}, env)` "when the adapter gives it", but `hostLog` accepts only `{full}`. The fallback is "the text log as now", so the task changes nothing as written. Its proof case (reasoning quotes the marker pair before the final message) already passes, because `finalText` cuts at the first `[Thought] `. The real fix needs `session-adapter.mjs` (or the host's last-reply call), which is not in the design's file list. This leaves a consequential choice to the executor. Confidence: high. Smallest remedy: name the adapter call and add `session-adapter.mjs` to the files, or drop task 3.1 and say A2 is deferred. Affected: task 3.1, design decision 2 and its file list.

### plan-faithful · line 10
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: task 7.1 calls `carryAcceptance` only at `bin/action.mjs:164` and `:1014`. Evidence: `no-acceptance` is also refused by `bin/lib/complete-route.mjs:118-119` (the archived route), `bin/session.mjs:300` (the completion worker's start) and `complete-steps.mjs:340`. After a correction, the worker restart that the follow-up describes would still be refused at session start. Confidence: medium-high. Smallest remedy: name every site, or put the carry-forward inside `acceptedYes`/`acceptanceStands`, add `complete-route.mjs` and `session.mjs` to the file list, and add a worker-start case. Affected: task 7.1, design file list.

### plan-faithful · line 11
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: the owner's words are "opus low for planning, opus meidum for review". Task 8.1 and the committed `openspec/changes/records-written-by-commands/model-roles.yaml` set the `planner` role's default to Opus 5.5 medium. In `config/model-roles.yaml` that role serves the `planner` profile as well as `reviewer` and `stage-1-change-review`, so every later planning session for this change (corrections, dispositions, acceptance) resolves to medium. This adds a binding effect beyond the owner's words. The `plan-reviewer` override repeats the kit default and has no effect. The layer is already committed at the plan commit while its task is unticked. Confidence: high on how the roles resolve. Smallest remedy: remove the `planner` override and have the delivery review take the design's `Review pair:` line (reviewer-dispatch already passes `--pair-source plan`), with any escalation approval the owner's words support. Otherwise ask the owner. Then add a proof that `--profile planner` still prints opus low. Affected: task 8.1, `model-roles.yaml`, Execution direction.

### plan-faithful · line 12
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: the documentation decision lists only the cards of change.write, review.planning, review.delivery, change.execute and change.complete, but other cards are affected:
   - decision 10 edits the `change.propose` card (task 7.2);
   - decision 4 drafts the disposition's `of` (`review.dispose` card);
   - decision 7's one-line clean self-check changes the self-check review step of every producing action (idea.intent, idea.research, idea.propose-sequence, change.propose, change.write, change.execute);
   - task 8.2 also edits `docs/card-weight.md` and `trace/table/*.md`.
   Confidence: medium-high. Smallest remedy: extend the Documentation section and task 8.2 to these cards and files. Affected: design Documentation, task 8.2.

### plan-faithful · line 13
of: change › tasks v1, design at 591042dec
- **Step and product**: plan-faithful, at 5da41e519
- **Reference**: as the line names
- **Result**: open: name `records.mjs`. Other checks in this step passed: specification impact "none" matches no spec delta, the `Executor pair:` and `Review pair:` lines are present, and no large test is added (docs/testing.md allows none). Limitation: whether the added cases keep `check-execute` and `check-complete` within the 60 s per-file budget was not verifiable read-only; task 8.4 discloses this.

### envelope-and-sequence · line 14
of: change › tasks v1, design at 591042dec
- **Step and product**: envelope-and-sequence, at 5da41e519
- **Reference**: as the line names
- **Result**: open: the tasks need files the list does not name: `bin/lib/trace-table.mjs` (task 5.1 says it is "named here so the scope check admits it", but the design does not name it), `bin/lib/change-start.mjs` (4.1), `.openspec-kit/docs/card-weight.md` and `trace/table/*.md` (8.2), plus `session-adapter.mjs`, `complete-route.mjs` and `session.mjs`, which findings 9–10 need. Confidence: high. Smallest remedy: add them to the design's file list as files that must change to stay consistent. Affected: design, the scope check. The rest passed: the envelope is local only, with named session launches and a finite test budget. The change fits sequence v9 item 8's result, scope, dependency on item 7 (archived) and done items 2 and 5. Decisions 9 and 10 go beyond the item's scope but were taken in with the owner's "Approve all". Limitation: the `roadmap.relationship` rule could not be printed (read-only session, no shell), so I judged this from the sequence item text alone.

## Limitations
none

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: records-written-by-commands
action: review.dispose
route: correct plan
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: review 2 lines 2 to 14; the plan, design and code they cite
purpose: Dispose of the isolated plan review's findings
authority: the Owner direction section of this entry
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: 13 lines accepted as plan corrections; correct plan, bounded
of: review 2 lines 2-14
coverage: bounded
reach: plan
round: 1

## Lines

### Line 2
of: review 2 line 2
- **Source**: review.planning, isolated reviewer, step research-settled
- **Assessment**: the comparison figures have no stated method; `osgk measure` counts no rounds, findings or record size (verified: `bin/lib/measure.mjs` has none). The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Task 8.3 states each figure's method: cost, time and owner turns from `osgk measure`; review rounds as the count of counted dispositions (their `round` lines) and findings as the open and corrected lines of review entries, both read from each change's ledger; agent-written record size by research entry 24's method, excluding sections and lines a command drafted (marked, or written by `reviewer-dispatch`). The Execution direction's realisation names the same.
- **Class and reach**: fidelity; plan; change.write: task 8.3 and the Execution direction's realisation paragraph
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 3
of: review 2 line 3
- **Source**: review.planning, isolated reviewer, step solution-follows
- **Assessment**: decisions 2 and 9 gate on free prose (verified: `validate()` checks step names only; no structured field for invalidated accepted claims). The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Task 3.2: each result line must carry `<step> · pass|corrected|open` right after its number, which `validate` checks; a line without a recognised token is written in full as open with the agent marker. Task 7.1: carry forward only on structured facts: the delivery review that passed has `result: pass`, and a new header property of the review.delivery entry, `acceptance-invalidated: none | <accepted item numbers>`, reads `none`; the template gains the property.
- **Class and reach**: fidelity; plan; change.write: tasks 3.2, 7.1, `templates/change-ledger/review.md`
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 4
of: review 2 line 4
- **Source**: review.planning, isolated reviewer, step done-items-reached
- **Assessment**: "no live check, by the owner's choice" misstates the owner's words. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. The preamble drops the attribution and gives the planner's reason: each agent-facing claim is a command behaviour (what a command writes, derives or refuses), which its check cases exercise directly; the agents' reduced writing is observed in real use by the comparison at completion (task 8.3). No owner waiver is claimed.
- **Class and reach**: fidelity; plan; change.write: tasks.md preamble
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 5
of: review 2 line 5
- **Source**: review.planning, isolated reviewer, step done-items-reached
- **Assessment**: no check validates the archived ledgers (verified: `check-framework.mjs` reads none). The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Task 4.1 adds a `check-records.mjs` case that parses and validates every `openspec/changes/archive/*/ledger.md` with the new catalogue and reads its review lines, and the design's risk mitigation is met by it. Replaced proof: `node .openspec-kit/bin/check-all.mjs framework` → `node .openspec-kit/bin/check-all.mjs records`.
- **Class and reach**: fidelity; plan; change.write: task 4.1
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 6
of: review 2 line 6
- **Source**: review.planning, isolated reviewer, step done-items-reached
- **Assessment**: task 5.1's grep count has no single expected result. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Replaced proof: `grep -c "(written by" .openspec-kit/templates -r` → `grep -r "(written by" .openspec-kit/templates | wc -l`.
- **Class and reach**: fidelity; plan; change.write: task 5.1
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 7
of: review 2 line 7
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: task 1.1 names the wrong list (verified: `SUPPLIED` at record.mjs:24 is the label set; `FIXED` at record.mjs:81 duplicates the key list). The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Task 1.1 replaces `FIXED` with the imported key list and keeps `SUPPLIED`; a case shows an in-session call with `--source` is accepted. Replaced proof: `grep -c "const SUPPLIED"` → `grep -c "const FIXED"`.
- **Class and reach**: fidelity; plan; change.write: task 1.1
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 8
of: review 2 line 8
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: returning `['none']` from `sectionLines` would silence the self-check guard. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. `sectionLines` is unchanged; task 4.1 adds a catalogue-aware reader `sectionOrNone(entry, def, name)` for optional sections, and a case shows a design without `## Self-check` is still refused.
- **Class and reach**: fidelity; plan; change.write: tasks 4.1, 4.2
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 9
of: review 2 line 9
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: task 3.1's adapter call does not exist (verified: `hostLog` takes only `{full}`). The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. The adapter already exports `hostLastReply(id, file, env)` (`bin/lib/session-adapter.mjs:427`), which reads the last assistant text from the session's record. Task 3.1 uses it with the reviewer's session record file, falling back to the text log; its case is a log in which an earlier assistant message (not reasoning) holds a complete marker pair and the final one a different pair: only the final one is collected. No adapter edit.
- **Class and reach**: fidelity; plan; change.write: task 3.1
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 10
of: review 2 line 10
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: task 7.1 misses `no-acceptance` sites (verified: `complete-route.mjs:118`, `session.mjs:300`, `complete-steps.mjs:340`). The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. One write site: the planner's `change.complete` start (`bin/action.mjs`, before the acceptance stop and before the completion worker starts) appends the carried-forward entry when task 7.1's conditions hold; every other site then finds an ordinary acceptance and is unchanged. A case shows the worker start is admitted after the carry.
- **Class and reach**: fidelity; plan; change.write: task 7.1
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 11
of: review 2 line 11
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: the change layer sets the planner role to Opus medium, beyond the owner's words. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Remove `model-roles.yaml`. The plan review takes the kit's plan-reviewer pair, already Opus 5.5 medium; the delivery review takes the design's `Review pair:` line through `reviewer-dispatch` with `--escalation-approval "opus meidum for review"` (the owner's words, origin entry 1). Task 8.1 proves `--profile planner` still prints Opus 5.5 low and the layer is gone.
- **Class and reach**: fidelity; plan; change.write: task 8.1, `openspec/changes/records-written-by-commands/model-roles.yaml` (removed)
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 12
of: review 2 line 12
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: the documentation edit misses cards and files. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Task 8.2 also edits the cards of `change.propose` (task 7.2), `review.dispose` (task 5.1) and the self-check steps of idea.intent, idea.research, idea.propose-sequence, change.propose, change.write and change.execute (task 4.2), and names `.openspec-kit/docs/card-weight.md` and `trace/table/*.md`.
- **Class and reach**: fidelity; plan; change.write: task 8.2
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 13
of: review 2 line 13
- **Source**: review.planning, isolated reviewer, step plan-faithful
- **Assessment**: `reviewLines` lives in `bin/lib/records.mjs`. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. Task 4.1 names `bin/lib/records.mjs` `reviewLines`.
- **Class and reach**: fidelity; plan; change.write: task 4.1
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

### Line 14
of: review 2 line 14
- **Source**: review.planning, isolated reviewer, step envelope-and-sequence
- **Assessment**: tasks need files the design's list does not name. The correction changes only the plan; the approved decisions stand.
- **Disposition**: accepted. tasks.md names each with its reason (files that must change to keep the approved decisions consistent, `owner.authority`): `bin/lib/trace-table.mjs`, `bin/lib/change-start.mjs`, `.openspec-kit/docs/card-weight.md`, `trace/table/*.md`. After lines 9 and 10, `session-adapter.mjs`, `complete-route.mjs` and `session.mjs` are not edited.
- **Class and reach**: fidelity; plan; change.write: tasks.md file note
- **Affected surfaces and authority**: the named tasks; within the meaning approval (origin entry 1, "Approve all")
- **Sequence impact**: none

## Owner direction
none

## Route
correct plan, to change.write: every accepted line corrects the plan within the approved meaning. Coverage bounded. No execution is live. No other open lines.

## Limitations
The line-3 token format and the `acceptance-invalidated` property are the planner's realisation; review.planning's bounded recheck judges them.

---

# 4 · review · change.write / pending

entry: 4
kind: review
record: change-ledger
change: records-written-by-commands
action: change.write
route: plan written
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: tasks.md and design Execution direction after disposition 3
purpose: Self-check of the corrected plan
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: 13 routed lines applied; plan coherent; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2

## Coverage and rigor
Bounded self-check of the corrected plan against disposition entry 3. reviewed commit: a16393feb plus the worktree edits.

## Isolation
none (self-check)

## Lines
### Incoming item · line 2
of: review 2 line 2; disposition 3
- **Result**: applied as disposition 3 line 2 states.

### Incoming item · line 3
of: review 2 line 3; disposition 3
- **Result**: applied as disposition 3 line 3 states.

### Incoming item · line 4
of: review 2 line 4; disposition 3
- **Result**: applied as disposition 3 line 4 states.

### Incoming item · line 5
of: review 2 line 5; disposition 3
- **Result**: applied as disposition 3 line 5 states.

### Incoming item · line 6
of: review 2 line 6; disposition 3
- **Result**: applied as disposition 3 line 6 states.

### Incoming item · line 7
of: review 2 line 7; disposition 3
- **Result**: applied as disposition 3 line 7 states.

### Incoming item · line 8
of: review 2 line 8; disposition 3
- **Result**: applied as disposition 3 line 8 states.

### Incoming item · line 9
of: review 2 line 9; disposition 3
- **Result**: applied as disposition 3 line 9 states.

### Incoming item · line 10
of: review 2 line 10; disposition 3
- **Result**: applied as disposition 3 line 10 states.

### Incoming item · line 11
of: review 2 line 11; disposition 3
- **Result**: applied as disposition 3 line 11 states.

### Incoming item · line 12
of: review 2 line 12; disposition 3
- **Result**: applied as disposition 3 line 12 states.

### Incoming item · line 13
of: review 2 line 13; disposition 3
- **Result**: applied as disposition 3 line 13 states.

### Incoming item · line 14
of: review 2 line 14; disposition 3
- **Result**: applied as disposition 3 line 14 states.

### review-plan-fidelity · the whole plan
of: change › tasks v2
- **Result**: pass: tasks re-read whole; 3.2, 7.1, 4.1 and 8.1 coherent with the corrections; done items 2 and 5 named in 8.3.

### meaning-still-holds · the meaning
of: change › tasks v2
- **Result**: pass: yes; the corrections realise decisions 2, 7, 8 and 9 without changing them.

## Limitations
none

---

# 5 · review · review.planning / pending

entry: 5
kind: review
record: change-ledger
change: records-written-by-commands
action: review.planning
route: plan passed
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: tasks.md and design.md at 75dfbdf97; code places the corrections cite
purpose: Bounded recheck of the plan corrected for disposition 3
authority: Approve all (origin entry 1)
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: corrected plan passes; execute now
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2

## Coverage and rigor
Bounded (disposition entry 3): only the checks the 13 corrections invalidated are repeated: done-items-reached and plan-faithful on tasks 1.1, 3.1, 3.2, 4.1, 4.2, 5.1, 7.1, 8.1, 8.2, 8.3, the preamble and the file note; envelope on task 8.1. Focused: the corrections refine proof and call sites inside approved decisions; no decision or envelope moved.
reviewed commit: 75dfbdf974bbcda2b05414c2c6d4a5f54857988f
baseline: 75dfbdf974bbcda2b05414c2c6d4a5f54857988f

## Isolation
Not isolated: a bounded correction is reviewed in context (review.isolation). This is the planner checking its own plan.

## Lines
### objective-sound · objective
of: idea › intent v3
- **Result**: pass: unchanged by the corrections; entry 2's pass stands.

### research-settled · research
of: research entries 16, 19, 21, 24
- **Result**: pass: unchanged; task 8.3 now cites entry 24's size method.

### solution-follows · proposal and design
of: change › design
- **Result**: pass: only the Execution direction gained the planner's realisation of the comparison, kept apart from the owner's words.

### done-items-reached · proof of the corrected tasks
of: change › tasks v2
- **Result**: pass: each corrected task names a runnable proof; cited code places verified (record.mjs FIXED line 82, SUPPLIED 24; hostLastReply session-adapter.mjs:427; reviewLines in records.mjs; no-acceptance sites as named). Dropped proofs restored with correct expectations (check 6b).

### plan-faithful · tasks and Execution direction
of: change › tasks v2
- **Result**: pass: tasks carry lines 2–14 as disposed; pairs only on their Review pair and Executor pair lines; extra files named with reasons; no large test added.

### envelope-and-sequence · envelope
of: change › design
- **Result**: pass: model-roles.yaml removed; delivery review escalation rests on the owner's words "opus meidum for review".

### execute-now-or-hold · decision
of: origin entry 1
- **Result**: pass: execute now; the meaning was approved ("Approve all") and every finding was fixed inside it.

## Limitations
The line-3 token format and acceptance-invalidated property are the planner's realisation; judged here in context only.

---

# 6 · evidence · change.execute / pending

entry: 6
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 1.1 done: record-header takes its key list from records.mjs (HEADER_KEYS), derives the record and target from the file path (deriv
task: 1.1
outcome: done

## Number
none

## Claim
record-header takes its key list from records.mjs (HEADER_KEYS), derives the record and target from the file path (derivedHeader), accepts a given equal value as ignored, refuses a different one; draftCompletion builds its header through buildEntry.

## Command or observation
`node .openspec-kit/bin/check-records.mjs --section=42` (new cases a to d inside it); `grep -c "const FIXED" .openspec-kit/bin/record.mjs` prints 0, `grep -c "const SUPPLIED"` prints 1; `node .openspec-kit/bin/check-all.mjs records complete`.

## Result
passed. records and complete: 0 problems, no failures; the completion-draft cases pass unchanged.

## Path or commit
.openspec-kit/bin/lib/records.mjs, .openspec-kit/bin/record.mjs, .openspec-kit/bin/lib/complete-steps.mjs, .openspec-kit/bin/check-records.mjs

## Limitation
The new cases sit in section 42 of check-records.mjs (no new section, so no new check-limits entry); records:42 took about 4.3 s alone.

## Verification
pass: cases (a) to (d) and the refusal of a different --change pass; both grep counts are as the task states.

---

# 7 · evidence · change.execute / pending

entry: 7
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 2.1 done: An evidence record-header call with --task defaults source, purpose, authority and summary and drafts an empty or left-o
task: 2.1
outcome: done

## Number
none

## Claim
An evidence record-header call with --task defaults source, purpose, authority and summary and drafts an empty or left-out Path or commit section from the paths changed since the plan that no entry names; --done uses the same defaults; the packet's call is shorter.

## Command or observation
`node .openspec-kit/bin/check-all.mjs records execute` (records 0 problems; execute failed 2 packet-text cases before I updated them), then `node .openspec-kit/bin/check-execute.mjs` (21 groups, 0 problems). New cases in check-records.mjs section 42: defaults written, a given --summary/--source wins, an empty and a left-out Path or commit drafted, an agent-written one kept.

## Result
passed. The existing --done cases pass unchanged; the two packet cases now expect the call without --record, --source, --purpose, --authority and --summary.

## Path or commit
.openspec-kit/bin/record.mjs, .openspec-kit/bin/action.mjs, .openspec-kit/bin/lib/execute.mjs, .openspec-kit/bin/check-records.mjs, .openspec-kit/bin/check-execute.mjs

## Limitation
Path or commit lists paths changed since the plan commit that no earlier evidence entry names, not strictly this task's paths. records:42 took 7.5 s under load against its 5 s budget (the checker run was parallel with execute).

## Verification
pass: the cases above pass; check-execute.mjs passes in full.

---

# 8 · evidence · change.execute / pending

entry: 8
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 3.1 done: reviewer-dispatch's follow and collect read the reviewer's final message from its session record (last assistant message
task: 3.1
outcome: done

## Number
none

## Claim
reviewer-dispatch's follow and collect read the reviewer's final message from its session record (last assistant message) and take the pair only from it; when no record is found the text log is read as before.

## Command or observation
`node .openspec-kit/bin/check-session.mjs 21`, then `node .openspec-kit/bin/check-all.mjs session`. Two new cases in group 21: a record whose earlier assistant message holds a complete pair and whose final message holds a different one collects only the final pair (the text log still shows the old one); a record whose final message has no pair waits and writes no result.

## Result
passed. All session groups pass (no failures); existing group 21 cases pass unchanged.

## Path or commit
.openspec-kit/bin/lib/dispatch.mjs (recordReply, hasResultPair, extract), .openspec-kit/bin/reviewer-dispatch.mjs, .openspec-kit/bin/check-session.mjs

## Limitation
The record is found with the adapter's findSessionFile, which indexes sessions by their osgk.session entry. A reviewer whose host keeps no such entry gets no record and the text log is read as before; the adapter is not edited. Over-budget groups in the run: session:8 22.0 s (20 s), session:20 7.4 s (5 s), session:27 6.2 s (5 s); session:21 took 85.2 s alone and was not listed over budget.

## Verification
pass: the two new cases and all existing group 21 cases pass.

---

# 9 · evidence · change.execute / pending

entry: 9
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 4.1 done: A template section whose guidance begins `Optional: left out means none.` may be left out of a body and reads as none; a
task: 4.1
outcome: done

## Number
none

## Claim
A template section whose guidance begins `Optional: left out means none.` may be left out of a body and reads as none; a missing required section is still refused by name; the short pass line reads as pass; every archived ledger still validates.

## Command or observation
`node .openspec-kit/bin/check-records.mjs --section=42` (new optionalSectionCases), then `node .openspec-kit/bin/check-all.mjs records actions`.

## Result
passed. The catalogue marks exactly the six sections named in the task; an evidence body without `## Limitation` is accepted and reads none; one without `## Claim` is refused naming it; a short-form review section reads as pass and a full open one as open; all 8 archived ledgers parse and validate. records and actions pass with no failures.

## Path or commit
.openspec-kit/bin/lib/records.mjs (OPTIONAL, catalogue optional set, sectionOrNone, bodyChecked, reviewLines pass flag), .openspec-kit/bin/lib/execute.mjs, .openspec-kit/bin/check-records.mjs, the five templates under .openspec-kit/templates/change-ledger/ (review, evidence, completion, review-disposition)

## Limitation
Only reviewLines gained a pass flag; dispose.mjs openLines already reads both forms because the short line is not open. records:42 took 6.7 s against its 5 s budget.

## Verification
pass: the new cases and the records and actions groups pass.

---

# 10 · evidence · change.execute / pending

entry: 10
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 3.2 of tasks.md, its proof and the delivered work
purpose: record task 3.2 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 3.2 done: reviewer-dispatch's collect turns a validated reviewer result into review lines in the drafted review entry: one section
task: 3.2
outcome: done

## Number
none

## Claim
reviewer-dispatch's collect turns a validated reviewer result into review lines in the drafted review entry: one section per numbered line naming a step, in card order, pass in the short form and any other line in full with a marker; the header result is set from the lines; the route refuses the marker.

## Command or observation
`node .openspec-kit/bin/check-session.mjs 21`, `node .openspec-kit/bin/check-actions.mjs 26`, then `node .openspec-kit/bin/check-all.mjs session actions`, and `check-all.mjs actions` again after moving the route check.

## Result
passed. Seven pass lines write seven short sections and `result: pass`; an open line is written in full with the marker and `result: open`; a corrected line sets `result: corrected`; a line without a token is written in full as open; a result with a format problem writes nothing and prints no `review lines written` line; a section already in `## Lines` is not written again; a review route with the marker left is refused `line-incomplete (retry-safe)` with nothing committed. session and actions pass with no failures.

## Path or commit
.openspec-kit/bin/lib/dispatch.mjs (reviewLinesFrom, writeReviewLines, the packet contract line), .openspec-kit/bin/reviewer-dispatch.mjs, .openspec-kit/bin/lib/records.mjs (LINE_MARKER), .openspec-kit/bin/lib/route.mjs (line-incomplete in the change route), .openspec-kit/bin/check-session.mjs, .openspec-kit/bin/check-actions.mjs

## Limitation
`validate` is unchanged: a line with a missing or unknown token is not a format problem, because the task requires such a line to be written in full as open. The packet's contract line now asks for the token. The pass line's reference is the reviewer's own text for that line, since the dispatch holds only the step labels. The marker is refused only on the change-ledger route; dispatch drafts only change-ledger entries. session:21 took 104 s against its 90 s budget, with the new cases included.

## Verification
pass: the new cases and the session and actions groups pass.

---

# 11 · evidence · change.execute / pending

entry: 11
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 4.2 of tasks.md, its proof and the delivered work
purpose: record task 4.2 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 4.2 done: A one-line `clean: <what you checked>` Self-check is accepted by the route, an empty one is still refused, and the guida
task: 4.2
outcome: done

## Number
none

## Claim
A one-line `clean: <what you checked>` Self-check is accepted by the route, an empty one is still refused, and the guidance of the Self-check sections now names the one-line form.

## Command or observation
`node .openspec-kit/bin/check-all.mjs actions records`. New case in check-actions group 14, beside the self-check-empty cases: a design whose Self-check is `clean: checked the decisions against the intent` routes.

## Result
passed. The route already accepted any non-empty Self-check, so no code changed in route.mjs; the one-line design routes, and the empty-section, no-section and no-file cases still refuse. actions and records pass with no failures.

## Path or commit
.openspec-kit/framework.md (the change design's Self-check step), .openspec-kit/templates/idea/intent.md, .openspec-kit/templates/idea/sequence.md, .openspec-kit/templates/idea-ledger/sequencing-decision.md, .openspec-kit/bin/check-actions.mjs

## Limitation
templates/change/design.md holds no Self-check section (the guidance for the design's Self-check is a step in framework.md), so the one-line form is added to that step, not to the template. The new case covers the design; the idea records share the same non-empty test and were not given their own case.

## Verification
pass: the new case and the actions and records groups pass.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 5.1 done: Commands draft what they know: disposition `of`, acceptance `of` and Delivery commit and Realized, completion pending an
task: 5.1
outcome: done

## Number
5.1

## Claim
Commands draft what they know: disposition `of`, acceptance `of` and Delivery commit and Realized, completion pending and Success measures, origin Idea and Roadmap item, trace rows. An equal agent value is accepted; a differing one is kept.

## Command or observation
`node .openspec-kit/bin/check-all.mjs actions complete records` (no failures); `check-actions.mjs 7`; `grep -r "(written by" .openspec-kit/templates | wc -l` prints 14.

## Result
All pass. Cases added in check-records section 42 (draftedFieldCases), check-complete (measuresFrom), check-actions group 7 (origin draft).

## Path or commit
.openspec-kit/bin/record.mjs, lib/complete-steps.mjs, lib/trace-table.mjs, templates (uncommitted until tasks done).

## Limitation
actions:20 took 10.8 s (budget 10 s) and records:42 6.8 s (budget 5 s).

## Verification
pass: the named checkers (actions, complete, records) re-run with no failures; the template count is 14 (at least 8 required).

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 5.2 done: At change.write's start the command writes the latest disposition's Owner direction as the first paragraph of design.md'
task: 5.2
outcome: done

## Number
5.2

## Claim
At change.write's start the command writes the latest disposition's Owner direction as the first paragraph of design.md's Execution direction, and the card says it was written.

## Command or observation
`node .openspec-kit/bin/check-all.mjs complete actions`; complete group 18 reworked to the two cases (with a direction, without).

## Result
Group 18 passes: with a direction design.md's section starts with `The owner (change ledger entry 7): ...` and the card says it wrote it; with none the card carries no write line. complete and actions had no failures.

## Path or commit
.openspec-kit/bin/lib/dispose.mjs (writeOwnerDirection, ownerDirectionBlock), action.mjs, check-complete.mjs (uncommitted until tasks done).

## Limitation
Over-budget groups noted: complete:27, complete:25, actions:20, 16, 27, 17, 3 (a few percent to 20% over, machine load 6).

## Verification
pass: complete and actions re-run with no failures.

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 6.1 done: A route lists every entry it needs before it refuses, each with its complete record-header call using the derived defaul
task: 6.1
outcome: done

## Number
6.1

## Claim
A route lists every entry it needs before it refuses, each with its complete record-header call using the derived defaults; no-tests-entry is printed by the same helper.

## Command or observation
`node .openspec-kit/bin/check-all.mjs actions execute` and `complete` (no failures). New cases: check-actions group 7 (both records missing, printed calls accepted, route then passes), check-complete group 16 (tests entry and rework line missing together), check-execute group 13 (printed tests-entry call accepted).

## Result
`recordCall` in lib/route.mjs prints the calls without --record, --change or the derived header options; tasks done lists the tests entry and each rework line in one refusal. A tests entry (task none) now derives source, purpose, authority and summary. Also repaired the check-execute group 7 body-form case that 4.1 made stale (Limitation is optional; now drops Result).

## Path or commit
.openspec-kit/bin/lib/route.mjs, action.mjs, record.mjs, check-actions.mjs, check-complete.mjs, check-execute.mjs (uncommitted until tasks done).

## Limitation
none

## Verification
pass: actions, execute and complete re-run with no failures.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 7.1 of tasks.md, its proof and the delivered work
purpose: record task 7.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 7.1 done: carryAcceptance writes the acceptance entry for a new delivery after a correction when the passing delivery review recor
task: 7.1
outcome: done

## Number
7.1

## Claim
carryAcceptance writes the acceptance entry for a new delivery after a correction when the passing delivery review records `acceptance-invalidated: none`; it is called only at the planner's change.complete start.

## Command or observation
`node .openspec-kit/bin/check-all.mjs complete` (no failures), with cases (a) to (e), the second-call, no-correction and not-passed cases added to check-complete group 12.

## Result
(a) carries: new entry names the new delivery and review entry, cites the earlier entry and the owner's words, same authority; (b) invalidated claims, (c) no earlier acceptance, (e) `acceptance-invalidated: 3`: no carry (still no-acceptance); (d) acceptedYes, which every other site uses, then finds it. Review template gains the `acceptance-invalidated` header line.

## Path or commit
.openspec-kit/bin/lib/complete-steps.mjs, action.mjs, check-complete.mjs, templates/change-ledger/review.md (uncommitted until tasks done).

## Limitation
Case (d) checks acceptedYes (the one check all other sites share), not a live session.mjs worker start.

## Verification
pass: complete re-run with no failures.

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 7.2 of tasks.md, its proof and the delivered work
purpose: record task 7.2 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 7.2 done: The design template and the change.propose card say to cite a follow-up by its id in code format, never as a file link.
task: 7.2
outcome: done

## Number
7.2

## Claim
The design template and the change.propose card say to cite a follow-up by its id in code format, never as a file link.

## Command or observation
`grep -c "by its id in code format" .openspec-kit/framework.md .openspec-kit/templates/change/design.md`; `node .openspec-kit/bin/check-all.mjs records:1`.

## Result
Each file prints 1; records:1 passes. While there I also declared the `acceptance-invalidated` property of task 7.1 in framework.md's review entry (properties list and one sentence), which records:1 required.

## Path or commit
.openspec-kit/framework.md, .openspec-kit/templates/change/design.md (uncommitted until tasks done).

## Limitation
The wording is in the design template's guidance comment, not in a new section, so the template's `none` shape is unchanged.

## Verification
pass: grep prints 1 for each file and records:1 passes.

---

# 17 · evidence · change.execute / pending

entry: 17
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 8.1 of tasks.md, its proof and the delivered work
purpose: record task 8.1 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 8.1 done: The review pairs need no change-level model layer: the plan review takes Opus 5.5 medium, the delivery review's role def
task: 8.1
outcome: done

## Number
8.1

## Claim
The review pairs need no change-level model layer: the plan review takes Opus 5.5 medium, the delivery review's role default is Opus 5.5 low and lifts to medium through the design's Review pair line with the escalation approval; no model-roles.yaml is in the change folder.

## Command or observation
`node .openspec-kit/bin/model-roles.mjs` with `--profile planner`, `--profile reviewer --key stage-1-plan-review`, `--profile reviewer --key stage-1-change-review` and `--profile worker`, each with `--target "change records-written-by-commands"`; `test ! -e openspec/changes/records-written-by-commands/model-roles.yaml`.

## Result
planner: claude-bridge/claude-opus-5-5 low; stage-1-plan-review: claude-bridge/claude-opus-5-5 medium; stage-1-change-review: claude-bridge/claude-opus-5-5 low; worker: claude-bridge/claude-sonnet-5-5 medium; the file test succeeds. The delivery review is to run as `./osgk reviewer-dispatch records-written-by-commands --escalation-approval "opus meidum for review"` (the owner's words, origin entry 1), by review.delivery.

## Path or commit
none: no file changed.

## Limitation
The escalation run itself belongs to review.delivery, after tasks done; this task proves only the pairs.

## Verification
pass: the four commands print the pairs the task names and the file test succeeds.

---

# 18 · evidence · change.execute / pending

entry: 18
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 8.2 of tasks.md, its proof and the delivered work
purpose: record task 8.2 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 8.2 done: framework.md now says what the commands write: the helper record-header lists what it derives and drafts, reviewer-dispa
task: 8.2
outcome: done

## Number
8.2

## Claim
framework.md now says what the commands write: the helper record-header lists what it derives and drafts, reviewer-dispatch says it writes the review lines and the result, and the cards of change.write, review.planning, review.delivery, change.execute, execute.worker, change.complete and review.dispose and the self-check steps stop asking the agent for it.

## Command or observation
`git diff $(git merge-base HEAD main) -- .openspec-kit/framework.md | grep '^[+-]' | grep -c "Stop:"`; `node .openspec-kit/bin/render.mjs --sizes`; `node .openspec-kit/bin/check-all.mjs framework records:1,2,3`; `node .openspec-kit/bin/trace.mjs check`.

## Result
No changed line contains `Stop:` (count 0). Every size row is ok after five limits were raised in docs/card-weight.md (idea.propose-sequence 45,000 to 46,000; change.execute 77,000 to 78,000; change.complete 89,000 to 90,000; review.delivery 77,000 to 78,000; the small change in full 655,000 to 660,000) with the one sentence the task asks for. framework and records:1,2,3 pass, and the trace check reports no problem after eleven quotations in trace/table/actions.md were brought in line (the five one-call sentences and the write-plan sentence) and the added sentences were placed as new sentences, not inside kept ones. The `acceptance-invalidated` property of task 7.1 is declared in the review entry's property list.

## Path or commit
.openspec-kit/framework.md, .openspec-kit/docs/card-weight.md, .openspec-kit/trace/table/actions.md (uncommitted until tasks done).

## Limitation
The preamble topic `record-header` is unchanged: it already holds only the policy, and an edit would make the generated AGENTS.md block stale (agents-block write was not run, as the task says). The `idea.research` and `idea.intent` self-check steps are covered by the clean-line sentences added in 4.2 and here (the intent and the sequence steps); idea.research has no separate Self-check section line to change.

## Verification
pass: the Stop: count is 0, every size row is ok, framework and records:1,2,3 pass and the trace check reports no problem.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 8.3 of tasks.md, its proof and the delivered work
purpose: record task 8.3 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 8.3 done: Every stop and guard this change touches still holds, each shown by a passing case, and the change's work against done i
task: 8.3
outcome: done

## Number
8.3

## Claim
Every stop and guard this change touches still holds, each shown by a passing case, and the change's work against done items 5 and 2 of idea `action-framework` is stated with the way done item 2 is measured.

## Command or observation
Cases named below, from the runs after each task: `check-records.mjs` section 42, `check-actions.mjs` groups 7, 14 and 26, `check-complete.mjs` group 12, `check-session.mjs` group 21 (all with no failure in the task runs; the last whole run is task 8.4's).

## Result
(a) Guards that still hold:
- A missing required section is refused: records section 42, case (c), a body without `## Claim` is refused as `the heading "## Claim" is missing`, and case (c2), a heading not in the template, is refused (task 4.1).
- An empty self-check is refused: actions group 14 (the idea records) and group 7 (the design), `self-check-empty (retry-safe)`; the one-line `clean: <what you checked>` form is a non-empty section (task 4.2).
- An open or corrected review line still needs the agent: actions group 26, `line-incomplete (retry-safe)` while the marker is held; session group 21, "an open line" case: five pass lines written complete and one open line written incomplete (task 3.2).
- Acceptance after a correction that invalidates an accepted claim still asks the owner: complete group 12, carry (b) (`acceptance-invalidated: 1, 3`) and carry (e) (`acceptance-invalidated: 3`) carry nothing, so `no-acceptance` still refuses (task 7.1).
- The isolated reviewer still decides every line: session group 21 shows the command copying the reviewer's `pass`, `corrected` or `open` token and never choosing one; a reply with a format problem writes no lines (task 3.2).
No `Stop:` line changed (task 8.2).

(b) Done item 5 of `action-framework` (every approval point, isolated review and record still holds): cites (a). Done item 2 (less time per change): the writing agents no longer do is, by task: 2.1 the source, purpose, authority and summary of an evidence entry and its Path or commit; 3.2 the review lines' scaffold and the entry's result, which `reviewer-dispatch` copies from the reviewer's reply; 4.1 the sections an entry leaves out when it has nothing to say (Limitation, Path or commit, Recovery and others); 4.2 a self-check, one line when clean; 5.1 `of` for dispositions and acceptances, the Delivery commit and Realized sections, the completion's pending line and success-measure list, the origin's Idea and Roadmap item, the trace table's rows; 5.2 the Owner direction paragraph in design.md; 7.1 the carried-forward acceptance entry. The measure is the comparison at completion (design, Execution direction), computed for this change and `review-and-readiness-read-facts`: cost, time and owner turns from `osgk measure`; review rounds as the count of counted dispositions (their `round` lines) in each change ledger; findings as the open and corrected lines of the review entries; agent-written record size by research entry 24's method, excluding the sections and lines a command drafted (those `reviewer-dispatch` wrote and those marked `(written by ...)`). The comparison itself is reported at completion.

## Path or commit
none: the cases are in the files named above (uncommitted until tasks done).

## Limitation
The comparison figures do not exist until completion. Session group 21 was last run after task 3.2; task 8.4's changed-files run runs it again.

## Verification
pass: each guard of (a) names a case that passed in its task's run, and the removed writing is named per task for done item 2.

---

# 20 · evidence · change.execute / pending

entry: 20
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: task 8.4 of tasks.md, its proof and the delivered work
purpose: record task 8.4 as done, with its verification
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 8.4 done: The one changed-files run passes with no failure, and no limit in check-limits.json was raised.
task: 8.4
outcome: done

## Number
8.4

## Claim
The one changed-files run passes with no failure, and no limit in check-limits.json was raised.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` (312.7 s on 4 cores). It reported one failure, records section 42, case (d). I corrected the case's assertion, which tested `stdout.includes('derived')` and so broke when task 6.1 made an evidence entry print derived-field notes. It now tests for the `--record`/`--change: ignored (derived)` notes. I re-ran only that section: `node check-records.mjs 42`.

## Result
Every other group in the run passed. Section 42 passes after the correction (0 problems). Groups over their budget in the run, with their times: session 21 reviewer-dispatch 95.6 s (budget 90 s); actions 26 62.2 s; complete 26 D12 62.2 s; complete 12 59.3 s; complete 10 49 s; session 12 58 s; complete 22 62 s; actions 19 43.1 s; complete 27 37.2 s; session 23 34.3 s; complete 24 31.3 s. Their budgets are in check-limits.json and were not changed. Earlier single-section runs also went over: records 42 about 6.8 s (5 s), session 8 about 22 s (20 s), actions 20 10.8 to 12.3 s (10 s), complete 25 22.5 s (20 s). These times were taken with other runs sharing the host.

## Path or commit
.openspec-kit/bin/check-records.mjs (case (d) assertion; uncommitted until tasks done).

## Limitation
The groups over budget were not shortened. Most of this change's added cases sit in groups that already ran near their limits.

## Verification
pass: the changed-files run had one failure, a stale assertion; it is corrected and section 42 passes, and no limit was raised.

---

# 21 · evidence · change.execute / pending

entry: 21
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: c2fb5b71-f38e-4644-9c3d-4797a3791c94
source: the staged delivery and the changed-files run
purpose: run the tests that cover what changed before the delivery commit
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: changed-files run passes after one stale assertion was fixed
task: none
outcome: done

## Number
none

## Claim
The tests that cover what this change edited pass on the delivery as staged.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` (the changed-files run of task 8.4), then `node check-records.mjs 42` once after the one correction it led to.

## Result
Passed. The run covered the records, actions, execute, complete, session, framework and interface checkers. It had one failure, records section 42 case (d), whose assertion was stale. After the correction the section passes with 0 problems. `node .openspec-kit/bin/trace.mjs check` and `render.mjs --sizes` also pass (0 problems, every row ok). Groups over their budget are listed with their times in the entry of task 8.4; no limit was raised.

## Path or commit
none: the staged delivery is the commit this route makes.

## Limitation
none

## Verification
pass: the changed-files run and the corrected section pass.

---

# 22 · review · review.delivery / pending

entry: 22
kind: review
record: change-ledger
change: records-written-by-commands
action: review.delivery
route: findings
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: the delivery at 4d5379010 against baseline 75dfbdf97
purpose: First delivery review of records-written-by-commands
authority: Approve all (origin entry 1)
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: isolated delivery review
subject: implementation
coverage: new
rigor: Deep
result: open
execution-approved: yes
of: change › tasks v2

## Coverage and rigor
New: first complete delivery. Deep: 30 kit files across record writing, review collection, acceptance carry-forward and the framework text every governed action reads; the acceptance carry and the review-line writer touch approval and review guards (done item 5).
reviewed commit: 4d5379010af18910062eba97247224cc746f5bb5
baseline: 75dfbdf974bbcda2b05414c2c6d4a5f54857988f

## Isolation
dispatch reasons: the first delivery review of the change, at rigor Deep
selection source: owner-named pair, the Review pair line of the design's Execution direction
selected and requested pair: claude-bridge/claude-opus-5-5 medium
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 medium
validation: every line names a step, and every step has a line

## Lines

### review-delivery · line 1: I read the delivery at 4d5379010af18910062eba97247224cc746f5bb5 against baseline 75dfbdf97
of: change › tasks v2; evidence entries 6–21
- **Step and product**: review-delivery, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: I read the delivery at 4d5379010af18910062eba97247224cc746f5bb5 against baseline 75dfbdf97 and checked it against tasks v2, the design (decisions 1–10), evidence entries 6–21 and the intent's done items 2 and 5. All tasks from 1.1 to 8.4 are ticked, and each has a verified evidence entry (entries 6–20, with tests entry 21). I checked the code itself for tasks 1.1 (HEADER_KEYS and derivedHeader; record.mjs refuses `derived-differs`), 2.1, 3.1 (recordReply falls back to the text log), 3.2 (reviewLinesFrom and writeReviewLines; the route refuses `line-incomplete`), 4.1 (sectionOrNone; the 8 archived ledgers match the evidence's count) and 7.1 (carryAcceptance carries only after a disposition routed `rework` or `correct…` and with `acceptance-invalidated: none`; a missing value or any other value carries nothing). That check holds. There are no specs to check (`skip_specs: true`). No `tests/*.test.mjs` file was added, so no large test was added, and `check-limits.json` was not changed. The pre-integration check was not run here. Points (h) and (i) do not apply because the change is not archived. Every follow-up this change carries out (`2026-12-02-acceptance-not-carried-after-correction`, `2026-12-02-cite-follow-ups-by-id`) is already `done`. Two deviations were disclosed and are consistent with the design, so they are not findings. First, task 2.1 drafts Path or commit from every unclaimed changed path rather than from "this task's paths", which design decision 1 allows. Second, task 3.1 reads the record through findSessionFile, replyFrom and currentBranch rather than hostLastReply. The open points are lines 5 to 7. Limitations: I could not print `./osgk rule roadmap.relationship` because this session has only read, grep, find and ls tools, and I judged the sequence relationship from sequence v9, item 8, directly. I ran no checker, so every "passes" claim is taken from the evidence entries.

### documents-match-plan · line 2: I compared the framework.md cards, the helper `record-header`, the templates, `docs/card-w
of: change › tasks v2; evidence entries 6–21
- **Step and product**: documents-match-plan, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: I compared the framework.md cards, the helper `record-header`, the templates, `docs/card-weight.md` and `trace/table/actions.md` against design decision 8, design § Documentation and tasks 5.1 and 8.2. Most of it holds. The cards say what the commands now write (change.write, review.delivery, change.complete, change.execute, execute.worker and review.dispose). The one-line `clean:` self-check form is in the intent, sequence and sequencing-decision templates and in the change.propose step. The quotations in the trace table were brought into line. The card-weight limits were raised with the sentence task 8.2 asks for, inside a governed change the owner approved ("Approve all"), and the table rows match. The open points are lines 4 and 8.

### outcome-evidenced · line 3: I read evidence entry 19 against the intent's done items 2 and 5 and against sequence v9,
of: change › tasks v2; evidence entries 6–21
- **Step and product**: outcome-evidenced, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: I read evidence entry 19 against the intent's done items 2 and 5 and against sequence v9, item 8. For done item 5, guard cases are cited for each guard. Done item 2 is not shown by this delivery: entry 19 says correctly that the comparison is reported at completion, so at acceptance done item 2 must rest on that comparison and not on entry 19. The delivery does not change the recorded sequence. Its scope additions, decisions 9 and 10, came with the approved plan, not the delivery. There is no experiment, so `evidence.experiments` does not apply. User burden: the evidence summaries are cut mid-word at 120 characters, as task 2.1 specifies, which is acceptable. The open point is line 9.

### documents-match-plan · line 4: The canonical owner of the record header was not consolidated as drafted.
of: change › tasks v2; evidence entries 6–21
- **Step and product**: documents-match-plan, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: The canonical owner of the record header was not consolidated as drafted.
   - Source: design decision 8, design § Documentation and task 8.2 ("the preamble topic `record-header` … cites the helper instead of repeating it; the four artifact descriptions that copy the header rule cite the helper").
   - Target: framework.md at 4d5379010.
   - Evidence: framework.md:3538, :3571, :3607 and :3659 still copy the full header key list ("one record carrying the version/entry number, kind, record, … base commit and summary") and cite the preamble, not the helper. No diff line touches them. Preamble line 81 ("In a labelled session…") still repeats the label behaviour that the helper now owns. Evidence entry 18 explains why the preamble was left alone (editing it would make the AGENTS.md block stale) but says nothing about the four artifact descriptions. Task 8.2 is ticked done.
   - Confidence: high. The descriptions are artifact text, not preamble topics, so the AGENTS-block reason does not seem to cover them, though I did not confirm that.
   - Smallest remedy: in change.execute, change the four artifact descriptions to cite helper `record-header` for the key list, and either record that the preamble was knowingly left as it is, or edit it and regenerate the block in the step that may do so.
   - Affected surface: framework.md, the artifact descriptions of intent, research, sequence and change ledger.

### review-delivery · line 5: Two tasks were delivered with less proof than their tasks name.
of: change › tasks v2; evidence entries 6–21
- **Step and product**: review-delivery, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: Two tasks were delivered with less proof than their tasks name.
   - Source: tasks 3.2 and 7.1.
   - Target: check-session.mjs group 21 and check-complete.mjs group 12.
   - Claim: task 3.2 requires cases "in `bin/check-session.mjs` groups for the plan and delivery gates". The added cases (check-session.mjs:1305–1332) use only the planning STEPS, so nothing tests the delivery gate's steps (review-delivery, documents-match-plan, outcome-evidenced). In particular nothing tests a delivery result with one line per step plus finding lines that repeat a step. Task 7.1's proof (d) asks that the completion worker's start in `bin/session.mjs` be admitted after the carry. Entry 15 says case (d) checks `acceptedYes` instead. The evidence discloses this, but the task was ticked without a narrowing being recorded.
   - Evidence: check-session.mjs:1307–1332; entry 10 cites group 21 only; entry 15's Limitation.
   - Confidence: high for both gaps. The behaviour may still be right.
   - Smallest remedy: add one delivery-gate case to group 21, with step lines plus a repeated-step finding line, and either add case (d) as written or have review.dispose accept the narrowed proof. Note that group 21 already runs over budget (95.6–104 s against 90 s).
   - Affected surface: bin/check-session.mjs, bin/check-complete.mjs.

### review-delivery · line 6: Review lines are drafted from an isolated result that the post-check found inadmissible or
of: change › tasks v2; evidence entries 6–21
- **Step and product**: review-delivery, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: Review lines are drafted from an isolated result that the post-check found inadmissible or flagged.
   - Source: design decision 2, intent done item 5, and item 8 "Out: the reviewer's judgment and isolation".
   - Target: reviewer-dispatch.mjs `collect`.
   - Claim: `DP.writeReviewLines` runs whenever the result has no format problem (reviewer-dispatch.mjs:141), even when `moved.length` makes the review inadmissible ("run the review steps in context … record the review as in context") or when guarded-path flags are raised. Short-form pass lines carry no LINE_MARKER, so the route accepts them. An agent following the inadmissible instruction can therefore commit pass lines that read as the isolated reviewer's verdict.
   - Evidence: reviewer-dispatch.mjs:138–146 and dispatch.mjs:150–158. I found no case covering the moved or flagged path together with the line writer.
   - Confidence: medium. Whether an agent would keep the drafted lines is not observed.
   - Smallest remedy: skip writeReviewLines, or mark every drafted line with LINE_MARKER, when `moved.length` or `flags.length`, and add one case.
   - Affected surface: bin/reviewer-dispatch.mjs and the isolation guarantee of done item 5.

### review-delivery · line 7: The value that carries an owner's acceptance forward is not asked of the isolated reviewer
of: change › tasks v2; evidence entries 6–21
- **Step and product**: review-delivery, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: The value that carries an owner's acceptance forward is not asked of the isolated reviewer.
   - Source: design decision 9 ("the delivery review that passed it names no invalidated accepted claim").
   - Target: dispatch.mjs packet contract (line 224), writeReviewLines, and the review.delivery card at framework.md:1212.
   - Claim: carryAcceptance acts on the review entry's `acceptance-invalidated` header. The isolated reviewer's contract does not ask for it, and the dispatch does not write it. The card tells the in-context entry writer to "Record `acceptance-invalidated`". So for an isolated delivery review, the in-context session decides whether the owner is asked again, and the isolated reviewer does not.
   - Evidence: grep finds `acceptance-invalidated` only in templates/change-ledger/review.md, framework.md:956/1212/3669 and complete-steps.mjs:318–340. The packet text has no such ask.
   - Confidence: medium-low. Before this change the planner also judged "nothing accepted has changed" in context (framework.md:948), so this may not be a weakening. A missing or misspelled value fails safe because no carry happens.
   - Smallest remedy: add one sentence to the delivery packet's contract asking the reviewer to state the invalidated accepted done items or `none`, and have the dispatch write that value. Alternatively, state in the design that the in-context writer owns this judgment.
   - Affected surface: lib/dispatch.mjs, framework.md review.delivery.

### documents-match-plan · line 8: The evidence template still asks the agent for fields the command now drafts.
of: change › tasks v2; evidence entries 6–21
- **Step and product**: documents-match-plan, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: The evidence template still asks the agent for fields the command now drafts.
   - Source: task 5.1 ("each template … carries the note `(written by <command>)` …; the agent-facing text stops asking for it") and decision 1.
   - Target: templates/change-ledger/evidence.md at 4d5379010.
   - Claim: `source`, `purpose`, `authority` and `summary` (defaulted for a task's entry) and `## Path or commit` (drafted from unclaimed changed paths) carry no written-by note. The Path or commit guidance still says "Support files kept beside this entry in the change folder's `evidence/`", which contradicts the changed source paths the command drafts and that `claimedInEvidence` reads. Also, the `of:` guidance in review-disposition.md (both ledgers) says "(written by record-header)" twice and "leave this option out" inside one placeholder.
   - Evidence: the template as read, and the diff of templates/change-ledger/*.md.
   - Confidence: medium-high.
   - Smallest remedy: mark the four header lines and Path or commit as written by record-header when not given, reword Path or commit to match what is drafted, and tidy the disposition `of:` placeholder.
   - Affected surface: templates/change-ledger/evidence.md and review-disposition.md, templates/idea-ledger/review-disposition.md.

### outcome-evidenced · line 9: The evidence's Number sections do not name the done items they reach.
of: change › tasks v2; evidence entries 6–21
- **Step and product**: outcome-evidenced, delivery at 4d5379010 (isolated reviewer 94da021b)
- **Reference**: tasks v2, design decisions 1–10, intent done items 2 and 5
- **Result**: open: The evidence's Number sections do not name the done items they reach.
   - Source: the evidence template ("## Number: the done item of the intent this task's proof reaches, or none").
   - Target: change ledger entries 12–20.
   - Claim: entries 12–20 put the task number in Number (5.1, 5.2, 6.1, 7.1, 7.2, 8.1–8.4), while entries 6–11 say none. Entry 19, the only entry that evidences done items 2 and 5, has Number `8.3`. A reader at acceptance who maps done items to evidence by Number finds no entry for done items 2 or 5.
   - Evidence: the ledger diff, entries 12–20.
   - Confidence: high for the mismatch, low for the harm, since no code reads Number.
   - Smallest remedy: no rewrite of committed entries. The acceptance and outcome-evidenced line should name entry 19 for done item 5 and the completion comparison for done item 2. Optionally, the derived Number could default to `none` for a task's entry.
   - Affected surface: change ledger, the acceptance mapping.

## Limitations
The reviewer ran no checker; its pass claims rest on the evidence entries. It could not print roadmap.relationship and judged sequence v9 item 8 directly.

---

# 23 · review disposition · review.dispose / pending

entry: 23
kind: review disposition
record: change-ledger
change: records-written-by-commands
action: review.dispose
route: rework
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: review 22 lines 1–9; tasks v2, design, evidence 6–21, code at 4d5379010
purpose: Dispose of the first delivery review's open lines
authority: the Owner direction section of this entry
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: lines 4, 5, 6, 8 accepted as delivery rework; 1–3 carry no finding; 7, 9 rejected
of: review 22 lines 1–9
coverage: bounded
reach: delivery
round: 2

## Lines
### line 1 · review-delivery summary
of: review 22 line 1
- **Source**: review-delivery step (isolated reviewer).
- **Assessment**: the step's summary; it says its open points are lines 5 to 7.
- **Disposition**: rejected as a finding of its own: it carries none; lines 5–7 are disposed below.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### line 2 · documents-match-plan summary
of: review 22 line 2
- **Source**: documents-match-plan step.
- **Assessment**: summary; open points are lines 4 and 8.
- **Disposition**: rejected as a finding of its own; see lines 4 and 8.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### line 3 · outcome-evidenced summary
of: review 22 line 3
- **Source**: outcome-evidenced step.
- **Assessment**: summary; done item 2 rests on the comparison at completion, as the plan says (task 8.3). Open point is line 9.
- **Disposition**: rejected as a finding of its own; the done item 2 note is carried to change.complete's acceptance presentation.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### line 4 · header rule not consolidated
of: review 22 line 4
- **Source**: documents-match-plan step.
- **Assessment**: verified: framework.md lines 3538, 3571, 3607 and 3659 still copy the header key list and cite the preamble; task 8.2 asked them to cite helper `record-header`. The preamble's label paragraph was left because task 8.2 also forbids running `agents-block.mjs write`, so editing the preamble would leave AGENTS.md's block stale: the plan's two instructions conflict there.
- **Disposition**: narrowed: accepted for the four artifact descriptions (cite helper `record-header` for the key list); the preamble part is rejected, because the plan's own bar on regenerating the block prevents it and the repetition is harmless.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: .openspec-kit/framework.md (four artifact descriptions); within "Approve all".

### line 5 · proof less than named for tasks 3.2 and 7.1
of: review 22 line 5
- **Source**: review-delivery step.
- **Assessment**: verified from evidence entries 10 and 15: no delivery-gate case in check-session group 21; case (d) of 7.1 tests acceptedYes, not the completion worker's start in bin/session.mjs. Proof named by the plan may not be narrowed without the owner's words.
- **Disposition**: accepted: add one delivery-gate case (step lines plus a finding line that repeats a step) and case (d) as written.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: bin/check-session.mjs, bin/check-complete.mjs; within "Approve all".

### line 6 · review lines drafted from an inadmissible or flagged result
of: review 22 line 6
- **Source**: review-delivery step.
- **Assessment**: verified at reviewer-dispatch.mjs:141: writeReviewLines runs whenever there are no format problems, even when the repository moved or a guarded-path flag is raised; pass lines carry no marker, so they could be committed as an isolated verdict. This touches done item 5 (isolated review holds).
- **Disposition**: accepted: when `moved.length` or `flags.length`, write no review lines (print why); add one case.
- **Class and reach**: fidelity (decision 2: the command copies a valid isolated verdict only); delivery; change.execute.
- **Affected surfaces and authority**: bin/reviewer-dispatch.mjs, bin/check-session.mjs; within "Approve all".

### line 7 · acceptance-invalidated not asked of the isolated reviewer
of: review 22 line 7
- **Source**: review-delivery step.
- **Assessment**: verified that the packet does not ask for it; the plan (task 7.1) puts the property on the delivery review entry the in-context writer records. Before this change the planner judged "nothing accepted has changed" in context too, and a missing value fails safe (no carry, owner asked).
- **Disposition**: rejected: no weakening against the approved plan; moving the judgment into the packet would be new scope beyond decision 9's realisation.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### line 8 · evidence template still asks for drafted fields
of: review 22 line 8
- **Source**: documents-match-plan step.
- **Assessment**: verified: templates/change-ledger/evidence.md has no written-by note on source, purpose, authority, summary or Path or commit, and its Path or commit guidance describes support files, not the drafted changed paths; the disposition `of:` placeholder is doubled in both review-disposition templates. Task 5.1 asks for the notes.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: templates/change-ledger/evidence.md, templates/change-ledger/review-disposition.md, templates/idea-ledger/review-disposition.md; within "Approve all".

### line 9 · Number sections name tasks
of: review 22 line 9
- **Source**: outcome-evidenced step.
- **Assessment**: verified; no code reads Number, committed entries are not rewritten, and the mapping (entry 19 for done item 5, the completion comparison for done item 2) is presented at acceptance.
- **Disposition**: rejected: no current consequence; carried as a note to change.complete.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

## Owner direction
none

## Route
rework, apart (executor on the plan's Executor pair): every accepted line (4 narrowed, 5, 6, 8) stays within the delivery and the approved plan. Coverage bounded; review.delivery rechecks in context. No live execution is running. No other open lines wait.

## Limitations
The card's open-items list classed lines 4 and 7 as owner feedback; both are the isolated reviewer's findings, disposed as such.

---

# 24 · evidence · change.execute / tasks done

entry: 24
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: 9297e6aa-89db-4a1b-8420-e3a6ad1e46be
source: entry 23 review 22 line 4; delivery at 079c307ea
purpose: Apply the routed delivery line 4 (rework)
authority: Approve all (origin entry 1); disposition entry 23
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 8.2 reworked: the four artifact descriptions cite helper record-header
task: 8.2
outcome: done

## Number
none

## Claim
The four artifact descriptions of intent, research, sequence and change ledger in framework.md now cite helper `record-header` for the key list, not the preamble's copy of it.

## Command or observation
`python` replace of the four copies at framework.md lines 3538, 3571, 3607, 3659 (four matches); `node .openspec-kit/bin/check-all.mjs framework records` passes.

## Result
passed. The preamble topic's label paragraph is knowingly left as it is: task 8.2 bars `agents-block.mjs write`, so editing the preamble would leave AGENTS.md's block stale (disposition entry 23, line 4, narrowed).

## Path or commit
.openspec-kit/framework.md

## Limitation
none

## Verification
pass: framework and records checkers re-run with no failure; the card sizes are unchanged within their limits.

---

# 25 · evidence · change.execute / tasks done

entry: 25
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: 9297e6aa-89db-4a1b-8420-e3a6ad1e46be
source: entry 23 review 22 line 5 and entry 23 review 22 line 6; delivery at 079c307ea
purpose: Apply the routed delivery line 6 (rework)
authority: Approve all (origin entry 1); disposition entry 23
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 3.2 reworked: no review lines are drafted from an inadmissible or flagged result; delivery-gate case added
task: 3.2
outcome: done

## Number
none

## Claim
reviewer-dispatch collect writes no review lines when the repository moved or a guarded path was read, and says so; check-session group 21 now also covers the delivery gate (three steps and a finding line repeating a step), as task 3.2 names.

## Command or observation
`node .openspec-kit/bin/check-session.mjs 21`: 0 problems, with the moved cases (six moves) and the guarded-path case each asserting no `###` section and a `review lines not written` line, and the new delivery-gate case asserting four sections, two for documents-match-plan, and result open.

## Result
passed

## Path or commit
.openspec-kit/bin/reviewer-dispatch.mjs, .openspec-kit/bin/check-session.mjs

## Limitation
Group 21 was already over its 90 s budget before this change (disposition entry 23 and the review, line 5); the added cases are small.

## Verification
pass: check-session 21 passes after the edit.

---

# 26 · evidence · change.execute / tasks done

entry: 26
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: 9297e6aa-89db-4a1b-8420-e3a6ad1e46be
source: entry 23 review 22 line 5; delivery at 079c307ea
purpose: Apply the routed delivery line 5 (rework)
authority: Approve all (origin entry 1); disposition entry 23
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 7.1 reworked: case (d) written as the task names it
task: 7.1
outcome: done

## Number
none

## Claim
Proof (d): after the carry, the completion worker's start (SE.startChecks, bin/session.mjs) is admitted for the carried delivery, shown in check-complete group 24's fixture, not only acceptedYes.

## Command or observation
`node .openspec-kit/bin/check-complete.mjs`: 27 groups, 0 problems; the new case appends a rework disposition and a passing review naming a new delivery with acceptance-invalidated: none, carries (entry 7 written), then starts the worker check with no `no-acceptance` problem.

## Result
passed

## Path or commit
.openspec-kit/bin/check-complete.mjs

## Limitation
none

## Verification
pass: check-complete runs whole with no failure.

---

# 27 · evidence · change.execute / tasks done

entry: 27
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: 9297e6aa-89db-4a1b-8420-e3a6ad1e46be
source: entry 23 review 22 line 8; delivery at 079c307ea
purpose: Apply the routed delivery line 8 (rework)
authority: Approve all (origin entry 1); disposition entry 23
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: task 5.1 reworked: the evidence template marks the command-written fields
task: 5.1
outcome: done

## Number
none

## Claim
templates/change-ledger/evidence.md marks source, purpose, authority and summary as written by record-header for a task, and describes Path or commit as the changed paths the command writes plus support files; the disposition templates' `of:` placeholder no longer says written by record-header twice.

## Command or observation
`node .openspec-kit/bin/render.mjs --sizes`: every row ok (the template text was shortened to stay within the reference small change's limit, with no limit raised); `check-all.mjs framework records` passes.

## Result
passed

## Path or commit
.openspec-kit/templates/change-ledger/evidence.md, .openspec-kit/templates/change-ledger/review-disposition.md, .openspec-kit/templates/idea-ledger/review-disposition.md

## Limitation
none

## Verification
pass: sizes and checkers re-run with no failure.

---

# 28 · evidence · change.execute / tasks done

entry: 28
kind: evidence
record: change-ledger
change: records-written-by-commands
action: change.execute
route: tasks done
date: 2026-12-02
session: 9297e6aa-89db-4a1b-8420-e3a6ad1e46be
source: the tests run for the delivery rework before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: tests run before the delivery commit: changed-files run passes after the rework
task: none
outcome: done

## Number
none

## Claim
The rework of disposition entry 23 (lines 4, 5, 6, 8) passes the tests that cover it, on the staged delivery.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` (all changed-file groups), after `check-session.mjs 21`, `check-complete.mjs` (27 groups) and `check-all.mjs framework records` each passed alone.

## Result
passed: actions, complete, execute, framework, interface, measure, records, server, session and trace all ok, no failure. Over budget: session:21 102.6 s (budget 90 s; it was already over before the rework, and the case added is small), records:42 7.3 s, session:20 5.9 s. No limit in check-limits.json was raised; the reference small change's byte limit was met by shortening the template text, with no card-weight limit raised.

## Path or commit
none

## Limitation
The project's full pre-integration check is not run here; change.complete runs it.

## Verification
pass: the changed-files run has no failure.

---

# 29 · review · review.delivery / pending

entry: 29
kind: review
record: change-ledger
change: records-written-by-commands
action: review.delivery
route: delivery passed
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: diff 079c307ea..338daf4e0 and evidence entries 24–28
purpose: Bounded recheck of the delivery rework for disposition 23
authority: Approve all (origin entry 1)
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: rework of lines 4, 5, 6, 8 verified; delivery passes
subject: implementation
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 22–28

## Coverage and rigor
Bounded (disposition 23): only the reworked surfaces (reviewer-dispatch collect, the two new cases, four framework.md descriptions, three templates) and the proof that depends on them. Focused: small, directly provable edits; one touches the isolation guard.
reviewed commit: 338daf4e093136caa8b9ede22d9746566a5a96a4
baseline: 75dfbdf974bbcda2b05414c2c6d4a5f54857988f

## Isolation
In context: a delivery correction is reviewed by the presiding agent (review.isolation). This session did not execute the delivery.

## Lines
### Incoming item · line 4
of: review 22 line 4; disposition 23
- **Result**: applied: framework.md 3538, 3571, 3607, 3659 cite helper `record-header`; preamble left, as narrowed.

### Incoming item · line 5
of: review 22 line 5; disposition 23
- **Result**: applied: delivery-gate case in check-session (three steps plus a repeated-step finding) and 7.1 case (d) through `startChecks` with no `no-acceptance`.

### Incoming item · line 6
of: review 22 line 6; disposition 23
- **Result**: applied: reviewer-dispatch.mjs:141 skips writeReviewLines when moved or flagged and prints why; cases for both paths.

### Incoming item · line 8
of: review 22 line 8; disposition 23
- **Result**: applied: evidence template marks the four fields and Path or commit; both disposition `of:` placeholders tidied.

### review-delivery · the rework
of: entries 24–28
- **Result**: pass at 338daf4e0, against tasks 3.2, 7.1, 8.2 and disposition 23; changed-files run passes (entry 28).

### documents-match-plan · framework and templates
of: change › tasks v2
- **Result**: pass at 338daf4e0, against tasks 5.1 and 8.2.

### outcome-evidenced · done items 2 and 5
of: evidence entry 19
- **Result**: pass: done item 5 rests on entry 19's guard cases plus the new isolation case; done item 2 rests on the comparison at completion.

## Limitations
I read the case diffs and the executor's changed-files run; I did not rerun the checkers. The header property `acceptance-invalidated` is not yet known to the governing kit on main, so it is not written here; no earlier acceptance exists to carry.

---

# 30 · acceptance · change.complete / pending

entry: 30
kind: acceptance
record: change-ledger
change: records-written-by-commands
action: change.complete
route: archived
date: 2026-12-02
session: 15fbf9ed-c476-45fe-9630-44f1a1c31996
source: delivery review entries 22 and 29, evidence entries 19 and 28, the intent's done items, the measured comparison with change review-and-readiness-read-facts
purpose: record the owner's acceptance of the delivery and approval of completion
authority: Accept and complete
base: d2fbd85981ae66a58d57eb5bc7bc5f3694b8b230
summary: owner accepted the delivery and approved archive, integration, publication and cleanup
of: review 29; review 22, evidence 19, evidence 28
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
- Done 1: not applicable; this item does not change the measurement report.
- Done 2: accepted on the comparison presented at this stop (osgk measure on this change and on change review-and-readiness-read-facts): estimated cost $17.61 against $20.73, with planning and plan review cheaper; active time 2 h 33 min against 1 h 21 min, driven by a larger execution; 2 correction rounds against 4. One pair of changes shows a direction, not proof; success measure 1 stays pending.
- Done 3: not applicable; this item does not change how the owner is asked.
- Done 4: not applicable.
- Done 5: accepted on evidence entry 19 (guard cases for required sections, empty self-check, open and corrected lines, carried acceptance, reviewer still decides every line) and evidence entry 28 (changed-files run passes after the rework, including the case that no lines are drafted from an inadmissible or flagged reviewer result), as delivery reviews 22 and 29 read them.
- Done 6: not applicable.
- Done 7: not applicable.
- Done 8: not applicable.
- Limitation the delivery review 29 recorded: the governing kit on main does not know `acceptance-invalidated`, so review 29 carries no such property; no earlier acceptance exists, so nothing is lost.
- Note from disposition 23 (line 9): evidence Number sections name tasks; no code reads that field.
- Note shown at this stop: the kit's instruction surfaces grew slightly (framework.md about 3.9 KB, templates about 1.7 KB, four card limits raised by 1 KB); the owner accepted the delivery as it stands.

## Delivery commit
338daf4e093136caa8b9ede22d9746566a5a96a4, passed by review entry 29.

## Approval
"Accept and complete". A yes covers the archive, the one commit, integration into main, and publication and cleanup under the balanced policy. The remote is GitHub, so no local-only grant was asked. No waiver was granted.

## Realized
Not asked: item 8 of 11; other items of the sequence remain.

---

# 31 · completion · change.complete / pending

entry: 31
kind: completion
record: change-ledger
change: records-written-by-commands
action: change.complete
route: archived
date: 2026-12-02
session: 19cc916c-d3a8-401d-a9f7-762ccac47f81
source: the step outputs of change.complete for change records-written-by-commands
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 30
base: e8f7463d27639c3d9005c402aae2f39951f51c54
summary: change records-written-by-commands archived at openspec/changes/archive/2026-12-02-records-written-by-commands; pre-integration check: reused from 4c9d806361c81ec28c6de90462fb740c14f1e674, on the integrated tree 4c9d806361c81ec28c6de90462fb740c14f1e674 (identical-tree)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change records-written-by-commands; branch change/records-written-by-commands; tip at entry e8f7463d27639c3d9005c402aae2f39951f51c54. Delivery commit accepted: 338daf4e093136caa8b9ede22d9746566a5a96a4 (review.delivery entry 29). Default tip read for the practice archive: 248e37d836dfbe79c237ea08e9e0e16c65196464; for the last pre-integration check: 248e37d836dfbe79c237ea08e9e0e16c65196464.

## Practice archive and corrections
Practice archive: passed at e8f7463d27639c3d9005c402aae2f39951f51c54 on the default 248e37d836dfbe79c237ea08e9e0e16c65196464; archive path openspec/changes/archive/2026-12-02-records-written-by-commands; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/records-written-by-commands/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-02-records-written-by-commands. No spec deltas: the change has no specs folder and the archive reported specs updated: false, so no capability was added, modified, removed, renamed or retired; the comparison with the practice archive's saved digests passed. Links: verified from the archived location (1 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 4c9d806361c81ec28c6de90462fb740c14f1e674 (default declaration: pass). Integrated tree 4c9d806361c81ec28c6de90462fb740c14f1e674 (checked tree 4c9d806361c81ec28c6de90462fb740c14f1e674): pre-integration check: reused from 4c9d806361c81ec28c6de90462fb740c14f1e674, on the integrated tree 4c9d806361c81ec28c6de90462fb740c14f1e674 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 248e37d836dfbe79c237ea08e9e0e16c65196464; mode: publishing.

## Success measures
1. Success 1 (elapsed time, cost and owner steps per change trend down while findings and rework do not rise): pending. Real use will show it in the per-change measurement reports of the next changes of the sequence, compared with the baseline; read when the next sequence items complete.
2. Success 2 (the owner uses v2 to improve v2 and finds the work easier to follow and approve): pending. Real use will show it in the owner's reports on the next changes; read at the same time.

## Recovery
Not applicable.
