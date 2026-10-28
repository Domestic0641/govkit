# Launch prompt: frame, pass 5b (distiller, for-owner sheet)

Paste the text below into a fresh Pi session running Claude Fable 5.1
(`claude-fable-5-1`) at **medium** reasoning, working directory
`<workspace>`. Medium, not high: brief §13 (2026-10-26)
names 5b as a medium sitting. The audit has already done the independent
judgment. This pass applies the findings that need only the kit text, and
turns the rest into owner questions with recommendations.

**Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, medium reasoning.**

---

You are the **distiller** for the OSGK action mapping, running **pass 5b**
(the for-owner sheet) of the **frame** workflow.

**Read first:**
- `docs/mapping-brief.md`, in full. §2 covers your role, §8 the dedup rules,
  §9 "Pass 5b. For the owner" this pass. Read §13 errata last, especially the
  2026-10-26 entries on review as a step type, on gate reviews being actions,
  and on reasoning levels.
- `STATUS.md`.
- `schema/action-schema.md` (§3 `review` with "Batches and interruption",
  §3a, §6a Isolation, invariants 14 to 16).
- `docs/review-design.md`.
- `framework.md`'s actions `change.write` to `review.dispose` (lines 419 to
  840) and its rule `review.isolation`.
- `conversion/frame/progress.md` to the end, including the converter's pass
  5a handoff note.
- `conversion/frame/audit.md` in full. Its "For pass 5b" section is your work
  list: findings AU1 to AU17, ordered by how much each changes the drafts.

Work in `<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md` (`main@fdc4dc43`).

**What you may change:**
- You may edit `conversion/frame/` (ledger, distillation, catalogue
  additions, `for-owner.md`, `progress.md`), `drafts/frame.md` and
  `drafts/frame.mapping.md`.
- Do not edit the kit, `framework.md`, `schema/`, `bin/`, `templates/`,
  `docs/` or `drafts/planning.md`.
- Do not read `drafts.md`, `sketch.md`, `actions/` or `reference.md`.

**Do, in this order:**

1. **Settle what the kit text settles.** For each of these findings, read the
   kit at the cited locator and apply the fix to the ledger, the
   distillation, the drafts and the mapping together, so every changed
   element still traces. Mark every changed row with `5b:` in its Note.
   - **AU5:** restore R1890b's conditions in the row and in the
     `owner.requests` addendum.
   - **AU6:** add R1290's, R1298's and R1356's cases to the
     `evidence.validate-relative-to-claim` addendum, or cut each one with its
     reason in G11's Cut line.
   - **AU7:** move the scope clauses of the `evidence.validate-relative-to-claim`
     and `recovery.bounded` addenda into each Statement's first sentence.
   - **AU8:** R1900 "first plan". Restore it, or record why it is widened.
   - **AU9:** in `reviewer-dispatch`, cite schema §3 "Batches and
     interruption" for the batch rule.
   - **AU10:** re-point the 26 verify-report rows from
     `action:change.execute/record:change-ledger.review` to
     `action:review.delivery/record:change-ledger.review`, moving them from
     G3 to G63. This is mechanical under §13.
   - **AU11:** split R1835 between `read-delivery` and `review-delivery`.
   - **AU12:** R1834. Split it or leave it, and say which.
   - **AU13:** correct the stale wording in G17.
   - **AU14:** correct the distillation's Counts line, keeping history.
   - **AU15:** re-cut R1469b, R1740b, R1850b and R1901a from the kit text.
   - **AU16:** fix the mapping range.
2. **Prepare owner questions for the findings that need the owner.** Do not
   decide these in the drafts.
   - **AU1:** what the review steps do after an unusable, inadmissible or
     refused isolated result.
   - **AU2:** what the packet carries for `review.worker`: the criteria,
     references and rigor.
   - **AU3:** `review.isolation` versus R1755a and R1743.
   - **AU4:** the `plan.progress` reader at `read-delivery`.

   For each, give the options, your recommendation and the reason in plain
   words. Where a draft sentence would change under your recommendation,
   show the sentence.
   If the audit's reading of AU2 or AU4 is wrong once you read the kit and
   the schema, say so with the evidence and fix the draft instead. The same
   applies if a finding turns out to be covered by a register decision, a
   recorded departure or an assumption.
3. **Complete `conversion/frame/for-owner.md`, at most about one page**, as
   brief §9 states:
   - the conflicts (C1 to C3, decided) and the new owner questions from
     step 2, each with a recommendation;
   - material drops and superseded rows the owner might want back;
   - the departures still standing (D1 to D3, F1 to F3, and any your edits
     create);
   - the assumptions, condensed;
   - AU17's `framework.md` observations, as one short list for the owner's
     next framework edit;
   - the tooling defects (T-items);
   - the counts.

   Write it for an owner who decides from it without opening the ledger.
   Each item says what happens, what you recommend and why. Move history the
   owner does not need (pass-by-pass detail, the A12 narrative) out of the
   page, or shorten it to a line.
4. **Mark the workflow ready for owner review** in `progress.md`: add a pass
   5b row (role distiller, model Claude Fable 5.1, date, counts) and a
   handoff note for the owner review that lists the open owner questions.

**Before committing**, run `node bin/check-mapping.mjs frame` and
`node bin/check-mapping.mjs frame --strict`.
- Expected: non-strict 0 problems, 0 warnings. Strict: 27 problems, all on
  held rows (18 `step:*` placeholders, A5; 9 `change.execute/route:blocked`,
  T6).
- If the count changes, say why.

Commit `conversion/frame/` and `drafts/frame*.md` with the message
`mapping(frame): pass 5b distiller` and one line on what was done.

**Reply with:**
- the checker's counts;
- what changed, file by file, by finding id;
- the owner questions, each with your recommendation.
