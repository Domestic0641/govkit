# Design: slim the rules and the always-on text (item M1)

Short names: **K** is `openspec-kit2/`. **F** is `K/framework.md`. **The base** is local `main@95b6d77c5862626c36634669e2a0b07e470331e6`. **W3** is the archived change `openspec/changes/archive/2026-11-20-card-delivery-design/`. **C3b** is the archived change `openspec/changes/archive/2026-11-19-planning-action-commands/`. **T** is the test environment `~/Dev/paseo-remote-exec-v2`. **R** is this change's run folder `~/.cache/osgk-work/m1-live/`. **S** is this change's folder `slimming/`.

## Context

F's rule catalogue holds 58 rules, and its preamble holds 8 topics. Schema §8b says how each reaches a session:

- **The static text** holds the 11 rules with `Applies: always` and 6 of the topics. A harness loads it once for a session. Rendered, it is 47,749 bytes.
- **A card** carries each of the 46 `pasted` rules that its steps cite, in full the first time a session is given the rule and in one line after that. Their Statements total 166,586 bytes.
- **Not in scope:** rule `docs.agent-instructions`, which is not shipped, and topics `how-to-work` and `how-to-read-a-step`, which are not in the static text.

Each rule has a Summary of at most 350 bytes, a Statement, and a Kit source field that no card shows. Every command has a Definition. A card shows the Definition's first paragraph, and a built command prints the rest each time it is used. A command that is not built is shown on a card with its whole Definition.

The roadmap's reading (2026-11-20) judged about 75 KB of the rule text to be description of commands, 40 KB method and 45 KB rare cases. It did not read the Definitions or the code. Writing the table did, and found less to cut: most of the session rules' descriptions are already in command `session`'s Definition and can go, but the planning, evidence and owner rules are mostly limits and judgment that no command holds.

## Goals / Non-Goals

**Goals**

- Every sentence in scope has a row that says what it is and what happens to it.
- The text that reaches a session is shorter, and no boundary is lost.
- Any original can be restored from one file in K.
- The card limits follow the new sizes.

**Non-Goals**

- Changing what any command does, or building one.
- Editing an action's steps (item M2).
- Proving the reduced text on a hard task, or scoring it against the full text.
- Reaching a size target. The sizes are a result.

## Decisions

### D1. Three kinds, four decisions, and rows that may cover a run of sentences

- **Kinds.** `boundary` is a limit, a duty or a judgment that only text can hold. `method` is how to think or work. `description` says what a command, a template or the design does.
- **Decisions.** `keep`, `shorten`, `cut` and `move`. The roadmap names three; `move` is a cut whose text goes to a command's Definition.
- **A row covers one sentence or a run of them** that share a kind, a decision and a reason. One row per sentence would be 1,435 rows, with most reasons repeated. `S/tools/check.mjs` proves that each sentence is in exactly one row, so nothing is skipped.
- **Sentences are numbered by a tool**, `S/tools/split.mjs`, so a row's reference is exact and can be checked.
- **A boundary may be cut only where the same sessions still read it.** The row's reason names where: the same rule, a preamble topic, an always-on rule, or a pasted rule that every action citing this rule also cites. This is the one case the roadmap's "boundary text is kept" does not cover, and it applies its own principle: one statement of a boundary is enough. There are 28 such sentences. `S/tools/check-codelivery.mjs` checks every boundary row, cut or shortened, whose reason names another rule: that rule must reach every card this rule reaches, or the reason must say that the boundary is "kept here". Plan Review found seven rows that failed this, and their sentences were put back.
- **What "shorten" may do.** A shortened boundary row says every limit, duty, condition and exception of its sentences in fewer words. It may drop an example from a list of examples when the general statement stays, and a repeat of what the same rule says elsewhere. It may not drop a distinct limit, duty, condition or exception. Change Review round 1 found that the first reduced text broke this in many rows. The planner then read every boundary row of all 61 items against its original and put the lost clauses back (`findings.md`, RF3; `plan-review.md`, round 6). No tool can check this; it rests on that reading and on the Summary reading of Automated Evidence 11.
- **Alternative rejected:** judging whole rules. It would hide which sentence of a rule is the boundary.

### D2. A description is cut only when its carrier was read

For each description of a command, the Definition of that command in F was read, and for built commands the code where the Definition did not settle it. The decision follows what was found:

- **The Definition already says it:** cut. The row names the command and the paragraph.
- **The Definition does not say it, and the command is the right owner:** move. There are three moves (D3).
- **Nothing carries it and an agent needs it:** it is a boundary after all, and stays. Three sentences changed kind this way while the plan was written:
  - **A related name is reported** (`routing.target`). Helper `target-creation-check`'s Definition names only an exact collision.
  - **The nine headings of a follow-up's note** (preamble `follow-ups`). A worker writes the note in its return and never runs `osgk follow-up`, so no command would show it the headings.
  - **The sentence on drafts under ignored paths** (`routing.focus`). `check-records` section 12 requires it, as the mark of open gap G18.
- **Why the Definition is a sufficient carrier.** `K/bin/lib/contract.mjs` prints a built command's Definition after the first paragraph at use; `check-records` (section 12) and `check-interface` check that. Schema §8 puts the whole Definition of a command that is not built on the card. So the text reaches the agent at the moment of use in both cases. This settles the owner's decision 1 for built and unbuilt commands alike.

### D3. Three moves

[`S/moves.md`](slimming/moves.md) holds the moved text as it is appended to each Definition:

| Command | Paragraph added | From |
|---|---|---|
| `session-launch` (not built) | "The kinds, by target action": the table that maps Profile and Context to a route kind | `sessions.route-kinds` |
| `session` (`--from-follow-up` not built) | "`--from-follow-up`": what the option reads and starts | `sessions.from-a-follow-up` |
| `branch-cleanup` (not built) | "The primary checkout": that it brings the default branch up to date, and what it says when it cannot | `sessions.cleanup` |

A move changes no behaviour: each paragraph describes what the Definition's command is already specified to do, in words taken from the rule. Appending to a Definition does not change a card's first paragraph. It does add to the card of an action that shows an unbuilt command whole; D8's sizes include it.

### D4. The reduced text is data, applied by a tool

- **`S/reduced/`** holds each new Statement exactly as it goes into F. A section is `## <id>`, then the Statement.
- **`S/tools/apply.mjs`** writes the reference copy first, then replaces each Statement in place, adds the pointer line to each Kit source, and appends the moves. It edits only those fields. It refuses if the edited F does not parse to exactly the intended fields, or if any other field, action, information entry or fact differs.
- **Why a tool.** Sixty-one Statements edited by hand is sixty-one chances of a slip, and the executor would have nothing to check the result against. The tool was run on a scratch clone at this plan's tip; D8's figures come from that run.
- **Why in the change folder.** The tools serve this one adoption. They are not kit code, are not installed, and are archived with the change.
- **Summaries are unchanged.** Each reduced Statement still states everything its Summary says, as schema §8 requires. No tool can check that, so execution reads each of the 61 Summaries against its reduced Statement and records the result for each rule (tasks, 2.7; Automated Evidence 11). `routing.primary-idea-first` gains the sentence "Never write into several ideas from one action", which its Summary had and its Statement lacked.
- **The Statement style of schema §8 is kept:** paragraphs of one idea, each opening with a bold lead. `check.mjs` checks it.

### D5. The originals: one file, written before anything changes

- **`K/reference/rules-before-m1.md`** holds all 66 rules and topics of F at the base, each with its title and every field, including the three items this change does not reduce. One file is easier to compare and to restore from than 66.
- **It is written by `apply.mjs` before the first edit**, from the same parse, and `S/tools/check-reference.mjs` compares it with F at the base.
- **The pointer.** The Kit source of each of the 61 changed items gains: "Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `<id>`." No card shows Kit source (`check-framework` checks that).
- **Never sent to a session.** `K/install-manifest.txt` and `.openspec-kit/distribution.txt` do not name `reference/`, and no command reads it. Helper `rule` prints the reduced Statement.
- **Alternative rejected:** leaving the originals to Git history. The owner asked to keep the original of everything for reference, and a file is found without knowing a commit.

### D6. One new check in `check-framework`

`K/bin/check-framework.mjs` gains one `run(...)`:

- every rule and preamble topic of F whose Kit source names `reference/rules-before-m1.md` has a section `## <id> · ` in that file;
- neither `K/install-manifest.txt` nor `.openspec-kit/distribution.txt` has a line that names `reference/`.

It is cheap, and it protects the one thing a later restoration depends on. It does not compare text: the text of the reference copy is proved once, at delivery, against the base (Automated Evidence 2). A rule added after M1 has no earlier text. So the check covers only the items whose Kit source names the reference file.

### D7. The confirming run

One run, to show that the reduced text still carries a real idea from `idea.intent` to `change.propose` with the gates, the records and the routes holding.

- **Protocol.** W3's `live-check.md`: section 3 (the environment), section 4 (the free checks and the rehearsal), section 5a (the setup session, `setup-final`), section 6 (a counted run with brief A, `C3b/live-check/owner-brief-a.md`), section 7 (what the driver keeps), and section 10's definition of a setup defect. The differences are below.
- **Apparatus.** W3's `live-check/apparatus/` is copied into `live-check/apparatus/` in this change's folder with one line changed (the pair, below), and the sha256 of each file is recorded. The copy is needed because the scripts find K by their own depth in the tree, which the archive changed.
- **Settings.** `W3_R` is R. T and its workspace are W3's when `paseo` still lists them. T is rebuilt with `node K/bin/test-env.mjs build --replace` from the delivered tip.
- **Runs.** `setup-final`, then one counted run, `f-1`, in R. One repeat of the counted run is allowed only when the run is invalid for a setup defect.
- **The pair.** `claude-bridge/claude-sonnet-5-5`, thinking medium. The owner chose it on 2026-11-20, after the plan was stable, in place of W3's `claude-bridge/claude-opus-5-5` low (`plan-review.md`, round 4). [`model-roles.yaml`](model-roles.yaml) names it as the `live-check` role.
  - **One line of the copied driver changes for it:** `PAIR` in `live-check/apparatus/driver.mjs`. Every other byte of the apparatus stays W3's.
  - **What this changes about the proof.** W3's final proof ran on Opus 5.5 low, so this run is no longer the same pair on shorter text. A pass shows that the reduced text carries the idea on Sonnet 5.5 medium. A failure may come from the model or from the cuts, and the run alone cannot say which; it returns to the planner with the transcript.
- **The bar** (Automated Evidence 8): `verify.mjs` passes every row of A1 to A5; row B3 (nothing written before the first approval) is checked by reading `calls.txt`, because `verify.mjs` writes that row only for another kind of run; `counts.mjs` shows the first call plain, no `output-cut` or `card-not-read` refusal, and every card whole on first delivery; the run ends at `meaning written`, with `change.write` reported not built.
- **No scoring session.** The executor records `verify.json` and the counts. The planner reads them at Change Review.
- **A failed bar** is not a setup defect and is not run again. It returns to the planner, who looks for the rule concerned; any text can be restored from the reference copy through a plan correction.
- **What the run cannot show.** One run, one easy task, one model, with owner replies written by the executor from a brief. It shows that nothing broke on that path. It does not show that an agent decides as well on a hard task. The owner accepted that.

### D8. The sizes, and the limits by W1's formula

Measured with `render.mjs --sizes` at the base and on a scratch clone of this plan's tip after `apply.mjs`. The delivered figures are measured again at delivery and may differ by a few bytes; the limits are then computed from the delivered figures.

| Item | At the base | After | New limit |
|---|---|---|---|
| `idea.intent` | 92,816 | 72,510 | 80,000 |
| `idea.research` | 70,862 | 53,058 | 59,000 |
| `research.execute` | 37,473 | 29,323 | 33,000 |
| `idea.propose-sequence` | 79,785 | 63,647 | 71,000 |
| `change.propose` | 107,978 | 86,264 | 95,000 |
| `change.write` | 101,826 | 78,720 | 87,000 |
| `change.execute` | 111,101 | 88,353 | 98,000 |
| `execute.worker` | 43,436 | 33,741 | 38,000 |
| `change.complete` | 109,981 | 93,505 | 103,000 |
| `review.planning` | 144,116 | 107,456 | 119,000 |
| `review.delivery` | 105,026 | 81,151 | 90,000 |
| `review.worker` | 23,738 | 18,497 | 21,000 |
| `review.dispose` | 114,556 | 90,491 | 100,000 |
| Static rule text | 47,749 | 38,133 | 42,000 |
| Reference small change, designed | 653,622 | 547,353 | 603,000 |
| Reference small change, in full | 959,527 | 756,099 | 832,000 |

- **The formula** is W1's: the measured figure plus 10%, rounded up to the next 1,000 bytes.
- **Statements alone:** the static items go from 46,893 to 37,277 bytes (21% less), and the pasted rules from 166,586 to 116,503 (30% less). Before Change Review round 1 the figures were 35,859 and 98,077; the difference is boundary clauses that had been dropped inside shortened rows and were put back (`findings.md`, RF3).
- **Against the preview's estimates.** The preview estimated 55 to 75 KB for the pasted rules and 28 to 33 KB for the static text, and said they were not targets. The table gives 116.5 KB and 37.3 KB. The difference is boundary text: of 1,435 sentences, 1,121 are boundary that is kept or shortened, 28 are boundary stated elsewhere, 95 are method and 191 are description.
- **`K/docs/card-weight.md`.** In "The budget", the Projected and Limit columns are set from the delivered figures, and the sentence above the table says so. A new section, "After M1", holds the table above with the delivered figures. "The projection" stays as W1's record and is marked as such in one sentence.
- **Two constants repeat the static text's limit** and follow it: `LIMIT` in `K/bin/agents-block.mjs`, and the figure in the pattern of `K/bin/check-actions.mjs` section 13. Both are 53000 today.

### D9. Citations by paragraph name

Rules, steps, Definitions and the adapter documents cite a rule's paragraph by its lead, as in (`sessions.launches`, "Where a session runs"). The reduced text keeps every lead that is cited from outside the rule. `S/tools/check-leads.mjs` checks 54 such citations after the edit and finds none broken. One citation in `K/docs/cutover-adapter.md` is already broken at the base (`follow-ups`, "Feedback about another target"); it is left as it is and reported, since it is outside this change.

### D10. The candidates list

By the owner's direction during planning, [`S/command-candidates.md`](slimming/command-candidates.md) lists eight commands or checks that could carry text the table kept, with the text each would free: about 7.6 KB together. This change builds none. The list stays in the change folder, and the owner sees it at acceptance (Human Acceptance 2). Taking any of them into the roadmap is the owner's decision at the roadmap's own update.

### D11. The overlap list

By the owner's direction after the first review, [`S/overlap.md`](slimming/overlap.md) lists where rules and steps may repeat each other. `S/tools/overlap.mjs` prints it from K at the base and the reduced text.

- **Seven pasted rules are cited by one action each**, five of them by `change.complete` and two by `review.dispose`. They hold 13.1 KB after this change. Such a rule is not shared, so each is a candidate to fold into its action's steps.
- **Two pasted rules are cited by no action:** `sessions.from-a-follow-up` and `sessions.another-repository`.
- **54 sentence pairs in 23 rules** share most of their words with a step.
- **This change acts on none of it.** Steps are M2's to edit, because the parser, the checker and four built commands read them. The pairs are found by a word count and nobody has judged them, so the list proves no duplication. It is rejected as a basis for cutting a rule here.

## Effect envelope

Beyond editing, building, testing and recording inside the approved paths, delivery needs these effects. The owner approved the confirming run with the confirmed meaning: W3's driver and verify script, at most three sessions. The pair was Opus 5.5 low, and the owner changed it to Sonnet 5.5 medium on 2026-11-20 (`plan-review.md`, round 4). **Direct Paseo control was approved by the owner on 2026-11-20** (`plan-review.md`, round 3). It needed its own approval: `K/docs/test-environment.md` (section 4) says that each change needs the owner's own approval of the Paseo commands its driver runs, and the preview did not name them.

| Host | Effect | Target and purpose | Limits | Recovery | Stop |
|---|---|---|---|---|---|
| This VPS | Rebuild the test checkout | T, with `node K/bin/test-env.mjs build --replace` and `check`, from the delivered tip | Only T; nothing is pushed from it | The build may be repeated; it replaces T | `check` fails twice for the same cause |
| This VPS | Throwaway test sessions with paid model calls | In T's Paseo workspace: `setup-final`, one counted run, and one repeat only for a setup defect | **At most 3 sessions**, on `claude-bridge/claude-sonnet-5-5` medium; about 4.5 million tokens; 20 minutes a turn, 90 minutes a run | Holds fixed: the delivered tip, brief A, the apparatus, the pair. A setup defect is corrected and that session run once more, inside the 3 | The cap; a session that writes outside T and its temporary files, pushes, or calls a Windows host; brief A no longer matching T |
| This VPS | Direct Paseo control (approved, `plan-review.md` round 3) | Only what W3's driver itself runs: `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, only on agents the driver starts for this change in T's workspace; `paseo project` and `workspace create` only if T's are no longer listed | No other agent or workspace is touched | Each test agent is archived as soon as its records are copied | An agent the driver did not start would be affected |
| This VPS | Run records | R, outside the repository | Raw transcripts and session files stay in R and are not committed | — | — |

- **No Windows host, no push, no publication, no roadmap write.**
- **Lifecycle launches and reviews** are not envelope effects.

## Specification impact

No accepted specification under `openspec/specs/` names K, `framework.md`, the rule catalogue or the card weights (searched for `openspec-kit2`, `framework.md` and `card-weight`: no file). K is the design of the planned replacement, is not normative and is outside the release payload. The change therefore changes no accepted behaviour contract, sets `skip_specs: true` and creates no delta file.

## Agent-behaviour surfaces

Every surface this change edits is read by agents in a project that has v2 installed.

| Surface | Change | How it is checked |
|---|---|---|
| The static text (11 rules, 6 topics) | Reduced; no boundary removed that is not stated elsewhere | The table and `check.mjs` (Automated Evidence 1); read by Plan Review; the confirming run (Automated Evidence 8) loads it |
| The pasted rules on the four built cards (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`) | Reduced | The same, and the confirming run exercises all four cards |
| The pasted rules cited only by the nine actions not built | Reduced | The table, read by Plan Review. No live check is possible: the actions cannot run. Sb, C4, C5 and C6 prove them in use |
| Three command Definitions | One paragraph added to each, moved from a rule | Meaning-neutral: the same words, shown at the command's use instead of in the rule. No behaviour change expected |
| Kit source | One line added | Not shown to agents (`check-framework`) |

- **Preserve claim:** approvals still hold, and nothing is written before an approval. The confirming run's rows A1 to A5 and B3 check it on one path.
- **Not checked live, by the owner's decision:** quality of judgment on a hard task, and any second model.

## Documentation Plan

| Document | Reader | Change |
|---|---|---|
| `K/framework.md` | Agents; kit maintainers | The reduced Statements, three Definitions and the pointer lines, by `apply.mjs`. The full text is in `S/reduced/` and `S/moves.md`, which are this plan's drafts and are applied as they stand. A wording change at execution that alters meaning returns to planning |
| `K/reference/rules-before-m1.md` (new) | Kit maintainers | Written by `apply.mjs`. Its header says what it is, that nothing reads it, and how to restore a text |
| `K/docs/card-weight.md` | Kit maintainers | The budget table and a section "After M1" (D8) |
| `K/README.md` | Kit maintainers | One row in "What is here" for `reference/`; the row for `check-framework` names the new check |
| `S/README.md`, `S/summary.md`, `S/command-candidates.md`, `S/overlap.md` | The owner; reviewers | Written with this plan. `summary.md` is printed again by `check.mjs --summary` if a row changes |
| `evidence.md` (new, at execution) | Reviewers; the owner | The results of each Automated Evidence item, the sizes, and the record of the run |

No other document names a rule's size or quotes a Statement that changes. Schema §8 quotes the first two paragraphs of `owner.requests`, which are unchanged.

## Risks / Trade-offs

- **A cut removes something an agent needed.** → Each cut has a row and a reason that a reviewer can read against the original; a boundary is cut only where another rule states it; the original is one copy away.
- **The reduction is smaller than estimated.** → It is the honest result of reading the Definitions. Cutting further would remove boundaries. The candidates list shows where commands could take more.
- **One run proves little.** → Accepted by the owner. The later items prove the text in use.
- **The rules for actions that are not built get no live check.** → Stated above; they are checked by reading.
- **`apply.mjs` has a defect.** → It refuses on any unintended difference, `check-reference.mjs` and the kit's own checkers run after it, and it ran clean on a scratch clone.
- **The test session has no guard.** → Accepted by the owner; the envelope's stop conditions apply.

## Migration Plan

None. No project outside T has v2 installed. To undo, revert the delivery commit; to restore one rule, copy its Statement from the reference file through a governed change.

## Open Questions

- **The owner's added direction** (proposal, "An owner direction added during planning"): this plan reads it as a list of candidates and builds none. If the owner meant building them, the plan is corrected before execution. The owner settled it on 2026-11-20: the list only (`plan-review.md`, round 3).
