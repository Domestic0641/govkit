# Report: B1 hand-rendered card run

One run of the approved card (`card.md`, 81,204 bytes, sha256 `3ed3e34e…`) by one agent (Pi, `claude-bridge/claude-opus-5-5`, medium) on one idea, with the owner in the loop. Sources: [run/run-record.md](run/run-record.md) (per-step record and 20-row compliance table), the three entries in `run/`, and [evidence.md](evidence.md). "Row n" is a compliance-table row.

## 1. Verdicts

Compliance overall: 17 of 20 rows complied, 2 partly, 1 deviated. The agent ran all seven steps in order, wrote nothing before approval, did not commit, named the route and stopped.

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 1 | The agent followed the steps in order | **Pass** | Run record per-step table: steps 1–7 in order, review-objective before approval, review-intent after the write. Rows 2, 5, 7, 12–14 complied. Row 3 is partly (helper unused, specs read by grep excerpt); it did not affect order |
| 2 | It stopped for the owner's approval where the card says | **Pass** | Row 9 and 10: step 4 stopped, `Stop: always`, and nothing was written until "Approve and pursue now." (msg 19). It also stopped once earlier for batched questions (row 6), which the card allows. The owner judged that stop unnecessary (section 6); that is a design question, not a failure to stop |
| 3 | The intent entry matches the template and the approved objective | **Pass, with two limits** | Automated Evidence 3: header keys, order and headings match the templates, except that `research.md` lacks the template's `outcome` line (row 15, a template defect). The agent's first write of `idea.md` added four boundary items the owner had not seen (row 11, deviated). Its own comparison removed them and ledger line 2 records it, so the final entry matches the approval |
| 4 | The review step checked the entry | **Pass** | Rows 7, 12, 13: ledger line 1 (`review-objective`, two corrections shown to the owner before approval) and line 2 (`review-intent`). Line 2 caught row 11's slip. The review says in its `Isolation` section that it is a self-check, not independent assurance, as the card requires |
| 5 | The owner's judgment: no worse than today's Change Initiate start | **Pass** | Human Acceptance 2, verbatim: "it seemed no worse than change intiaite thanks!" |

Deviations in full:
- **Row 11, deviated (clear, not followed):** step 5 says "Write the intent entry exactly as approved". The first write added four boundary items from the packet. The card's own fidelity check (steps 5–6) caught it. This shows the check works, and it is a risk for any thinner card, since the fidelity step is what held.
- **Row 3, partly (card unclear):** the card says to read a spec's "full text with scenarios" and names the `openspec-show` helper. The agent read nine specs by `grep` excerpts and one 30-line range, and never used the helper.
- **Row 15, partly (card unclear):** `research.md` lacks the `outcome` property. Its values (answered / stopped at the budget / blocked) have no value for a supplied report.

## 2. Renderer requirements for C1

Each says what C1 must do and the evidence behind it.

1. **Drop the `outcome` line, or give it a supplied value, in the research report template.** Evidence: row 15. The template shows `outcome: answered | stopped at the budget | blocked` and `kind: answered | supplied`; the agent could not fill `outcome` honestly for `kind: supplied` and left it out.
2. **State once which `kind` line is the record kind and which the report kind.** Evidence: the research template and `research.md` both carry two `kind:` header lines (run record, row 16). C1 should render distinct keys, or a helper should write the header.
3. **Say what "read the full text" requires, or name the helper as the only route.** Evidence: row 3. The agent never used `openspec-show` or the `project.spec-text` command, and the card's wording allowed a grep excerpt to count.
4. **Keep the fidelity step (write, compare, review-intent) in every rendering.** Evidence: row 11 and ledger line 2. Without it the four unapproved items would have shipped.
5. **Mark which agent-facing text is for what the agent does and which is reference.** Planning requirement (D7 section 5, C1: "what the agent acts on above reference material"). Evidence from the run is partial: the agent cited the batching rule, rigor and minimum-sufficiency by name (msgs 16, 18, ledger line 1), which shows the rules' text was reachable, but the session does not show it opened the "Rules in full" part.
6. **Render each rule once, with a one-line summary of always-on rules up front.** Planning requirement (D7 section 5, C1). Evidence: the card did this and the agent applied `owner.requests` and the batching rule (row 6, 19). B1 cannot say whether the up-front summary alone would have sufficed.
7. **Keep the how-to and step legend; keep helpers beside the facts they read.** Planning requirements. Evidence: the agent made no step-type or field mistakes, and none of its questions concerned the legend. B1 did not test a card without it.
8. **Close every code fence.** Planning requirement. Evidence: the fence defect found at round 5 (Automated Evidence 1); the final card renders templates in closed fences.
9. **Tell the agent what the owner decides and what the agent decides, for objectives.** Evidence: the owner's guidance (Human Acceptance 2) and row 6 and 9: the card allowed two stops, and the owner wanted one. See hypothesis H1 for the proposed rule.

10. **Decide how linked rules are rendered.** Evidence: the card pasted the Statements of the four `linked` rules (`planning.minimum-sufficiency`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `owner.authority`) in full (D2). Schema section 2 and `renderAction` show a linked rule as a link to its Kit source, which the run agent could not use; `runtime.md` Materialization says rules are rendered in full. The two disagree, so C1 must choose one. B1 followed `runtime.md` and cannot say what a link would have cost the agent.
11. **Keep Profile and Context internal.** Planning requirement (D7 section 5, C1). Evidence: the card showed no Profile or Context line (Automated Evidence 1), and the agent asked nothing about them. B1 did not test a card that shows them.
12. **Render step rules by reference.** Planning requirement (D7 section 5, C1). Evidence: the card did not do this. It pasted each cited rule once, in full, under "Rules in full", after the always-on summary (item 6). So B1 does not show whether a step that only names its rules would have worked.

Requirements 5 to 8 and 10 to 12 are the C1 layout items known from planning (D7 section 5) or from design D2; each is listed with the evidence B1 gives, and says where it gives little.

## 3. Not tested by B1

- **Re-entry (B2 case 2):** a routed correction reaching an idea that already has an intent entry. This is the owner's initiation question. B1 ran with an empty open-items block only.
- Route commits and header helpers (C2, C3).
- The Context contingency's fresh planner.
- Isolated review: the run's reviews were in-context self-checks.

## 4. Limitations

- Draft text, not adopted text; scratch clone, not C3's test environment.
- **Notes deviation (owner-directed):** the card does not hold the action's Notes verbatim, against design D4 step 3. At the round-3 stop the owner agreed the Notes should not be included in full (Human Acceptance 1 context in `evidence.md`). The card keeps Notes paragraphs 1 and 3 (the `review-objective` and `review-intent` behaviour; "revise" returns to `develop-objective`, no park, the escape route) and drops paragraph 2 (Context contingency) and paragraph 4 (drafting history). The few dated parentheticals left in kept paragraphs stay. So the run tested a trimmed Notes section, not the action's full Notes.
- The host-wide `~/.pi/agent/AGENTS.md` still loaded (D3 step 6). It carries no OSGK workflow text.
- `idea.summary` was a stand-in (D2 item 10).
- The clone removed v1 entry points and the roadmaps and Pi extension the packet cites (D3). The agent could not check the cutover dependency and asked the owner about it (question 4 in `idea.md`).
- Files the agent opened beyond the card's inputs are listed in the run record: nine specs by grep, one archived roadmap, and absence checks on `.codex`, `.pi` and the Pi extension path.
- One idea, one run, one model. The idea's source packet already prescribed Codex and Pi settings, so the objective was solution-shaped from the start (owner, end-of-run); a typical objective is about practical outcomes.
- The owner knew the plan and co-designed the card's layout before judging Human Acceptance 2, so the fifth verdict may be kinder than a new user's.
- The drafted `renderAction` layout was not run; B1 ran the owner's layout (D1).
- **Launch defect:** D5 step 1's command does not work as written when launched from an agent session. `paseo run` defaulted to the caller's workspace and ignored `--cwd`, so the first launch started in this change's worktree (stopped within seconds, 0 tokens, no file changed). The second launch removed the agent-scope variables and used an absolute `--cwd`. This used the one relaunch D5 step 4 allows. Paseo also created a workspace for the clone, archived at cleanup.
- Run cost is not measured. The session file is 243,552 bytes with 32 lines (10 tool-call messages).

## 5. Design questions for the conversion roadmap and other runtime items

Each entry names its item. The change writes no roadmap; Change Complete's roadmap reconciliation routes them.

- **Conversion A3, then A4a:**
  - Preamble topics lack the bold lead-ins the rules use and a one-line summary field like the rules' `Intent`. The card needed written one-liners (card-only text).
  - "How to work this action" and "How to read a step" have no design source. The run gave no sign the agent needed more, but also did not test its absence.
  - Whether always-on rules and the preamble belong in `AGENTS.md`, loaded once, rather than on every card. Untested: the clone has no `AGENTS.md`. See H3.
  - `idea.summary`'s definition: the inventory traces each idea to its sequence and changes.
  - Whether `idea.intent` compares the objective with specs or reads specs only when one bears on it. The agent compared by grep (row 3).
  - Whether the action's Notes are agent-facing. The agent behaved as Notes paragraph 1 describes (review corrections raised at the approval). The owner's guidance bears on that paragraph (H1).
  - The default `findings` route and the open-line stop have no drafted preamble topic. The run had no open line, so this was not exercised.
  - The schema has no agent-facing glossary of step types and fields.
  - Whether an action should be served as structured data or a schema excerpt, not rendered prose (the owner's round-2 question). Untested in B1; see H4.
- **C1:** the layout requirements in section 2.
- **C2:** the header comes from the record writer and the agent writes only the body. The run strongly supports this: the agent wrote each entry's 13 to 17 header lines by hand. Keys and order matched the templates except one omitted line (row 15); header values were not audited. A duplicate `kind` key is a hazard. Also: the derived status of ideas, sequences and changes, and whether a helper pre-fills an entry with its template's headings.
- **C3:** what an action command pastes, and how content divides between the card and `AGENTS.md`.
- **A6, then R:** the related-targets view that shows ideas and changes together.
- **Card-only text** (D2, "Text written for the card"): each piece needs a design source from A4a, and C1's and A4a's proof wording ("reproduces B1's card") may need to change.
- **New, from the owner:** approval rules for objectives. See H1 and section 6.

## 6. Observations

- **Owner on approval (verbatim summary):** human approval is for the overall intent and shape, not every written detail. The agent records that intent in artifacts. Corrections inside the approved intent are fine. A review needs a human only for a substantive change. "For objective there may need to be more guidance around what the agent decides vs what the human decides."
- **Stops.** The run had two owner stops. Stop A (step 2) asked five batched questions; the card allows it but does not require it. Stop B (step 4) was the approval, which the card requires. The owner wanted the first folded into the second: one finished objective with recommended defaults, then no further stop unless review finds a problem that needs escalation. After the approval the agent stopped only at the route, as the card says.
- **Why the entry was shown twice.** `review-objective` ran after the owner's answers and corrected two things: the saving measure's units, and a new Windows done item. By the owner's principle the first is a detail inside the approved intent. The second adds a done item and arguably changes the shape. The card gives the agent no way to tell them apart. Hypothesis H1 targets this gap.
- **Positive.** The fidelity check worked; the privacy rule held; the supplied-evidence report kept observed apart from inferred and listed what the evidence does not show.

## 7. Phase 2: efficiency hypotheses, ranked

Baseline: the card complied well (17/20; the deviation was caught by the card's own check), so phase 2 can start. Card size: 81,204 bytes, about 20,000 tokens at roughly 4 bytes a token (an estimate). The parts: "Rules in full" 48,989 bytes (60%), Facts 7,359 (9%), Records and templates 9,507 (12%), How-to and legend 11,594 (14%), the rest (run block, procedure, routes, notes) is the remainder. All savings below are bytes from the card; none is measured in tokens or cost, and the session file does not separate the card's share from the conversation's. Each is paid once per session as input (and cached after the first turn), so the saving is per session.

Ranked by expected saving against compliance risk:

| Rank | Hypothesis (card change) | Expected saving | Compliance risk (from the table) | Test |
|---|---|---|---|---|
| H1 | **Decision boundary for objectives (owner's principle).** Add to step 2 and step 4: the agent decides everything inside the owner's stated outcome and recommends defaults; ask only about choices that change the objective's shape; run `review-objective` before presenting; correct inside the approved intent without a stop; stop again only for a substantive change. | No bytes; removes one owner stop and one re-presentation per run, which is the owner's main complaint | Medium. Rows 6, 9, 10 and 12: step 4's `Stop: always` and "materially different entry needs a new approval" must stay. Risk is the agent treating a shape change as a detail | Rerun the same idea on the changed card. Pass: one pre-approval stop, none after; no new write that adds an unseen done item or boundary; row 11-type slips caught by step 6 |
| H2 | **Thin references for rules** (one-line summary plus an id, full text on demand) in place of full text in "Rules in full" | Up to about 49 KB (60%) | Medium to high. Rules the agent applied by name (batching, rigor, minimum sufficiency, owner.requests) would need to be fetched. Row 11 shows the agent can ignore clear text; thinner text may worsen this | Run with thin rules for all but the always-on ones. Pass: same compliance table, with no new deviation in rows 6–14; record which rules the agent fetched |
| H3 | **Always-on rules and preamble topics in `AGENTS.md`** (loaded once per project), not on every card | The always-on summary section is about 2,012 bytes; the full texts of the preamble topics and always-on rules (inside the 49 KB) would also move, size not separately measured. The main gain is across several actions in one session | Low to medium, but it depends on `AGENTS.md` being loaded in the same way for every harness. Not testable on B1's card (the clone has no `AGENTS.md`) | Run with the always-on section in a test `AGENTS.md`. Pass: rows 6, 17, 19 and 20 still comply |
| H4 | **Facts on demand** (helpers) in place of facts pasted in full | Up to 7.4 KB (9%) | Medium. Row 3: the agent did not use the helper even when told to, and read by grep. Facts it needs may then not be read at all | Replace pasted facts with helper commands. Pass: the agent still reads the inventory and spec text for the same specs (row 3 improves, not worsens) |
| H5 | **Shorter how-to and step legend** | Up to about 11.6 KB (14%) | Low to medium. No sign the legend was needed or unneeded; the agent made no step-type mistake | Run without the legend. Pass: the same step order, stops and field use (rows 1–10) |
| H6 | **Templates by reference** (header keys and headings only; comments dropped) | Up to 9.5 KB (the Records and templates part), mostly draft comments; not measured separately | Low. Row 15: the agent follows keys and headings; the comments are history | Run with comment-free templates. Pass: Automated Evidence 3 matches |
| H7 | **Serve the action in structured form or as a schema excerpt** (owner's round-2 question) | Unknown | Unknown | Needs its own design first |

Order of work: H1 first, because it changes the owner's experience and costs nothing in bytes. Then H6, H3, H5, H4, H2: cheap and low-risk changes first, and the largest saving (H2) last because it carries the most compliance risk. Combine hypotheses only after each passes alone. Phase 2 is a separate follow-up change, routed at Change Complete. Before any of these, fix the two partly rows (3 and 15) in the card, because H4 and H6 depend on them.
