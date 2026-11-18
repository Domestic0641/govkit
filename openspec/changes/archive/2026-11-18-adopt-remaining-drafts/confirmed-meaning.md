# Confirmed protected planning meaning: adopt-remaining-drafts

- **Owner confirmation:** the reply quoted after the message below,
  2026-11-17, in the planner session on `main` (Paseo agent
  `64cd0de7-e94e-4e39-a6da-1a95354cce85`, Pi session
  `01a1e9d6-1638-7220-a89c-029b49e8beae`). It answered the message below,
  which that session presented. The message, with the two model changes in
  the reply, is this change's protected planning meaning.
- **Owner direction that started the planning,** 2026-11-17, given in the
  planner session of `account-for-mechanics-and-code` (Paseo agent
  `cdea0792-75b8-407b-aceb-8f1d2bd39ddb`, Pi session
  `01a1e9c8-4849-735d-8e12-7a0b7fdf7105`) and carried by the approved
  launch, word for word:

  ~~~~text
  Um I prefer to do it as one change if possible, but let's move on to planning and the planner can advise me. Use fable 5.2 low for planning, please. opus 5.5 high for review and opus and then the execution could be opus 5.5 medium but you should decide which each individual tasks what model it needs
  ~~~~

- **Roadmap:** `action-framework-conversion`, item A4b, as published at
  `main@03d40b79`, which equals `origin/main`.
- **Base:** `main@03d40b79c0b5e0035c346fa69cc1e0c691c6d2af`.
- **Repository publication policy:** balanced (`AGENTS.md`).
- **What the approval authorizes:** the planning writes, the effect envelope
  in the design, and Change Execute of the plan once Plan Review returns it
  stable. The owner did not say "plan only".

Everything between the two marker comments is the presented message, word
for word, with its closing footer. Nothing in it is edited. The proposal's
"Facts refined at planning" section records where the plan is more exact
than the message, and one point the message did not settle. The words
below stay as the owner saw them.

<!-- BEGIN CONFIRMED MESSAGE (verbatim) -->

I recommend doing A4b as one change, as you prefer, with a hard stop for your decisions in the middle. Nothing is written yet; I need your confirmation of the plan below, and three decisions, before I create the change.

## The problem

- **`framework.md` is half adopted.** It holds the planning, frame and change actions. The review, execute and complete actions, the routing and sessions designs and the mechanics items are still drafts and held items in the conversion workspace.
- **The drafts are behind the kit.** Since the ledgers were read, their source files changed by about 1,160 added and 560 removed lines. The mapping checker reports 31 kit headings that no ledger has seen. At least one draft now contradicts the kit: `execute.md` still has Execute running the full pre-integration check.
- **Three points are still undecided.** These are the live proofs of the always-on rules, the wording of that rule set, and the two cases of sessions sharing the primary checkout.

## One change or two

| | One change (recommended) | Two changes (sweep and decisions, then adoption) |
|---|---|---|
| Lifecycle runs | One | Two, plus a roadmap edit to split A4b |
| What Plan Review sees | The adoption method, not the final text | The second plan would show final text |
| Risk | A late finding needs a plan update mid-change | Lower |

One change works because the adoption copies text from the draft files with a tool, as A4a did. The plan does not need to restate the text; it needs the method and the checks. Two safeguards make that safe:

- **A stop for you before anything is adopted.** The change does not touch `framework.md` until you have answered every conflict and open point.
- **A return to planning.** If the sweep or your answers need new design beyond the roadmap's named exceptions, execution stops and the plan is updated and reviewed again.

## What the change does, in order

1. **Baseline.** Record the checker counts as they stand today, including the 31 unseen headings.
2. **Drift sweep.** Check every ledger from its own commit to this change's base, and also the routing, sessions and mechanics catalogues. Each stale row and each new kit statement is corrected in the drafts with exact text, placed, or classed as outside the conversion.
3. **Open points drafted.**
   - Run the three live proofs: the DIRECT wording, the label re-read, and `sessions.planner` in the always-on set.
   - Add the written state line only if the live test shows the label is lost without one.
   - Settle the always-on wording (H-A4b-5 and H-A4b-6).
   - Write a recommendation for each of the eight open questions in the two shared-checkout cases.
4. **Independent audit** of steps 2 and 3 by a fresh session.
5. **Your stop.** You answer the conflicts, the shared-checkout cases and anything the audit raises. Your answers are applied as exact text.
6. **Adoption.**
   - Apply the held items with their exact text: routing, sessions, the 78 mechanics items, and the review, execute and complete items.
   - Copy the drafted actions, rules, commands and templates into `framework.md`.
   - Apply the schema edits, including item 43 (d).
   - Apply your 2026-11-15 execution decisions and your Q14 answer.
   - Update the helper list in `rule-mechanics.md`.
   - Give every `routing-layer:` row a destination.
7. **Retirement.** Move all drafts to `history/adopted-drafts/`, and update `HANDOFF.md`, `STATUS.md` and the READMEs.
8. **Proof.**
   - The `framework.md` check reports zero and `check-server` reports 0 problems.
   - Every adopted item is found exactly once in `framework.md`.
   - No rule or command text names Paseo.
   - No `routing-layer:` row is left without a destination.

## Boundaries

- **No new design:** adoption only, except the exceptions the roadmap already names (step 3).
- **Files touched:** only `openspec-kit2/`, the conversion workspace and the change's own folder. The kit's normative text, skills and release payload are not touched.
- **No accepted spec changes:** I expect `skip_specs: true` and will verify it when writing the plan.
- **Not included:** parser and renderer work (runtime C1), the runtime build, and cutover.
- **Roadmap:** not edited by planning. Completion marks A4b Done, which completes the roadmap.

## Acceptance

You read the adopted review, execute and complete actions and the routing and sessions text, and accept them or name items to restore. The automated proofs in step 8 are recorded as evidence.

## Models

| Work | Model |
|---|---|
| Plan Review and Change Review, Stage 1 | Opus 5.5 high |
| Baseline, sweep inventory, live-proof runs, adoption, retirement, records | Opus 5.5 medium |
| Placing drift, corrected draft text, always-on wording, shared-checkout recommendations | Fable 5.2 high |
| Independent audit | Opus 5.5 high, fresh session |
| Change Complete | Opus 5.5 medium |

Fable 5.2 high for the drafting row departs from your "Opus for execution". The conversion's own comparison preferred Fable for this kind of drafting, and A6a and A6b used it. It also means a different model audits the text. Say so if you want Opus 5.5 high there instead.

## Effects you would be approving

- **Now:** a `change/adopt-remaining-drafts` branch and worktree, the plan files, one planning commit, and an automatic Plan Review.
- **After a stable Plan Review:** Change Execute starts automatically. It launches local agent sessions for the sittings and the live-proof runs, and commits on the change branch.
- **Not included:** Windows hosts, publishing or merging before Change Complete, and any change to the host service that runs the front end.

## Decisions for you

1. **One change with the mid-change stop?** I recommend yes.
2. **The `/drafts` page.** Once the drafts are retired it would show an empty view. I recommend retiring it: remove the page and its link, and update `check-server`. The alternative is to point it at `history/adopted-drafts/`, which keeps a comparison view nobody needs after adoption.
3. **The model table above,** including Fable 5.2 high for the drafting row.

Reply "confirm" to accept all three as recommended, or name what to change.

---

- **Working mode:** GOVERNED
- **Target:** change / adopt-remaining-drafts
- **Authorized entry:** osgk-change-initiate
- **Authority evidence:** your 2026-11-17 message moving A4b to planning and naming the models, carried by the approved launch
- **Current workflow / gate:** osgk-change-initiate / protected planning meaning awaiting confirmation
- **Branch:** main
- **Checkpoint / commit:** `03d40b79`; only untracked `dist/`, nothing written
- **Next recommended action:** confirm the planning meaning and the three decisions

**Control returned because:** Approval required — the plan's meaning and three decisions need your confirmation before the change is created.

<!-- END CONFIRMED MESSAGE (verbatim) -->

## The owner's reply, word for word (trailing spaces removed)

~~~~text
For baseline  use opus  high
For placing drift use fable medium

One chnage

Confirm
~~~~

The plan reads the reply this way. "One chnage" answers decision 1: one
change, with the stop before any adoption. "Confirm" accepts decision 2
(the `/drafts` page is retired) and decision 3 (the model table) as
recommended, with the two changes the reply names: the baseline runs on
Opus 5.5 at high, and the placing of drift runs on Fable 5.2 at medium.
The other work in the drafting row of the table (corrected draft text, the
always-on wording and the shared-checkout recommendations) is one kind of
work with the placing, so it runs on Fable 5.2 at medium too. The session
that presented the message read the reply the same way when it launched
this plan.
