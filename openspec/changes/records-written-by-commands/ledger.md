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
