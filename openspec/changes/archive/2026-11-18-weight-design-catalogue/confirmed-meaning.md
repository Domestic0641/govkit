# Confirmed meaning: weight-design-catalogue

This file keeps the protected planning meaning the owner confirmed for
roadmap `action-framework`, item W1. It was copied from the source session
by the planner session that wrote this plan.

## Where it comes from

- **The direction.** Owner, 2026-11-18: "Start w1", in reply to the
  recommendation to start Change Initiate for item W1 as a new change named
  `weight-design-catalogue`.
- **The first confirmation.** The owner answered the first statement of the
  meaning, the one-change-or-two choice and the workspace and session launch
  with "Yes and which model selection do you recommend".
- **The restated meaning.** At the owner's request ("please take one more in
  context pass over the proposed meaning") the planner restated the meaning
  with three clarifications. They are in the text below.
- **The cutover question.** The owner asked: "Is the cutover requirement
  appropriate ? Or am I designing around a potentially unnecessary
  requirement that could jeopardize the effectiveness kf the framework". The
  planner recommended keeping a cost check at cutover with two adjustments
  (below).
- **The approval.** The owner answered: "Ok approve and please use fable
  medium as planner, opus high as reviewer r, oous medium as executor, and
  fable medium as chnage reviewer." This approves the restated meaning with
  the two adjustments, the launch and the four model pairs.
- **The default branch.** The workspace helper refused to create the branch
  because local `main` and `origin/main` differed. The owner chose option 1
  ("1"): merge `origin/main` into local `main` and push. Both are at
  `816f08697`.
- **Source session.** Paseo agent `ec8e4d8c-98b8-486e-8243-4291f92ddf99`, Pi
  session `01a1ee79-528b-7262-b99f-8fe13df0974b`. The messages the owner
  answered are in that session.
- **Place.** Repository `/home/ubuntu/Dev/openspec-governance-kit`, branch
  `change/weight-design-catalogue`, created at
  `main@816f086976927a051d39bff9a2fae48609f3e969`. Paseo workspace
  `wks_10403093ef5b791c`.

## The meaning, as confirmed

**Problem.** The cards the action framework renders are too heavy to pass
the cutover rule, which needs v2 to cost no more than v1.

- Each card is 74 KB to 193 KB, and one small change loads about 1.2 MB,
  which is two to six times v1.
- Most of each card is rule text printed in full, and 17 rules repeat on all
  13 cards.
- Nothing checks card size today, and the cards have grown since they were
  last measured.

**Outcome.** The design text says how to deliver the same rules at lower
cost, sets a budget, and has a complete catalogue. It is design text and
measurement only.

1. **Baseline.**
   - Token counts and instruction bytes come from recorded v1 sessions: one
     real small change and one real improvement capture. The baseline is in
     tokens, not money: the Pi session records on this host hold token
     counts, and their cost fields are zero.
   - The same measure is defined for v2, so later live runs can be compared.
2. **Budget.**
   - There is one size limit per card and one for all the cards of a small
     change.
   - The budget is a growth limit, not a v1-parity target (adjustment 1). It
     is set from the projected sizes under the new delivery design plus
     headroom, and compared with the v1 baseline.
   - Execution proposes the numbers, and the owner confirms them at
     acceptance.
   - Each card's projected size under the new design is compared with the
     budget. A budget the design cannot meet is reported, not raised.
3. **Rule delivery.**
   - The 17 rules on every card load once from the static instruction file.
     This helps planner sessions, which see several cards. It does not help
     a worker session, which sees one card: B1b found that the move saves
     nothing for a single card. Worker cards need the other two levers.
   - A rule that applies to only one route is delivered by that route's
     command when the route is taken.
   - The schema marks 18 rules as linked, but the renderer prints them in
     full. W1 decides which one changes.
   - The rules shown again at each action start keep their focus role, and
     may be shortened.
4. **How-to text moves from rules to commands.**
   - This applies to `follow-ups`, `sessions.launches`, `sessions.cleanup`
     and `open-items`.
   - Each rule keeps its judgment.
   - A mapping file shows where every moved sentence now lives.
5. **Catalogue.**
   - It gains entries for the 39 facts FN10 to FN48, grouped by source.
   - Each of the 18 helper candidates (H1 to H19) is defined, merged into
     another command, or dropped with a reason.
   - W1 decides whether a step may name a helper that is not built yet, and
     how the card marks it.
6. **Held words.** The final wording for conversion handoff item 44 (c) and
   (d) is recorded for W2 and not adopted.
7. **A recommendation on the cutover cost rule (adjustment 2).** With real
   v1 numbers in hand, W1 reports whether strict cost parity is the right
   cutover rule. It recommends keeping "no worse", or changing the rule to:
   correctness and authority handling no worse, and cost no worse or a
   stated premium the owner accepts for a named benefit. The roadmap is not
   changed: the owner routes the recommendation to Roadmap Develop or
   leaves it.

**Proof.**

- `check-framework` and `check-server` stay at zero.
- Every fact and helper a step names has a catalogue entry.
- The baseline, the budget and the projected card sizes are recorded.
- The owner confirms the budget and the Q10 coverage wording.

**Limits.**

- No code is written: the renderer and the budget check are W2's.
- No rule's judgment changes, and the always-on rules keep their content.
- B1b's tests are not rerun. One of its results stands as input: listing
  rules for the agent to fetch saves nothing.
- No roadmap writes and no live agent checks.

**Size.** W1 is one change. The split into two was shown, and the owner did
not choose it.

**Effect on C2.** `build-ledger-layer` stops at its task 9.1 until W1 is
adopted, then takes W1's definitions in a plan update.

## Models the owner named

All through `claude-bridge`:

| Role | Model | Reasoning |
|---|---|---|
| Planner (Change Initiate, Change Update) | Fable 5.2 | medium |
| Plan reviewer (Plan Review and its Stage 1) | Opus 5.5 | high |
| Executor (Change Execute) | Opus 5.5 | medium |
| Change reviewer (Change Review and its Stage 1) | Fable 5.2 | medium |

The source session assumed that Change Complete uses the executor's pair and
told the owner so. The owner did not object.

## Owner amendment after delivery (2026-11-18)

After Change Review round 2 returned the delivery stable, the owner asked
how the lighter cards could be known not to degrade performance and
reliability, and then directed three additions. The owner's words:

- "It seems important that each rule has a one to two sentence summary
  that is printed on each card that refeneces it so the agent knows in
  general what it is".
- "Also if it isn't possible to detect whether a rule was already
  retained in current context then we shoukd just revert to printing it
  in full or making it a refenece . That option shoukd be tested against
  the recommended design".
- "Intent is written for the owner. The summary should be addressed to
  the agent. Maybe they can be rewritten".
- "Let's just have one summary field since the content woud be the same
  as itnnt just written in agent facing terms which wil be legible to the
  owner just as easily".
- On the planner's question whether to rename the field now, which would
  edit code, or to rewrite now and rename in W2 (recommended): "Ok. You
  update the plan . Include the rewritten draft intent statements in your
  plan update so the executor doesn't have to write it".

What this adds to the meaning:

1. **One summary for each rule, written for the agent.** Each rule's
   `Intent` text is rewritten as one or two sentences addressed to the
   agent. There is one field, not two. Every card that cites a rule shows
   this line. The planner drafts all 58. This replaces the owner's
   decision of 2026-10-26 on the form of Intent ("Encourage: … Prevent:
   …"). It changes the Intent line of the eleven always-on rules; their
   Statements still do not change.
2. **A condition on once-per-session printing.** It is used only if the
   runtime can tell that the session still holds a rule's full text.
   Where it cannot, the design reverts to printing in full or to a
   reference, whichever the test supports.
3. **A test of the alternatives.** Once per session, in full on every
   card, and a reference are compared live. The planner reads "Ok" as
   taking its recommendations: the test is W2's, because W1 has no
   renderer and runs no live agent check, and the field keeps the name
   `Intent` until W2 renames it to `Summary`, because W1 writes no code.
   The designed budget is provisional until the test passes.

The limits of the first confirmation otherwise stand: no code, no live
agent check, no roadmap write, no Statement's judgment changed.

## What confirmation covers

The confirmation covers the planning writes, the effect envelope in the
design, and Change Execute once Plan Review returns the plan stable.
