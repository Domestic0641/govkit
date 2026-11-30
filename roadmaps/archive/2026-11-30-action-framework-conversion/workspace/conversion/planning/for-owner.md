# For the owner: planning

Distiller, pass 5b, 2026-10-25. Read with `drafts/planning.md` (the five actions, 28 rules, 13 catalogue items) and `drafts/planning.mapping.md` (every element to its rows). Decide from this sheet; the ledger is evidence, not reading. Everything you decided on 2026-10-25 is already applied; what still needs you is under **Open questions**.

## Conflicts (all decided 2026-10-25, applied)

- **C1. Effect envelope and plan-only.** Decided: the envelope is approved with the meaning at `change.propose`; execution is approved once, separately, at `review.plan.dispose` (execute now, or hold). Applied: the envelope is in the design's write rules and the approve step's Ask; the planning drafts have no execute stop.
- **C2. Completion and the sequence.** Decided: the sequence relationship is reviewed at every review; dispose actions route corrections to `idea.propose-sequence`; realization is your disposition at the last item's `review.delivery.dispose`. After the 5a audit: completion writes nothing to the sequence; "delivered" is derived from the completion entry.
- **C3. Publication policy.** Decided: set at kit install, managed mechanically (M16); no action asks.
- **After the 5a audit** (also applied): `idea.propose` → `change.propose`; item status derived, with the `sequence-status` helper as your condition; `owner.requests` in your wording, the stance's one-at-a-time cut; a single change writes a `sequencing decision` ledger entry and `idea › sequence` is conditional.

## Drops and superseded rows you might want back

- **Feature/bug kind and likely owner of an idea** (R706, R1039, R1042, dropped). Served the kit's packet directory. Restore as an intent property if you want portfolio views by kind; otherwise leave out. *Decided (owner, 2026-11-02, A3): left out.*
- **"Proposed" item status.** The kit's snapshot label has no derived counterpart (an item with a change is underway, otherwise not started). Recommend leaving it out: the sequencing rationale and dependencies say what "proposed" meant. *Decided (owner, 2026-11-02, A3): left out.*
- **Recommendation and alternatives for a parked idea** (R196, partial). A parked idea carries objective, evidence, limits, value, boundaries and open points; the recommendation is developed at `change.propose` when pursued (M2). Recommend keeping the drop; a parked recommendation goes stale.
- **Automatic Execute after a stable plan review** (R518, R525c, superseded by C1). You chose the separate stop; the kit's single confirmation would save one stop per change. Nothing to do unless you reconsider C1.
- **Same-context rewrite before confirmation and External Advisory** (76 rows, M7). Dropped by your 2026-10-18 and 10-22 decisions; listed for completeness only.

## Departures still standing

From the kit:
- **D1.** No recommendation for a parked idea (above).
- **D3.** `evidence.experiments` links to the kit's experiment-readiness specification and summarizes its safeguards instead of restating it. Reason: the specification itself requires linking; restating would make two owners of one method.
- **D4.** A research artifact exists although the kit's evidence contract forbids requiring one (R1096). Reason: your design of 2026-10-19/24; decisions still live in the entry that owns them.

From the framework's current shape (recommendations; you author `framework.md`):
- **F1.** `idea.research` reaches research.execute through a delegate step and waits; the research loop is inside the action and the plan is its Record. Reason: a return route's caller is a delegate step (schema §3, §6) and your 2026-10-21 decision says the planner's session waits.
- **F2.** Withdrawn 2026-10-25 (Q1): no backward route from `idea.research`.
- **F3.** The research-plan stop moves from `research-needed` to `plan-questions`, where the plan exists; the condition (significant cost or time) is unchanged.
- **F4.** Five mechanical step labels renamed (`research-needed`, `plan-questions`, `conduct-where`, `assess`, `what-is-established`).
- **F5.** `check-objective` and `write-intent` are richer than the framework's: the quality pass carries the kit's conditions and the write step the fidelity check, because no review covers the intent.
- **F6.** `write-meaning` is blocked when a change folder of the approved name exists (the kit's target-creation refusal as a blocked cause).
- Part 1 created none. D2 is closed. The derived status needs no departure: the kit's "Complete MAY set Done" is permissive.

## Assumptions

- **A2.** The kit's same-context quality pass survives as `check-objective` (and `check-solution`); its stop is used only when a finding changes what is presented for approval.
- **A3.** `tool:role-separation`: the tool enforces that a planning commit contains only the action's Records and route writes, so "the planner never implements" needs no agent text. If not enforced, 38 `tool:` rows move to `owner.authority`.
- **A4, A5.** The helpers `admission`, `project-context`, `openspec-show`, `plan-readiness`, `sequence-status` and the facts `project.*`, `sequence.item-status` are declared here; the frame workflow may re-home them. `command:change.write` is declared only as far as planning sources describe it.
- **A6.** Adoption, partial use and "taken on elsewhere" are merges and belong to the routing layer (M8).
- **A7, A8.** Planning ahead of an unmet prerequisite needs your planning-only authority naming it; fidelity duties sit on `write-intent` (no review) and on the Stage 1 fidelity finding (sequence, proposal, design).
- **A9–A12** (pass 4a). The `change` item drafts proposal and design only; entry content lives in the item's Write rules; the planner's Model is "not set"; two helpers' Effects read "read-only" by inference.
- **A13–A16** (pass 4b). F1, F2, F3 as above; `Applies` chosen by length and moment of use (Q5); rows R1174–R1203 carry `decision:M<n>` for elements that come from decisions, with the `STATUS.md` date in the Note.
- A1 is withdrawn (your `owner.requests` wording).

## Open questions: all decided 2026-10-25 (STATUS.md decision log), applied

- **Q1.** No re-route from `idea.research` to `idea.intent`. The assessment records "objective in question", the research completes, `change.propose` raises it with the owner, and the decision to revise reaches `idea.intent` through `review.meaning.dispose`, which routes every correction as far back as it reaches. Recorded as the distiller's reading of the owner's message ("the reroute should come via a review action, likely as part of propose meaning"); the owner may correct it.
- **Q2.** `idea.research` parks: at the unproductive stop the owner chooses another round, proceed on the evidence at hand, or park.
- **Q3.** `change.propose` creates the change folder only on "start now". On park the disposition carries the approved meaning and the target name; the meaning is re-approved on resumption. Bends "approve, then write" for the park case, by the owner's choice.
- **Q4.** Schema: a terminal route commits the records whose producing step ran; conditional records are accepted.
- **Q5.** `Applies` values as drafted.
- **Q6.** The experiment plan is split: meaning in the design, readiness work in the tasks (`change.write`).
- **Q7.** A report's outcome applies to answered reports only.
- **Q8.** `conduct-where` kept.
- **Q9.** Dispositions parked, withdrawn, became, absorbed, realized; resumed its own entry; the disposition template corrected (records never move).

- **Escape routes** (owner, 2026-10-25, after Q1–Q9). At both approval stops the owner may abort before anything is written: "route elsewhere" at `idea.intent` and `change.propose` (overlap with an existing target; a re-route to the routing layer), and "withdraw" at `change.propose` (the objective or its solutions unjustified; a withdrawn disposition, no change folder). No withdraw at `idea.intent` (owner, same day): nothing exists yet to withdraw.

Nothing in this sheet now waits on the owner. Departure F2 is withdrawn (Q1).

## Tooling (for `bin/`, which this work does not edit)

- **T1.** The checker cannot parse `information:<record>.<entry>`; entries are named in Notes instead.
- **T2.** In `--strict`, a step label on an action outside this workflow must exist in `framework.md`; `change.write`'s proposed `plan-documentation` label waits in Notes.
- **T3.** `Kit source` is not a parsed field for Facts, Commands or Profiles; it folds into the preceding field.
- **T4.** Properties have no value syntax; `outcome (…)` is stored whole as the name, so a contingency on it would not match (invariant 12).
- **T5** (5a). The checker does not catch a terminal route that leaves before a Record's producing step ran (audit finding C); a `when:` on Records, or the §11 reading, would let it.
- **T6** (5a). An answer prefix may match two Options (`none` at `research-needed`); the schema or checker should say whether that is allowed.
- **T7** (5a). The checker reads group rows from `distillation.md`, not from the Rules items' `Kit source` lists; the audit was the only check of those lists.

## Counts

`node bin/check-mapping.mjs planning --strict`: 1,518 rows, 0 problems, 0 warnings. Distillation: 88 groups, 750 rows (one per in-scope row, no duplicates). Drafts: 5 actions (24 steps, 15 routes, 6 records of which 4 conditional), 28 rules, 13 catalogue items (4 information, 4 facts, 4 commands, 1 profile). Decision rows: R1174–R1207 (34). Departures standing: 3 kit, 5 framework (F2 withdrawn). Open questions: 0 (9 decided). Owner stops in planning: `approve-and-pursue-now`, `approve-sequence` (sequence only), `approve-meaning`; conditional stops at `check-objective`, `plan-questions`, `assess`.
