# Audit: every card and record against the one pattern
Read at HEAD (`git show HEAD:…`), not the working files. Pattern: a command creates the record with per-section instructions and criteria; the agent answers; a second command validates structure, confirms receipt, lists what is missing; a route is blocked while a response is missing; structure only.
Legend. Kinds: obs/jdg/act/del/rev. Classes: A criteria for a record section · B ordered step stays · C a command does or could do it · D shared policy → rule · E duplicate. Who: Ag agent · Cmd command · Own owner's words (flag). Instruction: Y+ adequate, Y- thin, N none. Criteria today: T template · S card step · R rule · St standard · X nowhere. Size: w word · l line · b bullets · P prose · Tb table. How in: ED edit draft file (the Edit tool; a `{ sed -n 1,10p draft; cat <<EOF …}` rewrite of an approval draft; a python `assert a in s; s.replace(a,b)` script on a draft or plan.md: all seen in /tmp/fix/sessions and ~/.claude/projects logs, not counted reliably) · FL flag · CM typed by command · WK worker result.md.

## Two facts that shape everything
1. Only the fenced block of a template reaches the agent (`templateOf` in render.mjs returns the block; `start` prints it and `draft` copies it). Prose outside the fence never does: plan.md's whole list of criteria (Executive summary, What changes where, Decisions, Risks, How each scenario is shown), items.md's Objective-bullet note, capability.md intro, README. Those criteria reach the agent only through a card step.
2. Validation exists but runs only inside `route` (and `route --check` for the two owner routes); the agent cannot ask "what is missing" at any time. Receipt is a refusal text or the commit; there is no list of answered/unanswered sections.

## 1. Cards, step by step (size now → estimate)
planning 11607→~6500 · plan-review 5881→~2400 · execute 2875→~1700 · delivery-review 3801→~1700 · completion 3302→~1500 · worker 1675→~1100 · preamble 1079→~700. Total 30220→~15600 (about half). The criteria move into templates, which grow.
### planning
| # step | kind | tells the agent | class → where |
|---|---|---|---|
| 1 read-context | obs | read what the command printed (lists every input), read relevant research | C: the printout is self-describing; keep one line. E: lists inputs the command already prints |
| 2 settle-findings | jdg | list, settle with `finding settle`, no hand edit | B stays (one line). C: "do not edit by hand" is refused by `appendOnly`. E: touches-rules repeat rule findings |
| 3 understand | jdg | ask only what is unclear | B (one line). E: Notes "Propose, then ask" says the same |
| 4 plan-research | jdg | write questions, first is "which surfaces"; cite, do not re-ask; hand after owner speaks | A → research question › Question, Where to look. C: first question can be pre-filled by `start`. E: "cite, not re-ask" is rule research. B: order after owner speaks |
| 5 conduct-research | del | note when you read the code, else `hand --unit research --wait` | B (hand). A → research note › What was read/Answer (when a note is enough) |
| 6 scope | jdg | propose only needed capabilities; existing vs new; draft purposes | A → capability purpose › Scope, What it is. B: talk until owner agrees (kept in Notes as method) |
| 7 shape-items | jdg | fewest items, one accepted outcome each; settle overlaps three ways | A → items › Why/Not included/Depends on; governance approval › Capabilities and overlaps (the three ways). D: follow-ups rule already holds "sent on" |
| 8 shape-requirements | jdg | per item per capability: name, one sentence, scenarios; no design choice | A → items › Capability block instruction (already partly there) |
| 9 order | jdg | say dependencies, ask what matters, recommend | A → approval › What comes next. B: the question to the owner |
| 10 write-intent | act | write purposes/items; Why two sentences; Contributes-to bullets; "You will see"; Shown is the command's; run `--check` | A (most of it: items Why/Contributes/You will see, approval What comes next; all already in items.md). E: "write nothing in Shown" is in the governance template. C: `--check` becomes the submit command. B: run the check |
| 11 approve-intent | jdg | options; stop; show the check's text unchanged; one-small-item merges two asks | B stop+options. C: "show unchanged" is the command printing the ask itself. D: always.md §5 gives ask form. B: merged-ask variant |
| 12 develop-meaning | jdg | `govkit draft plan`; Items line and scenario rows exist; write Meaning; set level; mark owner/proof; one item default | C: draft + rows are written by the command (E with the draft printout). A → plan › Review/Why, How each scenario is shown (Confirmed by), Items. D: level factors stay in rule independent-review (plan-review also uses them). E: "owner may change with govkit level" (rule + Notes) |
| 13 write-meaning | act | Executive summary for the owner; What changes where; approval What changed / re-check; run `--check` | A → plan › Executive summary, What changes where; approval › What changed, re-check. C: "first approval: write nothing" (fillApproval does it). B: `--check` |
| 14 approve-meaning | jdg | stop; show text unchanged; on yes `govkit open --approved`; on no drafts deleted | B stop, `open`. C/E: "on no" is what the route does (Notes repeats it) |
| 15 write-tasks | act | Tests, Documentation, tasks; read code first; name what is reversed on Read; research-hand if unclear; step = outcome+one file; ~8 steps; documents: file/reader/point; no meaning change | A → plan › Tests, Documentation, Tasks (Read, Proof, Where, step shape). C: ">8 steps" and PATH checks already exist (`planNotes`, checkPlan). B: read first, hand research. E: document rule = standards/documentation |
| Notes | – | method of the conversation; where records are committed; withdraw; revise; report that hit budget; replace >half | B (conversation method, 4 lines). C/E: commit places (README), withdraw/remove (route does), "unchanged" (command says). D: >half is rules independent-review/findings. A: "report stopped at budget supports no intent" → research report › outcome instruction |
### plan-review
| # step | kind | tells the agent | class → where |
|---|---|---|---|
| 1 read-plan | obs | read purposes, items, research, plan; re-entry: earlier findings and `git diff` | C: command prints inputs; the diff/earlier findings can be printed by `start`. B: "blocked if" is already a refusal |
| 2 check-tasks | rev | every scenario has a task; files exist; cheap executor can do it; proofs small; Where lines right | A → plan-ledger plan-review › Answers line `check-tasks`. C: scenario-has-task and files-exist are `checkPlan`/`checkPlanRefs`; proof-size is a standard (E testing) |
| 3 check-documents | rev | Tests/Documentation sound; each document has file, reader, point | A → Answers line. E: standards/documentation items 6-7 |
| 4 review-risks | rev | test each risk; name one left out; research covers every surface | A → Answers line (HINT exists only for the "left out:" format) |
| 5 review-meaning | rev | tasks can deliver meaning; meaning serves items/purposes | A → Answers line |
| 6 challenge-research | rev | enough research? if not, the finding is the question | A → Answers line. E: same sentence in rule independent-review |
| 7 challenge-alternatives | rev | test alternatives; what would fail; say what you read; write under Findings | A → Answers line and Findings section |
| 8 level-right | rev | is the level right; weigh rule factors | A → Answers line. D: factors stay in rule independent-review. B: this step decides the route |
| Notes | – | re-check short entry; Answers rules; notes allow passed; steps by level; independent when owner asks; `govkit level` | E: all repeat rule independent-review or the template. A: "what the full entry holds" is the template's job. C: the level filter is `inLevel` |
Step "Ask/Of/Against/Ref/Produces" lines (about 1500 chars) are machine data for `answerLines`; they stay, the prose body shrinks to the question.
### execute
| # step | kind | tells the agent | class → where |
|---|---|---|---|
| 1 read-tasks | obs | read tasks and Meaning lines; re-entry fixes only settled findings | C: `start` can print both. B: "Blocked if" stays |
| 2 hand-tasks | del | fewest workers, default one hand with all tasks; split reasons; worker never changes a planned proof; planner records change in evidence; re-entry: small fix here, else hand with the lines | B: hand. C: "all tasks" default can be `--tasks all`. D: "small, bounded, low-risk edit" is rule independent-review. A → evidence › Differs from the task, Findings (what to record when a proof changed) |
| 3 assess-returns | jdg | per entry: proof observed, result matches, correct inside the task, rest is finding/follow-up; then take `delivered` | A → evidence › Proof observed/Findings. D: findings, follow-ups rules. C: "take delivered" is what `next` can print |
| Notes | – | run here or hand whole; failed proof retried only with a correction; two more attempts | D: proof/retry policy (standards/testing "hangs", "A proof is small"). E |
### delivery-review
| # step | kind | tells the agent | class → where |
|---|---|---|---|
| 1 read-delivery | obs | read the printed check, plan, evidence, changed-file list; re-entry diff | C: all printed already (`deliver-check`); the re-entry diff is printable. B: "blocked if" is a refusal |
| 2 tasks-delivered | rev | diff task by task; proof result shows the claim; do not rerun; failing/slow proof is a finding | A → delivery-review › Answers line, Findings. C: failing and too-slow proofs are already flagged by deliver-check |
| 3 nothing-unplanned | rev | every changed file no task names is explained | A → Mechanical check section ("judge each flag"). C: the flag list is the command's |
| 4 tests-and-documents | rev | planned tests written/run; documents make their point | A → Answers line. E: standards testing/documentation |
| 5 criteria-shown | rev | each scenario shown by evidence; Delivered text true; write `To check:` for owner rows | A → Answers line. E: `To check:` rule is in the template. C: the list of owner rows is printable (`accepted --check` prints it) |
| Notes | – | command runs the check; who reviews; re-check short entry; notes alone pass | E: rule independent-review + template |
### completion
| # step | kind | tells the agent | class → where |
|---|---|---|---|
| 1 read-evidence | obs | read printed inputs; blocked if no evidence, open finding, changed requirement | C: printed; "blocked if" is already `accepted --check` refusal |
| 2 accept | jdg | stop; the message in three parts; follow-ups; ask once | B stop. C: the three parts are printed by `--check`; D always.md §5 and rule follow-ups |
| 3 record-answer | act | completion entry: acceptance or findings; one Scenarios line per row by owner/proof | A → completion › Scenarios, Not accepted (already in the template). E |
| 4 apply-delivered | act | take route `accepted`; command applies, merges | C: nothing to write; collapse into the route description |
| Notes | – | what the route command does; never reopened | C/E: describes commands; keep "never reopened" (B/policy, one line) |
### worker
| # step | kind | tells the agent | class → where |
|---|---|---|---|
| 1 read-packet | obs | use only the packet; fix-lines; review packet lists steps | E: the packet says it. B one line |
| 2 do-unit | act | do the unit, draft the entry, only inside the unit, rest as finding/follow-up | B. D: findings/follow-ups/research rules |
| 3 result-complete | jdg | is the entry complete, true, proof observed | C: becomes the validation command (`result check`); the agent only fixes what it lists |
| Routes Information | – | which record each unit drafts | C/E: the `hand` TEMPLATE map |
Preamble: `blocked-route` D (policy) but its "write the blocker as a finding line" is C (a `govkit block "<what>"` could write it); `findings-route` is D, duplicate of rule findings (E).

## 2. Every section and writer-filled header field
Header, every ledger entry (header.md): entry/kind/record/plan/action/route/date/session/base: Cmd · Y+ · C/T · w · CM. `authority`: Cmd from `--owner`/`--approved` · Y+ · w–l · FL. `summary`: Ag (Cmd for approval, withdrawn, purpose) · Y- ("the result, one line") · T · l · ED. `source`, `purpose`: listed in header.md, not in REQUIRED, never written or checked: dead fields. Header is at the top in ledger entries and at the foot (`## Record`, `- key: value`) in items, purposes, follow-ups.
| record › section | who | instr | criteria today | size | how in |
|---|---|---|---|---|---|
| capability purpose › What it is | Ag | Y- | T (1 line) + card step 6 | 1-2l | ED |
| purpose › Why it exists / Who uses / Success | Ag | Y- | T (fragment) | 1l each | ED |
| purpose › Scope | Ag | Y- | T "covers / leaves out" | 2l | ED |
| purpose foot: for, status, note; summary | Cmd (summary from What it is) | Y+ | T | w | CM |
| capability requirements (whole) | Cmd (completion applies items) | Y+ | T, rules of numbering outside fence | Tb/P | CM |
| follow-up › title | Ag | Y+ | T, rule follow-ups | 1l | FL `--summary` |
| follow-up › Why it matters / What was seen | Ag | Y+ | T, R follow-ups | 1-3l | FL `--why`, `--seen` (multi-line in a shell flag) |
| follow-up › Owner's words | Own | Y+ | T | 1l | FL `--owner` |
| follow-up › Possible approach | Ag | Y+ | T | 1-2l | FL `--approach` |
| follow-up › Not checked | Ag | N (empty heading) | X (rule never mentions it) | 1l | FL `--not-checked` |
| follow-up foot: for, seen-in, status, note | Ag (`--for`, `--seen-in`) / Cmd | Y+ | T, C | w | FL |
| governance approval › concerns | Ag | Y- | T | l | ED |
| approval › checked, recorded | Cmd | Y+ | T | w | CM |
| approval › Approved | Ag | Y+ | T | b | ED |
| approval › Shown to the owner | Cmd | Y+ | T | P (generated) | CM (replaces what the agent wrote) |
| approval › How it was worked out | Ag | Y+ | T + step 10 | few b | ED |
| approval › Research relied on | Ag | Y+ | T | b | ED |
| approval › Capabilities and overlaps | Ag | Y+ | T + step 7 | few b | ED |
| approval › Why these items | Ag | Y+ | T | b | ED |
| approval › What comes next | Ag | Y+ | T + step 9, 10 | b | ED |
| approval › Follow-ups read | Ag here, Cmd in plan-ledger approval | Y+ | T | b | ED (inconsistent with plan-ledger) |
| governance review › reviewer, concerns; 4 sections | Ag | Y+ | T; no `Answers` unlike plan-review | b/P | none: no card lists it in Records |
| governance withdrawn (whole) | Cmd | Y+ | C | l | CM |
| item › title | Ag | Y+ | T (<12 words, checked) | 1l | ED (`govkit draft` copies the template) |
| item › Why | Ag | Y+ | T; count check (2 sentences, ~60 words) | 2l | ED |
| item › Contributes to | Ag | Y+ | T; structure checked against Capability sections | b | ED |
| item › What changes / You will see | Ag | Y+ | T (counts stated, not checked) | 3-5 b / 1-3 b | ED |
| item › Not included, Follow-ups taken up | Ag | Y- | T | b | ED |
| item › Depends on | Ag | Y+ | T; checked against ids, cycles | l/b | ED |
| item › Capability: added/changed/removed | Ag | Y+ | T + step 8; parser `checkItem` | Tb-like P | ED (often python/heredoc rewrite) |
| item foot: status, note, summary | Cmd/Own/Ag | Y+ | T | l | CM / `item drop --owner` |
| research question › summary, concerns | Ag | Y+ | T | l | ED |
| question › status | Cmd (updated on report) | Y+ | T | w | CM |
| question › Question / Where to look / Budget and stop / Handed to | Ag | Y+ | T, R research | 1-3l each | ED (`research.question.md`, several entries in one file) |
| research report › outcome, answers | Wk / Cmd | Y+ | T | w | WK, CM |
| report › Answer | Wk | Y+ | T, R research | P | WK |
| report › Repository surfaces | Wk | Y+ | T: path, shows, relates, mark | Tb-like b | WK |
| report › External sources, What this changes, Not checked, Supersedes | Wk | Y+ | T, R research | b | WK |
| research note › Question / What was read / Answer | Ag | Y+ | T (1-2 lines each) | 1-2l | ED (`research.note.md`) |
| plan › Items line | Cmd | Y+ | C | l | CM (`draft plan --items`) |
| plan › Review | Ag | Y- | R independent-review; T prose outside fence | w | ED / `govkit level` |
| plan › Why (of Review) | Ag | Y- | R | 1-2l | ED / `level --why` |
| plan › Executive summary | Ag | Y- (placeholder only in fence) | T prose outside fence + step 13 | b | ED |
| plan › What changes where | Ag | Y- (`optional` note in fence) | T prose + step 13 | Tb | ED |
| plan › Simpler alternatives | Ag | Y- | T prose; count 1-3 checked | 1-3 b | ED |
| plan › Decisions | Ag | Y+ (Choice/Why/Rejected) | T | P/b | ED |
| plan › Risks and assumptions | Ag | Y+ (two forms) | T; parsed | b | ED |
| plan › How each scenario is shown | Cmd rows; Ag last 2 cells | Y- | T prose + step 12 | Tb | ED (rows written by `draft plan`) |
| plan › Not included | Ag | Y- | T | b | ED |
| plan › Research relied on | Ag | Y+ | T; `#n` checked against ledger count | b | ED |
| plan › Tests, Documentation | Ag | Y+ | T, St testing, documentation (given only if not "none") | b | ED in worktree |
| plan › Tasks (Realizes, Read, steps, Proof, Where) | Ag | Y+ | T + step 15, St | P (per task) | ED in worktree |
| plan-ledger approval › approved, checked, recorded | Cmd | Y+ | T | w | CM |
| approval › re-check | Ag (revised only) | Y+ | T, R independent-review | l | ED |
| approval › Approved, Shown, Follow-ups read | Cmd | Y+ | T | P | CM (`fillApproval`) |
| approval › What changed | Ag (Cmd "first approval") | Y+ | T + step 13 | l | ED |
| plan-review › reviewer, level, meaning-unchanged | Ag/Cmd | Y+ | T | w | ED / CM |
| plan-review › Read | Ag/Wk | Y+ | T | 1-2l | WK or ED |
| plan-review › Findings | Ag/Wk | Y+ | R findings (one-line grammar) | b | WK or ED |
| plan-review › Answers (one line per step) | Cmd writes the question; Ag/Wk answers | Y- (generic `<what you checked…>`; 3 HINTs) | S: card step prose, not shown in the entry | l each | WK or ED |
| evidence › task, outcome, worker | Cmd/Wk | Y+ | T | w | CM, WK |
| evidence › Done | Wk | Y- ("what was changed, and where") | T | b / P | WK |
| evidence › Proof observed | Wk | Y+ (ends in one word) | T, St testing | l | WK |
| evidence › Differs from the task, Findings | Wk | Y+ | T, R findings | l / b | WK |
| delivery-review › Proofs run, Mechanical check | Cmd | Y+ | T | P (generated) | CM (`fillDelivery`) |
| delivery-review › Findings, Answers, `To check:` | Ag/Wk | Y+/Y- | T, R findings, S | b / l | WK or ED |
| completion › outcome | Ag | Y+ | T | w | ED |
| completion › Scenarios | Ag with owner's words | Y+ | T + step 3; "agent reported" refused | 1 line per scenario | ED |
| completion › Waived, Follow-ups raised, Not accepted | Ag | Y+ | T, R follow-ups, findings | b | ED |
| completion › Integrated | Cmd | Y+ | C | P | CM |

## 3. Writes that do not use a template the agent fills
| write | how today | fits "create with instructions → answer → submit → receipt"? |
|---|---|---|
| follow-up add | five flags, free text through the shell, committed at once on the records branch | partly: command creates and validates, but no answer-first step, long text in flags, no per-section instruction shown. Fix: `follow-up new` prints the sections; `follow-up submit` reads the file |
| follow-up set | flags; edits `status`/`note` foot lines | fits (a decision, not prose). Keep |
| item drop | flag with owner words; edits foot | fits |
| finding settle | flag per finding; rewrites one line in the worktree ledger | partly: structural and one-line, good; but the line grammar (`touches:`) is judged by an agent from rule text. Could list "open findings missing a settlement" |
| level | flags; rewrites Review and Why lines of the plan; own commit with a `Govkit-Level` trailer | no: it edits a Meaning field outside any entry; the owner's word lives in a trailer and the Why line |
| route's own entries | withdrawn entry, approval Shown/Approved/Follow-ups read, delivery Proofs/Mechanical, completion Integrated, governance `authority`: all typed by the command | fits (command writes). The agent never sees which parts are the command's until the route replaces them |
| worker result file | `hand` writes a skeleton into the packet; the worker writes `result.md`; `hand wait` parses it (`resultProblem`: kind, record, plan, action, summary, task numbers) and copies it into a draft | fits best of all: skeleton, answer, structural check. But it checks fewer things than `route` does later (headings, placeholders, Answers are checked only at the route) |
| research questions | one draft file `research.question.md` with several entries separated by `---` | fits, except the file is read by `hand`, not a validate command |
| research notes | draft `research.note.md`, validated at the route | fits |
| plan draft | `govkit draft plan` makes `plan.md` (Meaning) in the drafts folder; later the plan file in the worktree holds the tasks | no: two locations, two stages, one file |
| items and purposes | `govkit draft item|purpose`; validated at `intent approved` | fits, except drafting is a separate verb from the ledger drafts that `start` makes |
| commit trailers (`Govkit-Worker-Usage`, `Govkit-Items`) | Cmd | n/a |

## 4. Long prose and tables
| answer | how written today | what makes it awkward |
|---|---|---|
| plan Executive summary | Ag edits `plan.md` in the drafts folder; first bullet becomes the approval `summary` (cut at 160 chars) | criteria not in the draft; the owner reads a different text (`planShown`) than the one written |
| plan Decisions | Ag, `### title` + three bold labels | exact heading and label shape; labels checked non-empty only |
| plan Risks and assumptions | Ag, `Assumes:` / `Risk:` prefixes, or "none" with reason | exact prefixes; `(checked: …\|not checked)` text |
| plan What changes where | Ag, table or outline, optional, section deleted when empty | placeholder row and the whole section must be deleted |
| plan How each scenario is shown | Cmd makes rows; Ag fills two cells | 5-cell rows; names must match the items' scenarios (word-level match `refersTo`); Confirmed by exactly `owner`/`proof`; the same scenario names appear in four records |
| plan Tests / Documentation | Ag, bullets with middle-dot separated fields | free format but "none" needs a reason; placeholders refused anywhere (`<…>`) |
| plan Tasks | Ag in the worktree file | `### n. title`; `Realizes:` must contain a requirement name (a word match in prose, `Realizes names none…`); step `- n.m file: …` numbering by hand; a wrapped line must be a continuation; `Read` line expected but not required |
| items (Why, What changes, You will see, Capability blocks) | Ag edits the file; Contributes to has to mirror the Capability sections; requirement and scenario names unique and colon-free; `(R<n>)` for changed; WHEN once, THEN one or more | many exact forms; two-sentence limit by count; scenario names re-typed in plan table, evidence and completion |
| purposes | Ag; five bold labels | bold label must stay; header at the foot |
| research report (Answer, Surfaces) | Wk in `result.md` | path in backticks, one of three marks; "none found" with where searched |
| research question | Ag, four sections per entry, many entries in one file | `---` separators with blank lines, no `entry:` line in a body |
| review Findings and Answers | Ag/Wk | finding-line grammar `- [open] … · evidence: … · touches: …`; each Answers line must be ≥4 words or `finding n`; `left out:`, `not listed:`, `enough/not enough` prefixes: these are word matches on prose |
| evidence Done | Wk | no shape: "what was changed, and where" |
| completion Scenarios | Ag, one line per scenario from the check's list | `item · requirement · scenario: result` must reproduce names exactly; "agent reported" is refused by text match |
| completion delivered text (Delivered lines) | Ag/Cmd | text must equal what the plan quotes ("still reads as the plan quotes it") |
| approval How it was worked out, Capabilities and overlaps | Ag | free prose, repeats items' text |
| a purpose's header, the item's header | at the foot | agent edits a foot, not the top |
Wrapping: card prose is hard-wrapped at about 80 columns and parsers join continuation lines (items, tasks, Why); level.mjs and the plan Why line read "until the first blank line"; wrapped table rows are not allowed. Re-wrapping a bullet is safe; a table row must stay on one line (inferred from the one-line row parse).

## 5. Inconsistencies a single mechanism must remove
1. Draft places: ledger drafts `.govkit/drafts/plan-<name>/<record>.<entry>.md`; item and purpose drafts the same folder but made by a different verb (`draft`); plan Meaning in that folder, plan Tasks in `plans/<plan>/plan.md` in the worktree; worker result in `.govkit/hand/<id>/result.md`; follow-up has no draft at all.
2. Header at the top (ledgers, research) or at the foot under `## Record` (item, purpose, follow-up); two parsers (`parseLedger`, `footEntry`) and two key syntaxes.
3. Names: `kind` entry vs "Entry kind"; "Done" (evidence) vs "Approved" vs "Delivered"; "Shown to the owner" (command) vs "Findings"; `plan-ledger › plan-review` vs the governance `review`; "depth", "Independent review" legacy lines still parsed; the follow-up `summary` is also the title; "Not included" in item and plan; `concerns` vs `for` vs `Items`.
4. Validation places: ledger drafts at `route` (`validateEntry`); items/purposes at `route intent approved`; plan at `plan written --check` and the route; follow-up at `add`; worker result at `hand wait` and again at the route; research question at `hand`; findings at the route. No kind can be validated on request.
5. Committed by: records branch (`intent approved`, follow-ups, research, items) vs change branch (plan, plan ledger) vs merge commit (completion Integrated); `level` and `finding settle` commit or write alone.
6. Who fills a section differs by kind for the same name: Follow-ups read (agent in governance, command in plan-ledger); summary (agent / command); `authority` (command everywhere, empty by hand).
7. Answers exist only for plan-review and delivery-review; governance review, evidence and completion carry free sections.
8. Criteria in a card step for some records (plan Executive summary, items), in the template for others (research), in a rule for others (findings grammar, level), in a standard for others (tests, documents).
9. Dead or unused: header `source`, `purpose`; the governance `review` entry has no card line; the purpose template holds a fixed sentence ("Worked out with the owner… Approved by the owner") inside the draft that the agent must keep or delete.

## 6. Rules and standards: criteria for one record section, or shared
Move into a template instruction (placement test row 2):
- rules/findings: the one-line grammar and "touches" meaning → the Findings section instruction of every review/evidence entry (read by every record that has findings; the rule keeps who settles, the two-round limit).
- rules/follow-ups: "One file… name one target… point to evidence… 'none'" → follow-up template section instructions; "A defect in the kit" stays rule.
- rules/research: "Start from the decision", "repository first and completely", "Stop", "outside only when" → research question › Question/Where to look/Budget and stop and report › Repository surfaces/External sources. Keep as rule only what plan-review and planning also judge ("research is an input", "cite, not ask again"); trim the rest.
- rules/independent-review: the three level descriptions (Check/Review/Challenge) → plan-ledger plan-review › Answers instructions per step; keep factors and who-reviews (planning, plan-review, delivery-review, execute all use them).
- standards/documentation items 6-8 (who does what) duplicate the plan-review and delivery cards; items 1-5 are criteria for plan › Documentation and evidence › Done for a document: keep as standard (given conditionally), point from the template.
- standards/testing: "A proof is small", "Tests earn their cost" → plan › Tests and tasks › Proof instructions; "What the owner decides" stays standard.
- always.md §5 (the ask form) and findings "two rounds" stay rules: several actions judge by them. always.md §3 and §4 stay (hold before any action).
- completion's three-part message → printed by `accepted --check` (command), not a rule.

## Ten changes, in order
1. One printed instruction per section: `start`/`draft` print the template's section instructions and criteria with the draft, and the file's text outside the fence (plan.md criteria, items notes) moves inside it. Files: records/*.md, render.mjs. Small code.
2. `govkit check <draft|all>`: validates every draft on request, lists answered, missing, command-filled sections; `route` refuses on the same list (`record-missing` already). Files: action.mjs, records.mjs. Larger code.
3. Per-step criteria go into the Answers lines of the review entries (plan-review, delivery-review), and cards drop the step prose. Files: records/plan-ledger.md, cards/plan-review.md, delivery-review.md, records.mjs `answerLines`. Small code + text.
4. Cut planning to ordered steps: steps 4-10, 12, 13, 15 shrink to one line plus "criteria: see the section"; Notes cut to method. Files: cards/planning.md, plan.md, items.md, governance-ledger.md. Text only.
5. Follow-up through the same pattern: `follow-up new` creates a file with section instructions, `follow-up add <file>` validates and commits; drop long flags. Files: follow-up.mjs, govkit.mjs, records/follow-ups.md, rules/follow-ups.md. Larger code.
6. One draft location and one header place: all drafts in the drafts folder, one parser, header at the top for item, purpose and follow-up. Files: foot.mjs, items.mjs, action.mjs, templates, migrate script. Larger code.
7. Move rule text into section instructions: findings grammar, research method, follow-up shape, level descriptions; cut rules to shared policy. Files: rules/findings.md, research.md, follow-ups.md, independent-review.md, templates. Text only.
8. Remove duplicates and command work from completion, execute, worker and preamble: completion's ask and Notes, execute's retry policy to evidence instruction, worker step 3 to the result check; `govkit block` for blocked-route. Files: cards/completion.md, execute.md, worker.md, preamble/blocked-route.md, action.mjs. Small code.
9. Plan Meaning and Tasks sections: add instruction per section inside the draft (Executive summary, What changes where, Risks, scenario table, Task fields); `draft plan` also writes the Tasks skeleton so the plan is one file in one place. Files: records/plan.md, plan.mjs `meaningDraft`, action.mjs. Small code.
10. Remove prose-matching checks (`Realizes names none…`, `left out:`/`not listed:`/`enough` prefixes, "agent reported", Why sentence and word counts) and replace them with a required answer per structural field; delete dead header keys `source`, `purpose`. Files: plan.mjs, records.mjs, complete.mjs, header.md, tests. Small code.
