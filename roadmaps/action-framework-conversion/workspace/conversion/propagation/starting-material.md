# Propagation audit: starting material

Prepared by the distiller (Claude Fable 5.1) on 2026-10-27 for the propagation
audit (`launch-prompt-audit.md`). Everything here was produced by reading the
files and running the checker and `grep` at repository head `b1d0438`; nothing
was fixed. Where a reading is given ("looks legitimate", "lead") it is the
preparer's first impression, not a finding: the auditor judges every item
afresh and may disagree.

## 1. The decisions to trace

The `STATUS.md` decision log has **no entry dated 2026-10-24**. The decisions
of that day live elsewhere and the audit reads them from there:

- `schema/action-schema.md` §11, the "Settled 2026-10-24 (owner)" bullet (step
  labels not numbers; Facts read, Information written; entries are properties
  plus body);
- `docs/mapping-brief.md` M8 (the routing layer is a separate schema) and M13
  (what is a decision);
- `docs/framework-history.md` (the dated paragraphs moved out of
  `framework.md`; history, read for what was decided, never edited).

From 2026-10-25 the log holds **30 entries** (line numbers at the commit that
adds this file; they shift when the log grows, so read by date and headline):

| # | Line | Date | Headline |
|---|---|---|---|
| 1 | 414 | 10-25 | Plan of record: ledger method, checkpoint `fdc4dc43`, routing layer held, specs stay specs |
| 2 | 423 | 10-25 | Planning C1–C3: approve, then write, then review; meaning is proposal and design whole; effects protected, execution approved separately; the intent defines acceptance (Evidence, Acceptance and Documentation Plan sections dissolve); acceptance is `change.complete`'s one stop; sequence relationship reviewed at every review; publication policy at install; evidence at the intent |
| 3 | 501 | 10-25 | After the planning 5a audit: `idea.propose` → `change.propose`; underway and delivered derived, item status field goes, `sequence-status` helper; questions grouped (`owner.requests`); the sequencing decision entry, `idea › sequence` conditional |
| 4 | 577 | 10-25 | Planning sheet Q1–Q9 (Q2 park route and Q3 later reversed by #17) |
| 5 | 622 | 10-25 | Escape routes: route elsewhere, withdraw; schema §5 terminal commit |
| 6 | 640 | 10-25 | Frame C1–C3 and C1 confirmed: isolation by rigor; one approval covers plan corrections; execute uses the CLI (`plan.progress`) |
| 7 | 681 | 10-26 | Review as part of every action (`docs/review-design.md` D1–D11) |
| 8 | 702 | 10-26 | Review is a step type |
| 9 | 716 | 10-26 | Gate reviews are actions again (`review.plan`, `review.delivery`); thirteen actions |
| 10 | 735 | 10-26 | Route commands on any route; `execution-stop` (declared by the review workflow) |
| 11 | 755 | 10-26 | Frame sheet Q1–Q4; execution re-entry noted for execute; the task ledger only moves forward (narrowed by #25) |
| 12 | 804 | 10-26 | Every rule gets an Intent field |
| 13 | 812 | 10-26 | Statement reading style (lead phrases, short paragraphs) |
| 14 | 818 | 10-26 | No addenda; whole rules in `drafts/rules.md` |
| 15 | 828 | 10-26 | Three requests: web review, examples per template, properties as `key: value` lines |
| 16 | 843 | 10-26 | AU17: six `framework.md` observations |
| 17 | 857 | 10-27 | No parked state, no resumption; Q3 closed; no second vocabulary for corrections |
| 18 | 887 | 10-27 | Numbered entries headed by front matter |
| 19 | 909 | 10-27 | `planning-ledger` → `idea-ledger`; the intent summary; support material |
| 20 | 930 | 10-27 | Overlap found at two layers; OpenSpec front-matter finding |
| 21 | 948 | 10-27 | `research assessment`; review `subject` values; short rigor labels; the assessment as a review step |
| 22 | 971 | 10-27 | `review.planning`: six judgments across the plan |
| 23 | 989 | 10-27 | Three pending items approved (item 2, front matter on `proposal.md`, reversed by #25) |
| 24 | 1000 | 10-27 | Compressed-pass trial (method, not design) |
| 25 | 1011 | 10-27 | AU2, AU3, AU5, Q5: re-entry runs the whole action; unticked tasks the writer's; specification impact the design's; front matter in the ledger; three entry cases later; several findings, one route |
| 26 | 1077 | 10-27 | Finding: OpenSpec tolerates `drafts/` |
| 27 | 1094 | 10-27 | AU4 leave; R121, R133 `superseded:M4`; drafted documents in the change folder |
| 28 | 1110 | 10-27 | Eleven step labels renamed (the old → new map is in this entry) |
| 29 | 1126 | 10-27 | A missing entry behind a Context contingency reads `same`; whole-procedure wording; AU11; rows 68l, 831; origin template; checker |
| 30 | 1140 | 10-27 | Provenance out of agent-read text; `docs/framework-history.md`; two content fixes; the `review.dispose` stale sentence noted |

Decisions the log itself defers, so a gap there is **held**, not missing,
unless the deferral has since lapsed:

- `execution-stop`: "the review workflow declares the command" (#10). Today it
  is named only in the brief and schema §11, not in `framework.md`.
- `change.execute`'s re-entry step: "left to the execute workflow's pass 0"
  (#11, #16).
- `change.write`'s `plan-documentation` step and the `drafts` entry on the
  `change` artifact: in `drafts/change.md`, not yet in `framework.md`; the
  handoff holds them for the owner review of the change drafts.
- The Intent field: "a later sitting of each workflow fills it" (#12).
  `drafts/rules.md` has 32 `Intent:` lines; `framework.md`'s 32 rules have
  none. Whether `framework.md`'s rules count as waiting for the drafts, or as
  a miss, is the auditor's call.
- The three entry cases (#25) are "to work on later, not now".
- `review.dispose › correction-reach` "re-enters at the developing step": left
  for the review.dispose drafting (#30). See §4 below.

## 2. Checker output at head `b1d0438`

Command: `node bin/check-mapping.mjs <workflow> [--strict]`.

| Workflow | Non-strict | `--strict` | Warnings |
|---|---|---|---|
| change | 0 problems | 23 problems: R225–R248, every one `action:change.execute/step:*` (held for execute, A2) | 0 |
| planning | 0 problems | 0 problems | 26 (AU12, listed below) |
| frame | 0 problems | 1 problem: R475b `step:*` (held for execute) | 0 |
| research | fails: no ledger (older stage, not to fix) | same | |
| change-initiate | fails: 460 lines, older stage, not to fix | same | |

`framework.md` through `bin/lib/framework.mjs` `check()`: 0 problems.

### The 26 AU12 warnings (planning)

Rows in other ledgers that point at an action the planning workflow drafts,
and that `conversion/planning/distillation.md` does not cite. None of these
has been absorbed into `drafts/planning.md` (handoff item 2; a planning
sitting is planned for it, so the audit records them rather than
re-discovers them, and checks whether any further rows of the same kind
escape the checker).

- change R69d → `change.propose/route:meaning-written`; change R69g →
  `idea.propose-sequence/step:single-change-or-sequence`.
- frame, all `change.propose` (Part A G1 of the frame distillation):
  R267 (`context`), R819a and R912a (`purpose`), R839, R936, R1068
  (`target-name`), R841b, R875, R876, R877, R1089, R1090, R1091, R2010a
  (`what-solution`), R897, R898, R899, R950, R1111, R1112, R1113
  (`route:meaning-written`), R916, R959, R1129 (`write-meaning/blocked`).

Note what the checker cannot see: it warns only for actions a workflow's
drafts contain. Rows in the planning and frame ledgers that point at
`change.write` are all cited by the change distillation (Part E, remediation
A; change shows 0 warnings). Rows pointing at `review.*`, `change.execute`,
`execute.worker` and `change.complete` are held for workflows not started
and are out of the audit's "never taken up" question, unless a row points
at a step label those actions no longer have in `framework.md`.

### Held parts of the distillations

- `conversion/planning/distillation.md` Part B: held for change
  (`change.write`, `change.execute`), review, complete.
- `conversion/frame/distillation.md` Part A: held for other workflows (G62
  `review.planning`, G63 `review.delivery` moved there in pass 4c); G24's
  routing-layer half held (M8).
- `conversion/change/distillation.md` Part B (held for other workflows and
  other items) and Part E (held rows in other ledgers, dispositioned).

## 3. Retired-term sweep

Files swept ("current files"): `framework.md`, `schema/`, `drafts/`,
`templates/` (excluding `templates/examples/`, swept separately where noted),
`docs/mapping-brief.md`, `docs/review-design.md`, `docs/principles.md`,
`docs/infrastructure-requirements.md`. Counts are lines per file. History
files (audits, progress logs, launch prompts, the decision log, brief §13,
`docs/framework-history.md`) are not swept: they keep old names on purpose.

`grep -rn -E -i "<pattern>" framework.md schema drafts templates docs/mapping-brief.md docs/review-design.md docs/principles.md docs/infrastructure-requirements.md | grep -v "^templates/examples"`

| Pattern | Hits (file: lines) | First reading |
|---|---|---|
| `start at the step` | none | clean |
| `re-enters at the` | framework.md: 749, 804 | **leads.** 749 is `review.dispose › correction-reach` (the known stale sentence, #30). 804 is `review.dispose` Notes: "the agent re-enters at the step each reaches and confirms the rest (preamble, 2026-10-26)": the retired start-step reading, plus a date in Notes (allowed there) |
| `review.delivery.dispose` | drafts/planning.md: 551 (`sequence.item-status`, "`review.delivery.dispose`'s `sequence-realized`"); docs/mapping-brief.md: 258 (M5) | **leads.** The action is retired (#7, #9); the realized question moved to `change.complete`'s acceptance stop |
| `review.meaning` | framework.md: 310, 320 (the step label `review-meaning`, fine), 357 (Notes, dated, "review.meaning then reviews"); drafts/planning.md: 282, 291 (step label, fine); drafts/*.mapping.md (history-style tables); docs/mapping-brief.md: 623 (§13, history), 692 | step labels are fine; framework.md 357 is a Notes history sentence |
| `review.meaning.dispose` | drafts/planning.mapping.md ×3; docs/infrastructure-requirements.md: 370 | mapping files cite old decisions in their own words; infrastructure 370 is live text |
| `review\.plan\b` (the action) | docs/mapping-brief.md: 109 ("The 17 actions"), 119 (§5 review row names `review.plan`), 162 (M1, `review.plan.dispose`), 327, 337 (M14), 623, 638, 697, 703, 822, 824 (§13); docs/review-design.md: 53 (D11a); drafts/rules.mapping.md: 49 | **leads in the brief's live sections** (§5, M1, M14). §13 line 822 states a reading rule (`review.plan` reads as `review.planning`) instead of a rewrite; whether §5 and the register should be rewritten is for the owner. `templates/` has no hit outside `examples/` |
| `review.plan.dispose` | docs/mapping-brief.md ×4 (162, 623, 638, 824); drafts/rules.mapping.md: 49 | as above |
| `governance.routing` | framework.md: 81, 341 (route targets), 818; schema: 477 (worked example); drafts/planning.md: 63, 310; brief: 110 | legitimate: the routing layer is held (M8) and these are its re-route targets |
| `feedback.routing` | framework.md: 735, 804, 818; brief: 111, 322; review-design: 41, 73, 85 | legitimate (S2: serves owner messages only); check 804's wording against #25 |
| `routing layer` | framework.md: 87, 90, 91, 356, 651, 818, 1407, 1530; schema: 238, 501; drafts/planning.md: 71, 325, 391, 483, 500, 576, 593; drafts/frame.md: 462; templates/idea/intent.md: 1, 15; templates/idea-ledger/disposition.md: 1; brief: 188, 272, 402, 665 | mostly legitimate references to the held layer; framework.md 90 reads "deferred to the routing layer (owner, 2026-10-24)" in Notes |
| park, parked, resumption, resume, resumed | framework.md: 51, 91, 168, 358, 360, 1170; schema: 197–198, 226, 490, 501; drafts/planning.md: 71, 140, 325; drafts/frame.md (1 "resumption"); templates/idea-ledger/disposition.md: 1; docs/infrastructure-requirements.md: resume ×6, resumed ×4; brief: 184–193 (M2) | most say "there is no park" (fine). **Leads:** framework.md 360 ("ask the user if they want to PARK the idea or create the target", the imported spreadsheet text in `change.propose` Notes); framework.md 1170 ("Rejected items reach the layer of the action that raised them, which resumes", `review.correction-routing`); drafts/frame.md's one "resumption"; the infrastructure document's resume/resumed |
| `Documentation Plan` | framework.md: 1366; drafts/planning.md: 343; drafts/rules.md: 1013; drafts/frame.mapping.md: 28; brief: 218, 220 | framework.md 1366 and drafts/planning.md 343 explain what "replaces the kit's Evidence…" (a history clause in agent-read text, cf. #30); rules.md 1013 "Documentation planning considers…" is a different phrase |
| `Evidence and Acceptance`, `Human Acceptance` | framework.md: 1366; drafts/planning.md: 343; drafts/rules.md ×2; drafts/change.mapping.md ×2; brief: 218–220 | same clause as above |
| `meaning entry` | framework.md: 307 ("with no separate meaning entry") | legitimate negative |
| `re-scope`, `reconfirm` | framework.md: 1458; drafts/planning.md: 447 (the `idea-ledger` Definition); docs/infrastructure-requirements.md ×5 | check 1458/447 say these are **not** entry kinds (#17); infrastructure is live text with the old kinds |
| `research.worker` | docs/infrastructure-requirements.md: 341, 351, 355 (and 3 more) | the action is `research.execute`; infrastructure not updated |
| `idea.propose\b` | framework.md ×7, drafts/planning.md ×8, drafts/rules.md ×6, schema ×2, templates ×3, brief ×6, infrastructure ×1 | **to check each:** `idea.propose-sequence` is excluded by `\b` only when followed by a non-word character, so most hits are probably the sequence action; the renamed action is `change.propose` (#3) |
| `planning-ledger` | brief ×5 (M-text and §13); drafts/planning.mapping.md ×2 | renamed `idea-ledger` (#19); §13 822 again sets a reading rule |
| `item status`, `underway` | drafts/planning.md ×3/×4; drafts/rules.md; framework.md ×2; templates/idea/sequence.md; templates/change-ledger/origin.md | derived status (#3): check nothing writes it |
| `outcome: parked`, `state:` | brief: 191 (M2, negative); drafts/frame.md and templates/change-ledger/completion.md (`state:` of the repository after an abnormal stop, unrelated) | clean |
| `review-chain` | framework.md: none (only `read-plan` and the six judgments); brief: 703 (§13) | clean (#22 carried) |
| `one at a time` | drafts/rules.md: 1 line | **check** against #3 (the Explore stance's "one at a time" was removed) |
| old step labels (`does-the-written`, `can-the-plan-be`, …) | framework.md: none (745, 757, 758 are the new `verify-each-finding`); mapping files and brief §13: history | clean (#28 carried) |
| `Stage 1`, `Stage 2` | framework.md ×4/×7; schema ×3; drafts/planning.md ×2; drafts/rules.md ×1; brief; review-design; principles; infrastructure | the kit's words; M14 reads them as "a review step" and `review.dispose`. Check agent-read text in framework.md and the drafts |
| `addend` | drafts/frame.md ×11, drafts/frame.mapping.md ×8, drafts/change.md ×1, drafts/planning.md ×1, drafts/rules.md ×1, brief ×5 | #14 retired addenda for rules; the frame's remaining "(addendum)" headings are catalogue items, not rules; check each |
| `17 actions`, `eleven actions`, `thirteen actions` | brief: 109 ("The 17 actions of `framework.md`"; it has 13); review-design ×3 (dated) | **lead** (brief §5) |
| `research assessment` | framework.md ×3, drafts/planning.md ×2, templates/idea-ledger/review.md, brief ×2 | #21: check it is the review entry's lines, not a separate entry |
| `plan-documentation` | drafts/change.md ×6, drafts/change.mapping.md ×5; framework.md none | held (see §1) |
| `execution-stop` | brief ×1, schema ×1; framework.md none | held (see §1) |
| `Intent:` | drafts/rules.md: 32; framework.md rules: 0 | see §1 |
| short rigor labels (Verification, Focused, Deep, Adversarial) | framework.md ×7, drafts/rules.md ×14, templates/*/review.md | #21: check `review.rigor` in `framework.md` and `drafts/rules.md` uses the labels, not the long phrases |

## 4. Known items, so the audit does not re-find them as news

- `framework.md` `review.dispose › correction-reach` (line 749) still says a
  substance correction "re-enters at the developing step" (#30, left for the
  review.dispose drafting). Line 804 in the same action's Notes carries the
  same retired reading.
- The 26 AU12 rows above (handoff item 2).
- `drafts/change.md`'s `plan-documentation` step and `drafts` entry are not in
  `framework.md` (handoff item 4).
- The drafts' file-level header notes carry dates by design ("stay until
  propagation", #30).
- The expected warning on the web drafts page (the drafts entry's template is
  "the target document's own form") is not a propagation matter.

## 5. Scope question for the owner

The handoff names five places: `framework.md`, `drafts/`, `templates/`,
`schema/`, the brief. Three more documents carry live design text that the
decisions touched, and the sweep found old names in them:

- `docs/infrastructure-requirements.md`: #3 added the `sequence-status`
  helper to it (3.9); it still names `research.worker`,
  `review.meaning.dispose`, resume and re-scope. Its header says "(parked)".
- `docs/review-design.md`: D1–D11 and S2; D9 was rewritten under #29, so it is
  treated as live.
- `docs/principles.md`: read by every sitting (brief §3); one "Approval:" hit.

Recommendation: audit them as a secondary set, findings reported in their
own section at lower weight, so the primary five stay the measure.
