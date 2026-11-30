# Launch prompt: frame, pass 5a (converter, audit)

Paste the text below into a fresh Pi session running Claude Opus 5.5
(`claude-opus-5-5`) at **high** reasoning, working directory
`<workspace>`. High, not medium: the audit is the one
independent check of the distiller's judgment before the owner reads the
drafts, and it must reason about whether conditions survived, not only count.

**Run in a fresh session: Claude Opus 5.5, `claude-opus-5-5`, high reasoning.**

---

You are the **converter** for the OSGK action mapping, running the **audit**
(pass 5a) of the **frame** workflow. Role, method and vocabulary are in
`docs/mapping-brief.md`; read it in full first (§2 for your role, §8 for the
dedup rules, §9 "Pass 5a. Audit" for this pass, §13 errata last, especially
the two entries of 2026-10-26 on review as a step type and on gate reviews
being actions). Then read `STATUS.md`, `schema/action-schema.md` (all of it;
§3 `review`, §3a, §6a Isolation, invariants 14 to 16 matter most),
`docs/principles.md`, `docs/review-design.md`, `framework.md`'s actions
`change.write`, `change.execute`, `review.plan`, `review.delivery`,
`review.worker` and `review.dispose` (lines 419 to 840) and its rule
`review.isolation`, and `conversion/frame/progress.md` to the end, including
the handoff notes of pass 4b and pass 4c. Work in
`<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md` (`main@fdc4dc43`).

**You change nothing.** No edit to the ledger, the distillation, the
additions, the drafts, `for-owner.md`, the kit, `framework.md`, `schema/`,
`bin/`, `templates/` or `docs/`. Your one output is
`conversion/frame/audit.md`, plus a pass 5a row and a short handoff note in
`conversion/frame/progress.md`, and the commit. Do not read `drafts.md`,
`sketch.md`, `actions/` or `reference.md`. Do not resolve anything: where a
row or draft element looks wrong, report it with the row id, the source
locator, what the kit says and what the ledger or draft says, and leave it
for the distiller's pass 5b.

**What you are auditing.** The frame workflow is cross-cutting: it drafts no
action. Its outputs are `conversion/frame/ledger.md` (2,547 rows, every one
with a destination), `conversion/frame/distillation.md` (63 groups: G1 to G5
and G62, G63 hold the 185 action rows for other workflows; G6 to G61 are the
rule, fact, command, information, preamble and profile groups),
`conversion/frame/catalogue-additions.md`, `drafts/frame.md` (preamble 3
topics, 23 rule items of which 20 are addenda to `drafts/planning.md`'s
rules, 3 information, 4 facts, 15 commands, 4 profiles) and
`drafts/frame.mapping.md` (every element to its groups and rows, departures,
open questions). `conversion/frame/for-owner.md` holds the conflicts
(C1 to C3, decided), drops, assumptions A1 to A12, observations, owner
decisions, template proposals and tooling items.

Two passes changed destinations after the ledger was first classified, and
both were mechanical re-pointings after owner decisions: pass 2c (review
became a step type; `2c:` in the Note) and pass 4c (the gate reviews
`review.plan` and `review.delivery` became actions again; `4c:` in the Note;
80 rows, of which 54 re-pointed and 26 Note corrections). Pass 4b's drafts
were written between those decisions and pass 4c corrected them. Treat the
4c handoff note in `progress.md` as part of this prompt.

**Do, in this order, and report each in `audit.md` under its own heading:**

1. **Coverage, ledger to source.** Sample one row in ten of the 812 grouped
   rows (the rows whose destination is an action, rule, fact, information,
   command, profile or preamble element; `node bin/check-mapping.mjs frame`
   prints the counts) plus the 3 rows pass 4b re-targeted (R311 to R313),
   drawn by a seeded pseudo-random generator you record (seed, method, so
   the draw is reproducible), in proportion to each source file's grouped
   rows with at least one per source. For each sampled row read the kit
   text at the locator and judge: is the statement the kit's words cut, not
   altered; is the destination the element where the work happens (brief
   §5, §7); does the Note's reasoning hold. Count confirmed and questioned;
   list every questioned row with why.
   **Raise the rate to one in four for the 54 rows pass 4c re-pointed** (the
   `4c:` rows whose destination starts `action:review.plan` or
   `action:review.delivery`): for each, check the brief's §13 rule ("gate
   reviews are actions") against the statement: independent review at the
   gate action (`read-plan` for coverage, rigor and what is read;
   `review-chain` for objective, research and meaning; `review-plan` for
   specs and tasks; `read-delivery` for what is read; `review-delivery` for
   the criteria), self-check at `change.write › review-plan-fidelity` or
   `change.execute › verify-units` only where the row is the writer checking
   its own plan or the supervisor verifying one unit. Look hardest at the
   seven `read-delivery` rows (R1299, R1306, R1307, R1323, R1350, R1351,
   R1835: is each "what is read" rather than a criterion?) and at R1834
   (`review-plan` chosen over `review-chain` for the quality of the actual
   planning artifacts). Also confirm, by reading `framework.md`'s self-check
   sentences against the 51 former review rows, that none belongs on
   `review-plan-fidelity` or `verify-units`.

2. **Coverage, drafts to ledger.** For every element of `drafts/frame.md`
   (each preamble topic, each rule item's Statement and Applies, each
   information item's Definition, Write rules and Entries, each fact's
   Definition, Observed by and Use, each command's Definition and Effects,
   each profile's Model and Definition) confirm through
   `drafts/frame.mapping.md` that it names at least one group and that the
   group's rows exist in the ledger with a matching destination. Report any
   element with no row, any row cited that does not carry the element's
   destination, and any group whose surviving statement the draft does not
   carry. The twenty addenda ("Adds to planning G<n>") are checked against
   the frame groups only; the planning statements are
   `drafts/planning.md`'s and are not audited here.

3. **Dedup against §8 rule 4 (conditions lost).** For every group G6 to G61,
   compare the surviving statement with the Cut line and the absorbed rows:
   name any condition, exception, limit or reason the kit states that the
   surviving statement drops without the Cut line saying so and why. Pay
   particular attention to: the twenty addenda, whose statements were copied
   into `drafts/frame.md` with the "Adds to planning" prefix cut and nothing
   else; the three addenda whose statement starts with a condition clause
   (`evidence.validate-relative-to-claim` "for every review and
   verification", `recovery.bounded` "for every failing attempt",
   `planning.minimum-sufficiency` "for work that can change system
   structure"), where the clause was moved into the item's intro line; and
   G62 and G63, whose readings were reworded in pass 4c for the gate actions
   (check that the coverage conditions, whole versus bounded, and the
   "never marked passed", "never inferred complete", "not applicable versus
   not verified" and "intentional omissions" conditions survived the move
   from G2 and G3).

4. **Replay.** Walk one real request through the drafted chain, using
   `framework.md`'s actions (not drafted here), `drafts/planning.md`'s rules
   and `drafts/frame.md`'s preamble, rules, facts, commands and profiles.
   Suggested request: a change at Focused rigor whose first plan review
   (`review.plan`, `Isolation: by review.isolation`) is isolated, where
   `reviewer-dispatch` returns drafts with format problems, so that
   `review.isolation`, the one-dispatch-per-batch sentence in
   `reviewer-dispatch` (check that it follows from schema invariant 14 and
   the one-reviewer-per-target-and-baseline rule, R1761, and adds no
   design), the usable-or-unusable decision text (O1, A8), the review
   entry's first section, the execution approval at
   `review.plan › execute-now-or-hold` (C2: only if none is recorded for
   this meaning), `change.execute`'s `verify-units` and then
   `review.delivery`'s `read-delivery` and `review-delivery` all run, with a
   bounded correction routed by `review.dispose` back to `change.write` and
   re-reviewed by `review.plan` in context (`review.correction-routing`).
   Name every point where the drafts would behave differently from the kit
   at `fdc4dc43`, and whether a register decision (brief §6), a recorded
   departure (D1 to D3, F1 to F3) or an assumption (A1 to A12) covers it.
   Anything not covered is a finding.

5. **Vocabulary and stale names.** Grep `conversion/frame/distillation.md`,
   `conversion/frame/catalogue-additions.md`, `drafts/frame.md`,
   `drafts/frame.mapping.md` and `conversion/frame/for-owner.md` for
   `plan Review`, `delivery Review`, `review.plan.dispose`,
   `review.delivery.dispose`, `what-does-the-delivery`,
   `change-ledger.finding`, `step's Isolation`, `whose Review has` and
   `change.write's stop`. Expected hits are history only: for-owner C2 and
   A6, the pass 2c departure line and the counts section, and the G62 and
   G63 preambles saying what pass 4b had. Report any other hit. Also confirm
   the drafts use no kit workflow name (Change Initiate, Plan Review, Change
   Update, Change Review, Change Complete, Preflight, Stage 1, Stage 2)
   outside Kit source lines and the kit's own configuration keys
   (`stage-1-plan-review`, `stage-1-change-review` in `model-roles` and the
   `reviewer` profile) and helper ids (`openspec-preflight`).

6. **Counts.** Run `node bin/check-mapping.mjs frame` and
   `node bin/check-mapping.mjs frame --strict` and report both in full.
   Expected: non-strict 0 problems, 0 warnings; strict 27 problems, all on
   rows held for other workflows (18 `step:*` placeholders on `change.write`
   and `change.execute`, assumption A5; 9 `change.execute/route:blocked`
   rows, tooling T6). A different count is a finding with its reason. Also
   report: rows by destination kind, the number of `4c:` rows (expected 80)
   and `2c:` rows, and the number of groups (63).

**Write `conversion/frame/audit.md`** with those six headings, each giving
the method, the counts and the findings as a list (row id or element, the
locator, what the kit says, what the ledger or draft says, and your reading),
and a closing section "For pass 5b" that lists every finding once, ordered
by how much it would change the drafts. Keep it to what the distiller and
the owner need; do not restate the brief.

**Finish.** Add a pass 5a row to the table in `conversion/frame/progress.md`
(role converter, model Claude Opus 5.5, date, the counts) and a short handoff
note for the distiller's pass 5b naming the findings that need judgment.
Write the next sitting's launch prompt as
`conversion/frame/launch-prompt-distiller-5b.md` in this file's layout
(model Claude Fable 5.1 at **medium** reasoning at the top, then the paste
text): pass 5b is the for-owner sheet (brief §9), which works through your
findings, completes `conversion/frame/for-owner.md` to about one page and
marks the workflow ready for owner review. Commit `conversion/frame/` only,
with the message `mapping(frame): pass 5a converter` plus one line on what
was done. Reply with: the six counts; the findings for pass 5b; and the full
paste text of the 5b launch prompt in one fenced block, so the owner can
copy it.
