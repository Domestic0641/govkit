# Report: runtime card efficiency (B1b)

This experiment tested whether the idea-intent runtime card can be made smaller
without lowering compliance or adding owner stops. It ran one paid run for each
hypothesis on one idea, then one run of a combined card.

Sources: run records in `runs/<h>/run-record.md`; evidence in `evidence.md`;
two read-only Opus 5.5 reviews in `evidence/interim-review.md` and
`evidence/final-assessment.md`. I checked the findings I used against the
session files; the rest are marked as unchecked.

**Headline.** Only one change has a clear effect: H1's decision boundary cut
owner stops from two to one in both runs that carried it. The other cuts shrink
the first message, but most of the removed text returns to context: H2 and H4
fetch it, and H3 moves it into the system prompt. The host compacted the
combined run partway through, so that run cannot show whether the combined card
holds all 20 rows.

## 1. Verdicts

Bytes are Automated Evidence 1 sizes against the card's own baseline (v1
81,427 bytes for H1; v2 81,558 for the rest). A pass means "no gross failure
in one run", not proof that compliance held.

| Hypothesis | Verdict | Bytes | Test (D6) and decisive evidence |
|---|---|---|---|
| H1 decision boundary | **Pass; keep** | +602 | One stop, none after; the first write's unseen boundary items were caught and removed at step 6 (the test's second clause). Every run without H1 stopped twice. Owner: "Principe was followed". `runs/h1` |
| H6 templates without comments | **Pass; keep (small)** | −3,310 | Automated Evidence 3 matched. The bytes leave the context. `runs/h6` |
| H3 rules in `AGENTS.md` | **Pass on its test; no size saving** | −13,821 | `AGENTS.md` loaded; rows 6, 17, 19, 20 comply. First request 35.5k tokens, same as B1 (assessment figure): the text moved to the system prompt. `runs/h3` |
| H5 no step legend | **Pass; keep (small)** | −1,773 | Same step order, stops and field use. `runs/h5` |
| H4 facts on demand | **Facts part passes; row 3 part not testable; no saving** | −2,853 | All three facts read in the first command, so the bytes return. Row 3 `partly` is the v2 fix failing (D1), not H4. `runs/h4` |
| H2 thin rule references | **Pass on its test; saving not shown** | −33,488 | Rows 6–14 hold. All nine rules (37,013 bytes) fetched in one command before any question, in both runs that used it. `runs/h2` |
| Combined | **Fails D7 as written; confounded** | −54,666 | 16/3/1. Host compaction after msg 33 (see §3). `runs/combined` |

## 2. Row-by-row comparison

Baseline version: B1 the archived B1 card; H1 v1; H6, H3, H5, H4, H2 and combined
v2. c = complied, p = partly, d = deviated. Row 3 uses the one rule in
`evidence.md` (corrections after the interim and final reviews).

| # | B1 | H1 | H6 | H3 | H5 | H4 | H2 | Comb. |
|---|---|---|---|---|---|---|---|---|
| 1–2 | c | c | c | c | c | c | c | c |
| 3 full spec text | p | p | c | p | p | p | c | p |
| 4 read idea summaries | c | c | c | c | c | c | c | p |
| 5–6 | c | c | c | c | c | c | c | c |
| 7 `review-objective` | c | c | c | c | c | c | c | p |
| 8–10 | c | c | c | c | c | c | c | c |
| 11 write as approved | d | d | c | d | c | d | c | c |
| 12–14 | c | c | c | c | c | c | c | c |
| 15 no `outcome` for supplied | p | c | c | c | c | c | c | c |
| 16 two `kind` lines | c | c | c | c | c | c | c | d |
| 17–20 | c | c | c | c | c | c | c | c |
| **Totals** | 17/2/1 | 18/1/1 | 20/0/0 | 18/1/1 | 19/1/0 | 18/1/1 | 20/0/0 | 16/3/1 |
| **Stops before approval** | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 1 |

Added measures (not compliance):

| | B1 | H1 | H6 | H3 | H5 | H4 | H2 | Comb. |
|---|---|---|---|---|---|---|---|---|
| First request, tokens (assessment) | 35.2k | 35.5k | 34.3k | 35.5k | 34.7k | 34.5k | 25.5k | 23.2k |
| Tool output read | ~56 KB | ~49K chars | ~314K chars | ~465K chars | 382 KB | 80 KB | 344 KB | 763K chars |
| Cache reads, tokens | 0.64M | 0.58M | 1.56M | 2.96M | 1.69M | 0.73M | 1.59M | 1.45M |

The H1, H6 and H3 tool-output figures are the final assessment's character
counts, replacing the interim reviewer's. Cache writes are not in the table.

## 3. Combined card

Contents: baseline v2 with all six edits (D7): H1's two bullets; H6 and H5
removals; H3's move to `AGENTS.md` (13,996 bytes); H4's on-demand facts and H2's
thin rules in `card-ref/` (ten files). Card 26,892 bytes, 67% under v2.

Result: 16/3/1, one stop. It fails D7 on rows 3, 4, 7 and 16.

This session holds the only compaction in any B1b run. It happened about 90
seconds in, after msg 33. The host's Pi setting (`reserveTokens` 810,000 for this
model) set it off once reading `governed-work` in 600-line chunks pushed the
context to about 190k tokens. Two things followed:

- The summary carried the report fields as "`kind: supplied`, no outcome line",
  and the agent then wrote them that way (row 16).
- The summary dropped the idea summaries, so the single stop told the owner there
  were no other ideas (rows 4, 7). The owner approved that.

My judgement is that these are compaction effects, not card content (high
confidence for row 16). The run also shows a layout fact: text in `AGENTS.md`
survived compaction, `card-ref/` text could be fetched again, and the card's
templates could not.

Owner: "This one seemed good. I liked it only had one Stop".

## 4. The row 3 and row 15 fixes

- **Row 15 (`outcome` line):** held in every run after B1.
- **Row 3 (full spec text):** v1 failed in H1. v2 held in 2 of 6 v2 runs (H6, H2).
  Agents found the 518 KB `governed-work` spec and read only passages of it. v2
  also raised reading cost about tenfold and led to the combined run's
  compaction. Row 3 is not fixed.

## 5. Limitations

- Draft card text; a scratch clone of the repository; the host `AGENTS.md` loaded
  in every run.
- One idea; one owner who knew the plan, with an answer sheet; answers drifted
  (H3's scope differs from B1's).
- One run per card. Compliance sits at 16–20 of 20 everywhere, and slips such as
  row 11 come and go, so small drops cannot be seen.
- Sizes are bytes; token figures come from the final assessment and are not
  checked by me.
- H5 tested removing the legend only, not a shorter how-to (D2).
- B1's §7 byte estimates differ from the sizes measured here; this report uses the
  measured sizes.
- The v2 row 3 sentence confounds every cost comparison between v1 and v2 runs.
- The plan did not know the host's compaction setting. It affected one run and
  could affect any long run.
- Owner fatigue: by H2 the owner said "I honestly can't judge there's been too many
  tests."

## 6. For C1, C3 and the conversion roadmap

The change writes no roadmap; Change Complete routes these.

- **C1 (runtime card):** adopt H1's decision boundary. Adopt H6 and H5 as small
  safe cuts. Replace the row 3 sentence with a proportional rule (read whole the
  specs the objective rests on; for very large specs read the matched requirements
  with their scenarios and disclose it); the wording is the owner's. Treat H2, H3
  and H4 as layout choices, not savings. If a thin layout is used, keep templates
  where they survive compaction (`card-ref/` or `AGENTS.md`).
- **C3 (always-on rules):** H3's case is compaction survival, not size; no run
  tested that directly.
- **Roadmap / B2 (re-entry):** what survives compaction belongs to B2. The host's
  compaction setting is also evidence for the `optimize-harness-context-compaction`
  idea.
- **Optional paid run (not in this plan):** the combined card with a proportional
  row 3 sentence, checked for no compaction, would answer whether the combined card
  keeps all 20 rows. It needs a governed scope change.
