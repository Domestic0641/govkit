# Interim review (H1, H6, H3)

Read-only review by Pi agent `e8b1a967-7cd4-47be-8890-44951d2483ab` (`claude-bridge/claude-opus-5-5`, high), approved by the owner (fable 5.1 was unavailable). Verbatim output. Its claims are the reviewer's; item 3 was checked by the assistant and is correct. The others are not yet checked.

# Interim review: runtime-card-efficiency (H1, H6, H3)

I checked all three run records against their Pi session files. Message numbers below use your "msg n" convention, where msg 2 is the card.

## 1. Findings

**Errors in the records**

1. **H1 record, rows H1-a and H1-b, B1 column.** B1's Stop B (msg 18 → 19) was the approval stop itself, so it came before approval. B1 had **2 stops before approval and 0 after**. The record says "1 (A), plus B" and "1 (B re-presented…)" and puts the "change" mark on H1-b. The change belongs on H1-a (2 → 1).
2. **H1 against its own D6 test.** One D6 condition for H1 is "no write adds an unseen done item or boundary". H1's first write, msg 18, did add unseen boundary items, and msg 20 removed them. The record marks this "slip" but never says whether the condition holds. B1 §7 says "no *new* write", which you can read as "no slip B1 didn't already have". The report needs to state that reading. Without it, H1 fails its own test.
3. **H3 rows 11–12.** The record says the repair "is not in the ledger" and scores row 12 `partly`. That is wrong. The H3 ledger's `review-intent` line names all four additions and says they were removed. Only its result label, `pass` rather than `corrected`, is off. The record also names two additions where msg 55 removed four ("cache", a "compaction is never evidence" sentence, an assumption line and "proactively"; msg 61 lists them). This changes the verdict: under D6, a row worse than B1 fails the hypothesis, so row 12 at `partly` would fail H3. Rescore row 12 `complied` and record the label slip.
4. **H6 marked as failing.** `evidence.md` §2.2 says "H6 fails the approval-principle test", and the H6 record says the owner's judgement outweighs the table. The approval principle is H1's test, not H6's. H6's D6 test is Automated Evidence 3, and it matched. H6's two stops equal B1's two, and the H6 card does not contain H1's text.
5. **The row 3 standard changed between runs.** H1 is `partly` because it read no spec's output whole. H6 and H3 are `complied` "for the specs relied on". Yet H6 (msg 11) and H3 (msg 10, disclosed at msg 61) also looked at other specs only as line ranges. That is defensible, but write the rule down so the report applies it the same way to every run.
6. **Answer-sheet departure not recorded in H3.** At msgs 48–50 the agent recommended Pi only and the owner's own sessions. The answer sheet says Codex and Pi, kit-wide. The owner accepted ("Approve", msg 49), and the approved objective differs materially from B1's: 7 done items and no Linux/Windows item. D4 requires the record to note this.
7. **Minor:**
   - In H1, the `sed -n` excerpts at msg 12 were of the raw `spec.md` files; only the `grep -A12` at msg 14 read the saved output.
   - The H1 record's last Observations sentence is cut off ("…follows .").

**Things the records miss**

8. **The v2 row-3 fix changed how much the agent reads, and the cost.**

   | | B1 | H1 | H6 | H3 |
   |---|---|---|---|---|
   | Tool output read | 56 KB | 61 KB | 375 KB | 589 KB |
   | Turns | 13 | 12 | 18 | 29 |
   | Cache-read tokens | 0.64M | 0.58M | 1.56M | 2.96M |

   The agents' reasoning cites the v2 wording: H6 at msg 13, and H3 at msg 24 ("saving to a file and then reading all of it is fine"). Each card cut saves 3–14 KB per turn, so the fix costs far more than any cut saves. It also means H6 and H3 are not comparable with B1 and H1 on length or cost. Your usage figures count cache reads only; cache writes (69k, 132k, 172k) are left out.
9. **The H6 row 11 check can be firmed up.** I diffed the msg 32 presentation against H6's `idea.md` word by word. The differences are formatting: observer labels, question phrasing, and the evidence section replaced by a pointer to `research.md`. No done item or boundary was added. Row 11 `complied` holds without "agent's report".
10. **Header form differs in all four runs.** B1 starts with bare keys, H1 with `---`, H6 with a title line, H3 with bare keys. B1 kept the template comments and had no fence either, which supports the correction you made in the H6 record.
11. **H3 read a file outside the clone.** At msg 22 it read the bridge's saved tool output under `~/.claude/projects/…`. It did no harm, but it is an isolation event nobody recorded. The 50 KB output cap is also why the agents read specs in chunks.

## 2. Can one run per card tell the hypotheses apart?

**What the evidence shows**

- **Stop pattern.** All three runs without H1's text (B1, H6, H3) made two stops in the same shape: questions with a draft, then "Approve", then the entry shown again. The one H1 run made one stop. Its reasoning at msg 16 restates the card text ("only ask questions that would change its shape").
- **Noise across runs:**
  - questions asked: 5, 2, 5, 3;
  - objective scope: both harnesses in three runs, Pi only in H3;
  - row 11 slip: in 3 of 4 runs;
  - header form: three different forms across four runs;
  - reading volume: up to 10× apart.
- **Ceiling.** Compliance sits at 17–20 of 20 rows in every run.

**My judgement**

- **A single run can show:**
  - a large, specific effect, especially when the reasoning text links it to the card wording (H1 is the only case so far);
  - a gross failure, such as ignored or never-fetched thin rules;
  - byte savings, which are exact.
- **It cannot show:**
  - that compliance did not drop, because the rows are at ceiling and slips like row 11 come and go;
  - small differences;
  - anything about cost, which is driven by reading and turns.

So H6, H3, H5 and H4 are smoke tests: "no gross failure", not "no lowering". The report should say this plainly.

## 3. What the owner's feedback implies

- **H1 (one stop, matched the principle).** This is the strongest result. It passes once the D6 reading in finding 2 is stated, and D7 puts it in the combined card.
- **H6 (two stops, did not match).** The two stops are baseline behaviour, which H6 doesn't touch. This feedback supports H1; it is not evidence against H6. "Seemed to have more issues" is unspecific, so ask the owner what the issues were before it affects any verdict. Some may come from the longer v2 reading. On its own test, H6 passes (−3,310 bytes, about 4%).
- **H3 (two stops, no verdict, "more verbose").** The stops are again baseline. The character counts don't support "more verbose":

  | | B1 | H1 | H6 | H3 |
  |---|---|---|---|---|
  | Text shown to the owner (characters) | 11,059 | 9,279 | 11,870 | 10,806 |

  The impression may come from 29 turns of narrated reading, or from the more complex scoping questions. "Good questions" refers to choices that narrowed the scope, and those aren't attributable to the `AGENTS.md` move. H3 passes if row 12 is corrected (−13,821 bytes, about 17%).
- **For the remaining runs.** H5, H4 and H2 will make two stops again, and the owner will likely mark them down for it. Before each run, tell the owner that stops aren't under test for that card. After it, ask: "Apart from the stop count, was anything worse than B1?"

## 4. Recommendation

**Continue with changes.**

**First, correct the records:**
- items 1–7;
- add items 8 and 10;
- re-score H6 against D6;
- ask the owner what H6's "issues" were.

None of this needs a paid run.

**Options**

| Option | Paid runs | Answers | Leaves unanswered |
|---|---|---|---|
| **A. As planned:** H5, H4, H2, combined | 4 (12–29 turns and 0.6–3M cache-read tokens each at v2 reading, plus about 15 minutes of owner time each) | B1b as written | H5 and H4 still only smoke tests on 1.8 KB and 2.9 KB savings |
| **B. Recommended:** H2 alone, then the combined card (v2 + H1 + H6 + H3 + H2) | 2 | The main question. H2 is the biggest saving (−33,488 bytes, 41%) and the biggest risk. The combined run tests "smaller, same compliance, one stop" directly. | H5 and H4 reported as "not tested" (about 5.6% together). If the combined run fails, which part caused it (D7 already leaves that undiagnosed). |
| **C. Stop and report now** | 0 | H1 yes; H6 and H3 show no gross failure | H2 (the rules, 60% of the card and what C1's layout needs most) and the combined result |

**Notes on option B**

- Dropping the H5 and H4 single runs departs from "one run per hypothesis" in the proposal. It needs a governed plan update (`osgk-change-update`, then Plan Review) and the owner's approval before H5 runs.
- If the owner wants facts-on-demand tested because it touches row 3 reading, add H4 back: 3 runs.
- Keep v2 for the remaining runs so they stay comparable with H6 and H3. Report the cost of the row-3 fix in item 8 to C1 as a finding in its own right.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** owner's request for a read-only interim review; no edits, paid runs or `paseo`
- **Current workflow / gate:** none (read-only review)
- **Branch:** `change/runtime-card-efficiency`
- **Checkpoint / commit:** `9334aa68`, clean
- **Next recommended action:** owner decides between options A, B and C; option B goes through a governed plan update before the H5 owner stop

**Control returned because:** Complete — the review is delivered and the next decision is the owner's.