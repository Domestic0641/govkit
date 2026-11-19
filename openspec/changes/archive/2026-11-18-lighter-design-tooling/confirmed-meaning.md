# Confirmed meaning: lighter-design-tooling

This file keeps the protected planning meaning the owner confirmed for
roadmap `action-framework`, item W2. The planner session that wrote this
plan copied it from the source session, word for word.

## Where it comes from

- **The direction.** Owner, 2026-11-18: "can you ask fable 5.2 medium to
  begin planning it in a new session", for roadmap item W2. The owner chose
  planning now, with execution held until C2 (`build-ledger-layer`) merges
  into `main`, because both changes edit the parser, the checker and
  `framework.md` in `openspec-kit2/`.
- **The meaning and three decisions.** The planner presented the meaning
  below and asked for decisions 1 to 3.
- **The models.** The owner asked "and what model seletions do you suggest",
  then answered the first suggestion: "i used fable for the previous change
  that required reviewing wirting and agent isntructions.... if this is more
  mechncial work that can be facutally verified and validated i lesserm odel
  like the ones we used in build-ledger-layer may be appropriate." The
  planner restated the pairs (below).
- **The approval.** The owner answered: "approve." This approves the meaning,
  decisions 1 to 3 as recommended, and the model pairs. It covers the
  planning writes, the effect envelope in the design, and Change Execute of
  the stable reviewed plan once C2 has merged.
- **Source session.** Paseo agent `21a34b66-f4ab-42ec-a3c5-2999c21067b3`, Pi
  session `01a1ef2c-885c-73e6-8130-8a4a98a200c5`. The messages the owner
  answered are in that session.
- **Place.** Repository `/home/ubuntu/Dev/openspec-governance-kit`, branch
  `change/lighter-design-tooling`, created at
  `main@2c949aa197755b79c05fa2b5c67ed7f45b0eb634`. Paseo workspace
  `wks_4d743a0102ac89fc`.

## The meaning, as confirmed

The planner's message, as the owner read it:

> I checked placement and admission for `lighter-design-tooling` (roadmap item W2) and nothing is written yet. I need your confirmation of the plan's meaning, and three decisions, before I create the branch and write the plan.
>
> ### The problem
>
> W1 adopted a lighter card design, but the tooling still renders the old one. Today's renderer prints every always-on rule and every cited rule in full on every card, and shows each command's whole definition. Nothing checks the budget W1 set. The parser and checker also refuse wording W1 settled, so that wording is held outside `framework.md`.
>
> ### What the change delivers
>
> 1. **Renderer.**
>    - Always-on rules leave the card and go to a separate static text. The card keeps the one-line list.
>    - A cited rule is printed in full, or as its summary line when the caller says the session already has it.
>    - A command appears by its first paragraph, or by its whole definition while it is marked "Not built yet".
>    - Route commands appear on the card.
>    - One option renders the whole card in full.
> 2. **Static text.** The renderer prints the text for the static instruction file. How it reaches `AGENTS.md` stays with C3.
> 3. **Helper `rule`.** It prints a named rule in full and writes nothing.
> 4. **Budget check.** `check-framework` fails when a card, the static text or the reference small change exceeds its limit. It reads the limits from the table in `docs/card-weight.md` and measures as if every command were built.
> 5. **Parser and checker.** They accept:
>    - an entry name with a space in a Context line;
>    - a worker's drafted follow-ups, treated like a blocker entry;
>    - the command a `linked` rule names;
>    - the adapter sections.
> 6. **Held words adopted.** The two Context lines and the four follow-up lines go into `framework.md`, word for word from `w2-input.md`. The schema's §6a examples change to match.
> 7. **`Intent` becomes `Summary`.** The rename covers the parser, renderer, catalogue browser, `framework.md` and the schema. The checker requires the field on every rule.
> 8. **One live comparison** of the three ways to deliver a rule, plus the live proof that a planning action and a worker action run from the new card no worse than B1b's accepted card.
>
> ### Decisions for you
>
> 1. **Adapter text stays where it is.** I recommend the parser reads `docs/cutover-adapter.md` and `docs/harness-adapters.md` in place, and the checker confirms that every rule, command and action they name exists.
>    - Moving 40 KB of harness tables into `framework.md` would add nothing a card shows.
>    - `framework.md` says no rule or command text depends on a harness.
>    - The catch is that the round-trip check then covers three files.
>
> 2. **Shape of the live comparison.** I recommend one run per option, each a planner session in a scratch clone working three consecutive cards, with a compaction forced before the third.
>    - That is three paid runs, plus one worker run for the worker proof.
>    - The first card of each run serves as the planning-action proof.
>    - Runs use the `live-check` model role. A rerun happens only when the apparatus invalidates a run, with a cap of eight runs in total.
>    - Like B1b, the result is "held in one run", not a statistical proof.
>    - The simpler alternative, skipping the comparison and printing every rule in full, costs about 306,000 more bytes per small change (956,237 against 650,277).
>
> 3. **Recording your decision in the design text.** After the comparison you decide between once per session and in full. I recommend the change then updates the two passages that call the design provisional: schema §8b and `card-weight.md`.
>    - The roadmap's boundary names only two design-text exceptions, the held words and the rename, so this is a third.
>    - Both wordings would be drafted in the plan.
>    - Without it, the text would still say "until W2's live comparison" after W2 is done.
>
> ### Detecting a lost rule
>
> W2 has to say how the runtime tells that a session no longer holds a rule. My proposal:
>
> - Pi's session file records each compaction and the first entry it kept.
> - A rule printed before that entry counts as not given and is printed in full again.
> - An adapter that cannot read this prints in full.
>
> In the once-per-session run, the third card deliberately does not reprint the rules. That shows whether the agent fetches a lost rule itself. A small evidence script shows the detection works on the runs' real session files. C3 builds the detection together with its record of what a session was given.
>
> ### What stays unchanged
>
> - No action commands are built.
> - No rule's judgment changes.
> - The catalogue browser keeps working.
> - The budget numbers stay as they are.
> - The v1 kit (`.openspec-kit/`) is untouched.
> - The roadmap is not edited.
> - No accepted specification changes, so the change sets `skip_specs: true`.
> - The two unreachable coverage values (`new`, `unbounded`) stay in the Context lines, so the lines match the wording you confirmed.
>
> ### Risks
>
> - **Budget.** Showing route commands adds bytes W1's projection did not count. I measured 402 bytes on `change.complete` and 569 on `review.dispose`, well inside the 10% margin. If any card still exceeds its limit, execution returns to planning; it does not raise the limit.
> - **Overlap with C2.** C2 edits the same parser, checker and `framework.md`, about 16 lines today. The plan records this.
>
> ### Sequence and effects
>
> 1. On your yes, I create `change/lighter-design-tooling` and its worktree, and write the plan.
> 2. The plan goes to Plan Review automatically.
> 3. Change Execute does not start after Plan Review. It waits until C2 (`build-ledger-layer`) is merged into `main`, and starts from that `main`.
>
> Execution may edit files under `openspec-kit2/` and the change folder, and make up to eight paid live runs in scratch clones. It makes no pushes from those clones and installs nothing.
>
> Please confirm the meaning and answer decisions 1 to 3, or tell me what to change.

## Models the owner accepted

The meaning above says the runs "use the `live-check` model role". The
planner's first message on the models replaced that role for the live
runs. This is the passage, as the owner read it:

> **The live runs need a decision from you.** The project's `live-check` role defaults to DeepSeek Flash, which is cheap. I recommend not using it here, for two reasons:
>
> - **The question is model-dependent.** The comparison asks whether an agent still follows a rule it was given earlier in the session, including after a compaction. A cheap model's answer doesn't tell you what the planner will do.
> - **The proof compares with B1b.** B1b's accepted card was run on Opus 5.5, and the roadmap asks for compliance "no worse than" that card. A different model would confound the comparison.
>
> So I'd run the three planner sessions on the project's default planner pair (Opus 5.5 / low) and the worker run on the default worker pair (Sonnet 5.5 / medium). The cost is higher than DeepSeek: at most eight runs, each a three-card session of roughly 100,000 to 160,000 bytes per card.

The planner's last message on the models follows, as the owner read it. Its
words "unchanged from my last message" refer to the passage above. The
owner approved it with the meaning.

> Agreed. Most of W2 is mechanical and checkable, so I'd use the `build-ledger-layer` pairs with one caveat about the live comparison.
>
> | Stage | Pair | Note |
> |---|---|---|
> | Change Initiate (this session) | Fable 5.2 / medium | As you launched it. |
> | Any later plan update | Opus 5.5 / medium | As in `build-ledger-layer`. |
> | Plan Review, with its isolated first stage | Opus 5.5 / high | As in `build-ledger-layer`. |
> | Change Execute and Change Complete | Sonnet 5.5 / medium | Fallback Opus 5.5 / low, on the same rule as `build-ledger-layer`: Sonnet fails the same proof twice, or Change Review finds procedure problems rather than code bugs. |
> | Change Review, with its isolated first stage | Opus 5.5 / high | As in `build-ledger-layer`. |
>
> **Why Sonnet fits the execution.** The parser forms, the budget check, the renderer, the rename and the held words all have exact pass or fail checks: the round trip, the checker at zero, a card deliberately over budget failing, and byte counts against the table. The held words and both versions of the provisional passages are written in the plan, so the executor copies them and writes none of them.
>
> **The caveat is the live comparison.** Scoring whether an agent followed a rule after a compaction is judgment, not mechanics. I'd handle it in the plan and keep Sonnet as the executor:
> - The plan fixes the scoring sheet in advance: which rules are scored, on which card, and what counts as complied, partly or deviated.
> - The executor runs the sessions and fills in the sheet with the evidence for each row.
> - Change Review at Opus 5.5 / high rechecks every row against the session records.
> - You decide on the result.
>
> **The live runs themselves are unchanged from my last message.** The three planner sessions run on Opus 5.5 / low and the worker run on Sonnet 5.5 / medium, not the cheap `live-check` default. The agents being tested need to be the models that will really work the cards, and B1b's accepted card was run on Opus 5.5.
>
> I still need your yes on four things before I write anything:
> 1. the plan's meaning as I described it;
> 2. decision 1: the adapter text is read where it is;
> 3. decisions 2 and 3: the shape of the live comparison, and updating the two provisional passages after your decision;
> 4. the model pairs above.

The live runs use the pairs of that message: the three planner sessions on
`claude-bridge/claude-opus-5-5` at `low`, and the worker run on
`claude-bridge/claude-sonnet-5-5` at `medium`, with at most eight runs in
all. The lifecycle pairs are in [`model-roles.yaml`](model-roles.yaml).

## What the plan settled inside this meaning

The owner approved the outcome and the shape of the live comparison. The
plan settles how each is realized. Each point below is a planner decision
inside the meaning, recorded in the design so that Plan Review and the owner
can see it:

- The live runs follow the method of change `adopt-remaining-drafts`
  (A4b): Pi in a scratch copy of the repository, with the static rule text
  in the system prompt. Pi runs in RPC mode, not A4b's print mode, because
  a card can exceed the size of one command-line argument and only RPC can
  force a compaction. The owner's turns are scripted from a fixed answer
  sheet, so the owner does not sit in the runs (design D9).
- The owner decides between once per session and in full during execution,
  at a planned stop, so that the two provisional passages are updated and
  reviewed in this change (design D11).
- The eight-run cap counts every paid session, including the setup
  preflight (design, "Effect envelope").
- The rename also changes the one sentence of `docs/card-weight.md` that
  names the field (design D8).
- Helper `rule` keeps its "Not built yet" paragraph, because the `osgk`
  entry that reaches a session is C3's (design D3).
