# W4a — facts on the govkit kit (repo /home/ubuntu/Dev/osgk-minimal)

Facts only, with locations. "inferred" = not directly observed. Paths are under `govkit/` unless stated.
Gaps: the sentence-level reading of `docs/*.md` against code was partial (see §8); the `Blocked if` detection in code for
completion/delivery-review was not traced line by line (§2). Nothing in the repo was changed.

## 0. Sizes: what an agent is handed

`node govkit/bin/render.mjs <action>` (output saved in /tmp/final-review/scripts/render-<action>.txt):

| action | lines | chars | Procedure | Records and templates | Routes | Notes | Rules |
|---|---|---|---|---|---|---|---|
| planning | 579 | 23044 | 95 | 244 | 23 | 18 | 188 (findings, research, follow-ups, independent-review) |
| plan-review | 234 | 9318 | 50 | 64 | 14 | 9 | 87 (research, independent-review) |
| execute | 183 | 6531 | 19 | 30 | 14 | 8 | 103 (findings, follow-ups) |
| delivery-review | 93 | 3309 | 31 | 33 | 14 | 6 | none printed |
| completion | 186 | 6767 | 24 | 56 | 19 | 13 | 63 (follow-ups) |
| worker | 342 | 12655 | 12 | 151 | 12 | 6 | 151 (findings, follow-ups, research) |
| note | not an action: `render.mjs note` is not in ACTIONS (bin/lib/paths.mjs); not run |
| `--static` | 99 | 4645 | the always-on text; byte-identical to AGENTS.md lines 79–177 (diff run: SAME) |

Source file sizes (bytes): constitution 14748; AGENTS.md 10714; needs 10230; trace 2898; rules always 3901, findings 1714,
follow-ups 2593, independent-review 1643, research 1978; standards testing 7650, testing-guide 2922, documentation 1660,
live-check 1115; cards planning 7957, plan-review 3466, completion 2586, delivery-review 2208, execute 1638, worker 1472;
records README 3038, plan-ledger 5979, plan 2551, research 2064, governance-ledger 2201, items 1680, capability 1386, follow-ups 914, header 667.

## 1. Contradictions

| # | One side | Other side |
|---|---|---|
| 1.1 | constitution.md:90 "**Three owner stops (outcome, owner's time).**" | trace.md:10 "2 Four owner stops … the `Stop` steps of `cards/purpose.md`, `cards/planning.md` (two) and `cards/completion.md`". Cards: planning 2 Stop lines (planning.md:72, :91), completion 1 (completion.md:22) = 3. |
| 1.2 | trace.md:10, :29 cite `cards/purpose.md`, step `covered-already` | `ls cards/` = planning, plan-review, execute, delivery-review, completion, worker. No purpose card; no `covered-already` anywhere in cards/records/rules/preamble/standards/constitution (grep). |
| 1.3 | trace.md:16 cites `cards/planning.md`, `develop-items` | planning.md steps are `shape-items` (:52) and `develop-meaning` (:82); no `develop-items` (grep). |
| 1.4 | trace.md:15, :26, :29 cite "Why not fewer items", "Delivered, before and after", "Existing capabilities checked" | none of the three strings is in cards, records, rules, preamble, standards or constitution (grep). trace.md:15 also cites `records/capability.md, Wanted` — constitution.md's term "Wanted" is in records/items.md and constitution.md, not capability.md (grep "Wanted": records/items.md, constitution.md). |
| 1.5 | planning.md:72 "Stop: when a purpose or an item is new or changed" (approve-intent) | constitution.md:91–94 "The owner approves the intent …, the proposed meaning of a plan, and the completion of each change. When the intent is one small item, the intent and the meaning are approved in one stop." The card gives the combine rule inside `Ask` (planning.md:75–76 "When the intent is one small item and no independent review is needed, ask this together with `approve-meaning`"): the constitution has no "no independent review is needed" condition. |
| 1.6 | plan-review.md:~123 of render (card step 5/6 text) and delivery-review render :72 "Lines in the form the findings rule gives, or "none"" | the delivery-review card prints no Rules section; plan-review prints research, independent-review only. Neither prints `rules/findings.md` (rendered cards, Rules lists in §0). |
| 1.7 | AGENTS.md:189–191 "the five actions (planning, plan review, execute, delivery review, completion) and the worker" | consistent with cards/. But AGENTS.md:204 "`govkit help` shows the action command (`next`, `start`, `open`, `hand`, `status`, `route`)": help lists also `draft`, `items`, `item show/drop`, `follow-up add|set|list|show`, `hand wait`, `help` (help output; bin/govkit.mjs USAGE). |
| 1.8 | AGENTS.md:196–197 standards "(tests, documents, live checks), given when a plan's section for it is filled" | `standardsFor` (bin/lib/inputs.mjs:245–251) returns only `testing` and `documentation`; `live-check` and `testing-guide` are not selected by any code, card, rule or AGENTS text found (grep in bin, cards, rules, records, preamble, AGENTS.md, constitution). docs/placement.md:70 names `standards/live-check.md`. Whether they are reached from another standard: not confirmed. |
| 1.9 | AGENTS.md:198 "`govkit/preamble/`: text every card shares (the default routes)" | preamble has `findings-route.md`, `blocked-route.md`; code adds `blocked` and `findings` routes unless the action names its own (bin/lib/action.mjs ~331–333; framework.mjs:96). Consistent (no contradiction found). |
| 1.10 | AGENTS.md "What is where" :208 "`govkit/audit/`: the inventories of the old kit and the recommendations" | audit/ also holds `final-review-plan.md`, `final-review-known-errors.md` (12 files). |
| 1.11 | records/README table row: "A capability's purpose \| `capabilities/<name>/purpose.md`" (README.md:29) | consistent with `# Capability: <name>` check in items.mjs:93; not checked against disk. |
| 1.12 | AGENTS.md:79–177 (always rules, pasted) vs rules/always.md | text identical to `render --static`; see §4 (duplication, not contradiction). |

## 2. Steps that cannot be followed as written

| # | Where | What |
|---|---|---|
| 2.1 | trace.md:10, :16, :29 | point at nonexistent card `cards/purpose.md` and steps `covered-already`, `develop-items` (see 1.2, 1.3). Not a card step; a checking table (trace.md:5: "No agent loads it"). |
| 2.2 | planning.md:123–127 route `intent approved` | code: `route` refuses it at stage `open` (action.mjs:340 "not-at-intent … the intent is committed with the plan: take plan written; the routes here are plan written, withdrawn, findings, blocked"). Card has no sentence saying the route is available only before `govkit open`. |
| 2.3 | planning.md:119–122 route `plan written` | code refuses it at stage `intent`: "open the change first: govkit open <name> --items <id>". Card step 14 (planning.md:94) says to open with "`govkit open`" but gives no arguments (`--items <id>[,<id>]` per help). |
| 2.4 | planning.md:37–43 step 5 `conduct-research` delegates research | `govkit hand <name> --unit research` requires a draft `research.question.md` with filled entries, else refuses `no-questions` (bin/lib/hand.mjs:researchInputs). Card says "Have each question answered: here, or by a worker"; does not name the draft file. (card text for step 5 only partly re-read — inferred from `Produces`/Records `research › question` line planning.md:109) |
| 2.5 | execute.md:16–18 | "`govkit hand --unit tasks --tasks <n,…>`" omits `<name>`: help usage is `hand <name> --unit … [--tasks <n,…>]`. |
| 2.6 | execute.md:15, plan-review.md:24, delivery-review.md:21, completion.md:19 "Blocked if" | `Blocked if:` texts: execute "a task cannot be done as written" (judgment, no detection); plan-review "an input is missing, or the Meaning has changed since its approval" (the command says whether Meaning changed — plan-review.md:21–22 "The command says whether the Meaning is unchanged since its approval"; "an input is missing" has no stated detection); delivery-review "an evidence entry is missing or its commit is not on the branch" (detection inferred: hand.mjs:112–117 lists Evidence and Diff stat; not traced); completion "a scenario has no evidence, a finding is open, or a requirement an item changes or removes has changed since the item was approved" (code: complete.mjs completionBlocks / planItems `stale`, action.mjs:422–424 refuses non-findings routes with an open finding). |
| 2.7 | planning.md:27 `understand` "With no request, the work starts at `develop-meaning` for items that exist." | step 12 needs "each with its dependencies delivered"; how an agent learns which items exist and are ready: `# Inputs` "Wanted items" (start output lines ~1–78, with readiness from `itemStates`, plan.mjs:305–312). Observed in start simulation; no card sentence names that input. |
| 2.8 | plan-review.md:17–23 "the research entries the plan cites" | plan check: `Research relied on: #<n>` must be ≤ the ledger count (plan.mjs checkPlan). Card does not name the `#<n>` form. |
| 2.9 | completion.md:31 "Take the route `accepted`." | code `accepted()` (complete.mjs:158–) refuses unless last route on the change branch is `delivery-review: passed`; refuses while follow-ups seen in this plan are still `offered` ("tell owner once, then `govkit follow-up set <id> open --owner "<words>"` or dropped"); refuses a dirty worktree. completion.md says only "The command applies the items' requirement changes, merges and publishes". |
| 2.10 | worker.md:25 route "**return** → the calling action" | `worker` is not startable (ACTIONS in bin/lib/paths.mjs excludes it; only `hand` makes a packet). The "calling action" is not a route name `govkit route` accepts (inferred from action.mjs route table). |
| 2.11 | Cost line: `## Cost` block with "budget" printed at execute (action.mjs:212, complete.mjs:46) | reads `Budget` Meaning label (plan.mjs:8); the Meaning templates's unit/format of Budget is not defined in the card (see §5). |

## 3. Trace: text with no clause, clauses with no text

Per trace.md (24 rows). Rows the trace lists vs what exists:

| Clause (constitution.md) | Trace row | Status |
|---|---|---|
| 1 | rules/always.md 1; `authority` line of records/header.md | exists |
| 2 | cards cited incl. nonexistent purpose.md | cards: planning (2), completion (1) exist |
| 3 | rules/findings.md; planning `settle-findings`; plan-ledger approval | exists |
| 4 | plan-ledger evidence, completion | exists (waiver wording not re-read) |
| 5 | `Ask` lines; follow-ups rule "The owner decides, once" | exists |
| 6 | rules/research.md; records/research.md | exists |
| 7 | capability.md Wanted; "Why not fewer items"; plan-review "Meaning sound" | "Why not fewer items" not found; "Meaning sound" is in records/plan-ledger.md (grep) |
| 8 | planning `develop-items`; capability.md Wanted | `develop-items` not found |
| 9 | planning `approve-meaning`, `write-meaning`; plan.md Meaning | exists |
| 10–12 | plan-review, delivery-review cards; plan-ledger | exists |
| 13 | rules/independent-review.md; config/model-roles.yaml | exists; model-roles.yaml refers to `.osgk/`, `openspec/changes/`, "v1/v2", `osgk/` (config/model-roles.yaml:2–5) |
| 14 | execute; worker; planning Notes | exists |
| 15 | always.md 2; "the one commit per route"; records/README | exists |
| 16 | "every card's Records section; the templates" | exists |
| 17 | planning `write-meaning`; completion `accepted` | exists |
| 18 | completion; "Delivered, before and after" in records/plan.md | second part not found |
| **19 Records are safe to keep** | trace.md:27 "nothing yet (owner: no check for now)" | **text only** (constitution.md:192); no card step/rule/code |
| 20 | records/capability.md, Delivered | cards/completion.md:34 "Mutates: the capability's Delivered file" |
| 21 | cards/purpose.md `covered-already`; "Existing capabilities checked" | **cited parts do not exist**; `scope` (planning.md:44) proposes capabilities, code checks `no such capability` (plan.mjs:248) — trace does not cite them |
| 22 | rules/findings.md | exists |
| 23 | always.md 3; follow-ups rule/record | exists |
| 24 | always.md 4 | exists |

Constitution "What the kit does not guarantee" (constitution.md:255–263) and "How guidance is delivered" (:240) are not clauses; not in trace.

Card steps/rules/template fields with **no trace row of their own** (trace.md cites cards at file level or by a few step names only): planning steps `read-context`, `understand`, `plan-research`, `conduct-research`, `scope`, `shape-items`, `shape-requirements`, `order`, `approve-intent`, `write-intent`, `develop-meaning`, `write-tasks` are not named in trace.md (only `settle-findings`, `write-meaning`, `approve-meaning`, `develop-items`(nonexistent), `covered-already`(nonexistent)). Execute/worker/delivery-review/plan-review steps are cited at card level only (trace.md:18–22). Rules cited: always, findings, follow-ups, research, independent-review (all five). Standards (testing, documentation, testing-guide, live-check) and preamble files: no trace row. Templates: records/* cited as a group (trace.md:24 "the templates"). code-only checks (e.g. Meaning labels `Shown to the owner`, `Decisions`, `Measured by`, `Independent review`, `Budget`, `Leaves out`, `Research relied on`, plan.mjs:8) have no trace row; whether they serve a clause: inferred 9/16/7.

## 4. What an agent reads more than once

| Text | Where | Size |
|---|---|---|
| Always-on rules (6 sections) | AGENTS.md:79–177 **and** `rules/always.md` (Applies: always) **and** `render --static` | 99 lines / 4645 chars per copy; AGENTS.md text identical to `--static` output |
| `start planning demo "Add a thing"` (simulated in a clone, /tmp/final-review/scripts/start-planning.txt) | `# Inputs` 1–78 (varies); the card (`# Action` … `# Rules`) lines 79–666 = the same text every time | 666 lines / 28607 chars total; the fixed card part ≈ 588 lines (render planning = 579) |
| Rules in each start | planning prints findings (start lines 471–510), research (511–558), follow-ups (559–619), independent-review (620–666) | 188 lines |
| Records and templates in planning start | start lines 184–427 | 244 lines |
| Follow-up rule text | planning, execute, completion, worker each print `rules/follow-ups.md` | ~48 lines each (planning rules section 188 lines for four rules) |
| Findings rule | planning, execute, worker | per render |
| Research rule | planning, plan-review, worker | per render |
| Constitution | read in full by instruction (AGENTS.md:~10) while cards/rules restate clauses: not measured |
| Open follow-ups list | in every planning `# Inputs` (start lines 22–54 ≈ 33 lines) | |
| Worker packet | `hand.mjs` renders `worker` card with `given:['research']` plus standards: worker render 342 lines | |
| docs/*.md vs code | docs/action-command.md 13282 B, front-half-proposal.md 15643 B (a proposal) | not an agent load; inferred |

AGENTS.md "Changes through govkit", "Direct work" restate parts of always.md 4 (inferred from section names; not diffed).

## 5. Ambiguities

| # | Where | What |
|---|---|---|
| 5.1 | "intent" | constitution.md:91 "the purposes and wanted items a conversation wrote"; planning.md:3–5 "(the intent: capability purposes and wanted items)"; stage name `intent` and route `intent approved` in code; "intent recorded" as route target. Same word for a conversation outcome, a stage and a record state. |
| 5.2 | "meaning" / "protected meaning" | constitution Definitions (lines 25–82) define protected meaning; cards use "Meaning part", "the Meaning lines it realizes" (execute.md), "Meaning" labels fixed in plan.mjs:8 (7 labels); the word is used for a plan section, a label set, and the protected meaning. |
| 5.3 | "wanted item" vs "item" | planning.md uses "wanted items" (:4) and "item" (steps); records/items.md has status `wanted`; code checks `status !== 'wanted'`. |
| 5.4 | Meaning field `Budget` | required non-empty (plan.mjs:8, :415); no unit or format in the card; printed as `budget: <text>` (usage.mjs:66). |
| 5.5 | Task numbers | `Tasks: numbers must run 1, 2, 3…` and block heading `### <n>. <title>` (plan.mjs, hand.mjs:tasksInputs); execute card says "`--tasks <n,…>`" without saying the form of the heading. |
| 5.6 | "Realizes" | must name a Meaning label or a requirement name (plan.mjs checkPlan "Realizes names none of the Meaning labels or requirements"); card says "the Meaning lines it realizes". |
| 5.7 | "small item" (planning.md:75, constitution.md:93 "one small item") | no definition of small. |
| 5.8 | "very small" tasks (execute.md:18 "or do them here when they are very small") | no definition. |
| 5.9 | "in the form the findings rule gives" (delivery-review render :72; plan-review render :123) | points at `rules/findings.md`, which these two cards do not print. |
| 5.10 | "the old kit's action schema" (AGENTS.md:190–191) | not defined in AGENTS.md. |
| 5.11 | "Independent review" | a Meaning line with value `no`/`yes` plus reason (plan.mjs checkPlan), a rule file, a plan-review step `independence-right`, and a `hand --unit` pair; rules/independent-review.md:1 title. |
| 5.12 | "route" | the word means the command argument, the ledger line `route:`, and the target of a step (card Routes section). |
| 5.13 | "Applies: pasted" (rules/*.md:3) vs "Applies: always" (always.md:3) | the two values are not explained in the rule files (always.md:6 explains only always). |

## 6. Per card

| card | steps | owner stops (quote) | routes | records it must write |
|---|---|---|---|---|
| planning | 15 (planning.md:15–100) | `approve-intent` "Stop: when a purpose or an item is new or changed" (:72); `approve-meaning` "Stop: always" (:91) | plan written → plan-review; intent approved → intent recorded (end); withdrawn → withdrawn (end); + default blocked, findings (preamble) | research question, research report, capability purpose, items item, governance-ledger approval, plan meaning, plan-ledger approval, plan tasks (planning.md:108–117; each with `when:`) |
| plan-review | 7 (plan-review.md:17–60) | none | passed → execute; findings → planning (+ blocked) | plan-ledger › plan-review |
| execute | 3 (execute.md:13–29) | none | delivered → delivery-review; findings → planning (+ blocked) | plan-ledger › evidence |
| delivery-review | 5 (delivery-review.md:16–43) | none | passed → completion; findings → planning (+ blocked) | plan-ledger › delivery-review (inferred from `Produces`; Records section lines 45–47) |
| completion | 4 (completion.md:15–35) | `accept` "Stop: always" (:22) | accepted → integrated (end); not accepted → planning; + blocked, findings | plan-ledger › completion; capability › requirements "when: on accepted" (completion.md:37–40) |
| worker | 3 (worker.md:14–23) | none (worker returns to the planning session, always.md 6, :65–76) | return → the calling action | the entry its template asks (research report, evidence, plan-review or delivery-review entry; hand.mjs TEMPLATE) |

Profiles: planning "planner" (planning.md:11–12), execute "executor", worker "worker"; Context: planning "same", worker "either".

## 7. Approval steps

| step | what the card says is shown (quote) | what the command checks |
|---|---|---|
| planning `approve-intent` (planning.md:70–76) | "show each purpose and each item exactly as it will be recorded, the order, and any follow-ups to confirm." Options: "approve and plan now / approve and stop / revise / withdraw" | `checkIntentDrafts` (bin/lib/items.mjs:72–130): drafts that changed require the owner's route (`needs-owner-route`, :86–87) — a non-owner route with a touched draft is refused; purpose must begin `# Capability: <id>`, no placeholder, Purpose fields filled; item: kind `item`, record `items`, status `wanted`, non-empty summary, `authority` empty (command writes it), `route` pending or this route, `validateEntry`, `checkItem` (plan.mjs:235–), dependency cycles (`checkItems`, plan.mjs:296). It does not check that the owner saw anything: the owner route is chosen by the agent (inferred; `--owner "<words>"` on `route`, help). |
| planning `approve-meaning` (:89–93) | "approve the Meaning part exactly as it will be recorded, with the requirements the items add, change or remove beside it." Options: "approve / revise / withdraw" | `checkPlan` (plan.mjs:405–): all 7 Meaning labels non-empty, `Measured by` lines match the items' scenarios one to one, `Independent review` is `no` or `yes`+reason, `Research relied on` is `none` or `#n` within the ledger, Tests and Documentation each a bullet or "none"+reason, tasks numbered 1,2,3, each with Realizes/Do/Proof/Where. |
| completion `accept` (completion.md:20–26) | "show each scenario with its evidence, what only the owner can observe, the requirements as they will read, and any follow-ups to confirm. Ask once." | `start completion` prints Scenarios (with "Measured by"), Evidence, Reviews, Requirement changes (complete.mjs:82–); `accepted()` (complete.mjs:158–): last route `delivery-review: passed`, no follow-up still `offered`, clean worktree; `route` with open finding refused for any route but findings/blocked (action.mjs:422–424). The owner's words are recorded by the agent in `record-answer`. |
| the `--owner "<words>"` flag | help: `route … [--owner "<words>"]`; `item drop <id> --owner "<words>"` | text is recorded; its content is not checked (inferred from usage; not traced). |

## 8. Docs vs code

| claim | location | observation |
|---|---|---|
| "the five actions … and the worker" | AGENTS.md:189 | 6 files in cards/; 5 startable ACTIONS (paths.mjs) |
| help lists six commands | AGENTS.md:204 | help has also draft, items, item, follow-up, help (see 1.7) |
| `bin/govkit` runs "the kit as committed on `main`" | AGENTS.md:214 | file exists at repo root `bin/`; behavior not run |
| "it refuses output that is piped or redirected" | AGENTS.md:204–205 | bin/lib/output-check.mjs:69 "output-cut (retry-safe): this command prints instructions that must reach you whole …" — matches |
| `govkit.yaml`: "the check that completion runs before it merges" | AGENTS.md:215 | govkit.yaml contains one line: `publication: manual` (head -20 of the file) — no check command seen |
| "docs/, tests/, scripts/, .agents/skills/, .github/ … carried over … not yet sorted" | AGENTS.md:216–218 | `.agents/skills` holds openspec-* skills; `.github` not listed in the repo-root listing taken (AGENTS lists it; root listing: AGENTS.md README.md bin capabilities docs govkit govkit.yaml legacy osgk-release osgk-test package.json plans scripts tests) |
| standards "tests, documents, live checks" given by section | AGENTS.md:196 | see 1.8 |
| `check-cards.mjs` | AGENTS.md:199 | run: "6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems" — records dir holds 9 files (README, header + 7 record templates), so "7 records" = templates minus README/header (inferred) |
| docs/placement.md:70 | live check "follows `standards/live-check.md`" | file exists; selection code absent (1.8) |
| docs/hand-over.md | old kit "About 2,800 lines in ten files (`audit/session-guards.md`…)" | audit/ holds 12 files, none counted here; not verified |
| docs/action-command.md:20 | "`govkit open` the plan is a planning session with no branch" | consistent with action.mjs stage `intent`/`open` (inferred) |
| docs/action-command.md:46 | drafts `item.<id>.md`, `purpose.<capability>.md` | code DRAFT_FILE / hand DRAFT names (`research.report.md`, `plan-ledger.evidence.md` …) seen in hand.mjs |
| `README.md` vs AGENTS.md counts | not read | — |

Other: constitution.md:9–12 "draft 11 … not yet approved as final". govkit.mjs `follow-up list` (read-only) shows ≥5 open follow-ups, among them "What the owner is asked to approve should be human-friendly…" and "The planning card's scope step asks for the whole division of a project with no capabilities; the owner wanted only the capabilities the request needs." (planning.md:~46 "For a project with no capabilities yet, propose the whole division first").

## 9. Plain-language check (owner-facing steps)

Owner-facing text: planning steps `understand`, `scope`, `shape-items`, `shape-requirements`, `order`, `approve-intent`, `approve-meaning`; completion `accept`, `record-answer`. plan-review, execute, delivery-review, worker never address the owner (no Ask/Stop). Counting internal terms (meaning, capability, purpose, requirement, scenario, intent, follow-up, evidence, independent review, research; script /tmp/final-review/scripts/w4a-plain.py): planning 28 sentences, 22 hits; completion 7 sentences, 5 hits; others 0. Terms the brief lists as internal: "route" and "ledger" appear in owner-facing text only in `record-answer` (completion.md:28–29 "plan ledger's completion entry", produces `plan-ledger`); "wanted item" and "protected meaning": planning.md:4 (Purpose, "wanted items", not a step), constitution; "ledger" 1 hit.

Ten worst (hits by term count), with location:

| # | hits | sentence | where |
|---|---|---|---|
| 1 | 3 | "For each capability it touches, propose the requirements it adds, changes or removes: a name, one plain sentence, and its scenarios." | planning.md:59–64 `shape-requirements` |
| 2 | 3 | "When the intent is one small item and no independent review is needed, ask this together with `approve-meaning`, as one question." | planning.md:75–76 |
| 3 | 4 | "show each scenario with its evidence, what only the owner can observe, the requirements as they will read, and any follow-ups to confirm." | completion.md:23–25 |
| 4 | 2 | "Draft the purpose of each new capability; the template's fields are the judgments." | planning.md:44–51 `scope` |
| 5 | 2 | "Offer concrete scenarios, the edge cases the research found among them, and ask which are right, wrong or missing." | planning.md `shape-requirements` |
| 6 | 2 | "show each purpose and each item exactly as it will be recorded, the order, and any follow-ups to confirm." | planning.md:73 |
| 7 | 2 | "approve the Meaning part exactly as it will be recorded, with the requirements the items add, change or remove beside it." | planning.md:92–93 |
| 8 | 1 | "With no request, the work starts at `develop-meaning` for items that exist." | planning.md:27–30 `understand` (step label named to the agent, not owner) |
| 9 | 1 | "Propose which capabilities the request touches: existing ones, a new one, or a different division, with one line each on what it covers and leaves out." | planning.md:44 |
| 10 | 1 | "Write the completion entry with the owner's words: the acceptance, or the reasons as findings." | completion.md:27–28 (agent-facing; "findings" is internal) |

Also relayed as option labels to the owner: "approve and plan now / approve and stop / revise / withdraw" (planning.md:71), "approve / revise / withdraw" (:90), "accepted / not accepted" (completion.md:21). Selection of "sentences an agent must relay" is mine: the cards never mark which sentences are relayed (inferred).
