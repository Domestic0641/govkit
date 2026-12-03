# Card weight

This document gives the weight of the action cards: how it is measured, what
v1 weighs, what the cards are projected to weigh once their commands are
built, and the limit on each. The figures come from change
`weight-design-catalogue` (item W1 of roadmap `action-framework`). Its
`evidence.md` shows how each one was found. Once the change is archived,
its folder is under `openspec/changes/archive/`.

## The measure

A run's weight has two parts, measured the same way for v1 and v2. Each part
is reported for each session and summed for the run.

- **Instruction load, in bytes.** The instruction text that entered a
  session, counted each time it entered. It has four classes:
  - **Static:** the `AGENTS.md` files the harness loads at session start.
    In v2 these include the static rule text.
  - **Workflow text:** in v1, each read of a skill, standard, kit document
    or template. In v2, each rendered card, each rule printed again, and
    each rule or how-to text a command delivers.
  - **Routing:** in v1, the per-message Governance instructions and each
    `governance.confirm-frame` output. In v2, the label command's output.
  - **Launch:** the packet a launched session starts with.
- **Run tokens.** From the session record: the number of requests; input,
  output, cache-read and cache-write tokens; the largest single request;
  and the number of compactions. No cost figure is derived, because the
  records' cost fields are zero.

## The v1 baseline

**A small change.** `fix-rehearsal-without-spec-deltas`, from the owner's
request to the end of Change Complete, in five sessions:

| Class | Bytes |
|---|---|
| Static | 84,062 |
| Workflow text | 218,620 |
| Routing | 60,756 |
| Launch | 11,473 |
| **Total** | **374,911** |

The run made 96 requests, with 5,780,485 cache-read tokens. Its largest
single request was 106,060 tokens, and there were no compactions.

**An improvement capture.** One capture in one session loaded 57,790 bytes
of instructions.

**Limits of the measure.** Command output that is not a read of a workflow
file is in no class. In v2 an action command's output is Workflow text, so
v1's figure is a little low. The rest of the system prompt (the tool list
and the skill list) is outside the Static class on both sides.

## Where each rule is delivered

Schema §8b, "Rule delivery", is the full statement. In brief:

- **The static instruction file** holds the 11 rules with `Applies:
  always` and the 6 preamble topics, in full, with the run line and the
  standing line (schema §8b). The harness loads it once for a session.
- **A card** carries each `pasted` rule its steps cite. The rule is shown in
  full the first time the session is given it, and in one line after that.
- **The agent** fetches a `fetched` rule with `osgk rule <id>` when it sees
  the situation that names the rule. A card shows nothing of it under its
  rules: a line of a step, or of a rule the session holds, names the
  situation and the command (schema §8b; `docs/placement-model.md`).
- **A card arrives in parts** of at most 40,000 bytes, each run plainly; the
  design was chosen by W3's live comparison (schema §8b).
- **A command** delivers a `linked` rule at the moment it applies. The
  command's Definition in `framework.md` names each rule it delivers, under
  "**Delivers.**". After W1 no rule is `linked`: every candidate failed
  schema §8b's test.

Every card that pastes a rule, or shows it in one line, shows that rule's
summary, the rule's `Summary` field (schema §8): as the one line for a
`pasted` rule given in full earlier in the session, and as the one line
for a `linked` rule. A card does not repeat the always-on list: it says in
one sentence that the always-on rules are in the instruction file. The summary is one or two sentences for the agent,
at most 350 bytes, and the projection counts it in each one-line form.

## The reference small change

No research, no sequence, no isolated reviewer, one execution unit and no
correction: eight cards in three sessions.

| Session | Cards, in order |
|---|---|
| Planner | `idea.intent`, `change.propose`, `change.write`, `review.planning`, `review.delivery`, `change.complete` |
| Executor | `change.execute` |
| Worker | `execute.worker` |

`change.complete` is listed as a planner card. Its acceptance runs in the planner session; its work after the owner's yes
runs in a fresh completion worker (change `non-github-local-integration`, design D9). The table measures the card once.

> **The real weight is over the limit.** Every change now has a fourth session, the completion worker. Counted as one,
> the reference small change's designed total is about 585,238 against its limit of 483,000 (the executor's measure at
> task 2b.3 of that change). This is the cost of restoring v1's fresh completer. The owner kept the limit unchanged
> (2026-11-26, the answer on that change's task 2b.5, option a); the tables below still count three sessions.

- **Designed total:** the static rule text once for each session, and each
  `pasted` rule in full once in each session.
- **Full total:** the static rule text once for each session, and every
  card in full. It is the case where the session record of what was given
  is lost.

## The projection

The figures in this section are W1's record from before item M1; "After M1" below holds the figures now.

The projection models schema §8b and the first-paragraph rule of schema
§8 on the cards as C1's renderer showed them, before change `lighter-design-tooling` (item W2) built the design. In bytes:

- **C1:** the card as C1's renderer showed it.
- **Full:** without the static items, with each helper cut to its first
  paragraph.
- **Repeat:** the full card with one line for each `pasted` rule.
- **Interim:** the full card with each helper's whole Definition. A card
  has this size while its commands are not built, because it then shows the
  whole Definition (schema §8, "A command not built yet"). It has no
  limit.

| Card | C1 | Full | Repeat | Interim |
|---|---|---|---|---|
| `idea.intent` | 148,452 | 92,743 | 34,658 | 100,704 |
| `idea.research` | 131,940 | 69,864 | 21,521 | 84,192 |
| `research.execute` | 84,834 | 37,086 | 10,142 | 37,086 |
| `idea.propose-sequence` | 131,359 | 79,717 | 23,559 | 83,611 |
| `change.propose` | 164,986 | 107,691 | 36,756 | 117,238 |
| `change.write` | 151,306 | 101,758 | 31,986 | 103,558 |
| `change.execute` | 178,702 | 110,103 | 38,309 | 130,954 |
| `execute.worker` | 105,127 | 43,051 | 11,936 | 57,379 |
| `change.complete` | 192,978 | 109,511 | 51,274 | 145,230 |
| `review.planning` | 210,928 | 143,175 | 33,445 | 163,180 |
| `review.delivery` | 173,358 | 104,958 | 29,148 | 125,610 |
| `review.worker` | 73,429 | 23,670 | 9,383 | 25,681 |
| `review.dispose` | 164,760 | 113,046 | 31,208 | 117,012 |

The static rule text is 47,749 bytes.

For the reference small change:

| Total | Bytes |
|---|---|
| As C1's renderer showed it | 1,325,837 |
| Designed | 650,277 |
| Full | 956,237 |
| Interim full | 1,087,100 |

**Against the render before W1.** Before W1 the renderer gave the reference small
change 1,247,017 bytes. The designed total is 47.9% below that. The design
had to reach at least a quarter below it (935,262 bytes).

**Against v1.** The two figures do not cover the same text. v1's run loaded
374,911 bytes of instructions, counting all four classes. v2's designed
total of 650,277 bytes counts only the cards and the static rule text, and
is larger.

## The budget

Each limit is the figure plus 10%, rounded up to the next whole
kilobyte (1,000 bytes). The figures are those measured after change
`adopt-outcome-cards` (roadmap item M3). The limits were set from the
figures before that change's independent reading; the corrections after the
reading added up to 6% to a card and took none over its limit, so
the limits stand and the figures shown are the ones measured after them. It is a growth limit, not
a claim of parity with v1. Each card has its own limit, so a small card
cannot grow to the size of the largest without anyone seeing it.
Change `kit-breaking-defect-fixes` raised the `idea.intent` limit to 41,000 bytes, the `idea.propose-sequence` limit to 44,000 and the `change.write` limit to 77,000, because the one sentence it added to `owner.authority` (that the kit checks only that the owner took a turn) and the sentence it added to `docs.one-owner` took those cards 133, 127 and 62 bytes over, by the owner's choice. Change `execution-guards-own-workers` raised the `change.execute` limit to 76,000 bytes, by the owner's choice, when one clarification took that card 8 bytes over 75,000. Change `owner-stops-by-turn` raised the `idea.intent` limit to 42,000 bytes, the `idea.propose-sequence` limit to 45,000, the `change.execute` limit to 77,000 and the limit of the reference small change in full to 655,000, by the owner's choice, because the text it added to `owner.authority` (an owner stop is a turn) took those cards and that total over.
Change `records-written-by-commands` raised the `idea.propose-sequence` limit from 45,000 to 46,000, the `change.execute` limit from 77,000 to 78,000, the `change.complete` limit from 89,000 to 90,000, the `review.delivery` limit from 77,000 to 78,000 and the limit for the reference small change in full from 655,000 to 660,000, because the sentences it added say what record-header and the commands now write (the derived and drafted values, the one-line clean forms, the carried acceptance, the review lines written by `reviewer-dispatch`) and the cards stop asking the agent for it.
Change `fewer-mechanical-steps` raised the `change.write` limit from 77,000 to 78,000, the `change.complete` limit from 90,000 to 91,000, the limit for the reference small change, designed, from 483,000 to 485,000 and in full from 660,000 to 662,000, by the owner's choice, because the sentences it added say what `change.complete --run`, the route's commit lines, `worktree create` and `apply-edits` now do in place of the agent's manual steps.
Change `testing-standard` raised the `change.write` limit from 78,000 to 82,000, the `change.execute` limit from 78,000 to 79,000, the `review.planning` limit from 96,000 to 100,000, the `review.delivery` limit from 78,000 to 82,000, the limit for the reference small change, designed, from 485,000 to 491,000 and the limit for the reference small change, in full, from 662,000 to 675,000, by the owner's choice, because the rule `verification.testing-standard`, which is `pasted` where `verification.proportionate-tests` was, adds the testing standard's levels, and the cards add the steps for the plan's Tests section; measured in a trial apply on 2026-12-03 at 81,340, 78,380, 99,476, 81,346, 490,748 and 674,689 bytes.


| Limit | C1 | Measured | Limit |
|---|---|---|---|
| `idea.intent` | 148,452 | 36,438 | 42,000 |
| `idea.research` | 131,940 | 29,411 | 33,000 |
| `research.execute` | 84,834 | 11,323 | 12,000 |
| `idea.propose-sequence` | 131,359 | 39,251 | 46,000 |
| `change.propose` | 164,986 | 57,599 | 64,000 |
| `change.write` | 151,306 | 70,994 | 82,000 |
| `change.execute` | 178,702 | 69,388 | 79,000 |
| `execute.worker` | 105,127 | 24,523 | 27,000 |
| `change.complete` | 192,978 | 81,786 | 91,000 |
| `review.planning` | 210,928 | 88,876 | 100,000 |
| `review.delivery` | 173,358 | 71,603 | 82,000 |
| `review.worker` | 73,429 | 18,794 | 21,000 |
| `review.dispose` | 164,760 | 75,983 | 82,000 |
| Static rule text | — | 36,474 | 40,000 |
| Reference small change, designed | 1,325,837 | 445,589 | 491,000 |
| Reference small change, in full | 1,325,837 | 606,895 | 675,000 |

"Measured" is a card's full size, the static rule text's size, or the
total, measured after item M3. Two limits were revised by change `routes-that-start-sessions` (roadmap item Sb), by the same method, from the figure measured once that change was built: `idea.research` from 26,000 to 33,000 and `change.propose` from 57,000 to 64,000. The change restored rule `sessions.context`, which is `pasted`, to the route steps of four cards. Those steps had lost it at M3 only because no reset could be named to a route until Sb built one. The rule's placement decided the restore, and the limits followed it (owner, 2026-11-21: "The decision should be based on principles and not the arbitrary limit"). "C1" is the figure of C1's renderer, for comparison only. `node bin/render.mjs --sizes` prints the figures of the renderer as it is now.

**The designed limit is confirmed (owner, 2026-11-18).** The limit for the
reference small change, designed, assumes that a `pasted` rule is printed
in full once in each session. The live comparison of change
`lighter-design-tooling` (roadmap item W2) supports that design, under
schema §8b's condition that the runtime can tell the session still holds
the rule. Where it cannot tell, cards are printed in full and the limit
for the reference small change in full applies.

## After M1

Change `slim-rules-and-static-text` (roadmap item M1) reduced the text of
the rules and of the always-on text. In bytes, as built, with the limits
of "The budget":

| Item | At the base | After M1 | Limit |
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

The Statements alone fell from 46,893 to 37,277 bytes for the static
items and from 166,586 to 116,503 bytes for the pasted rules. The rules and
topics as they stood before M1 are in
`.openspec-kit/reference/rules-before-m1.md` at commit `e214ba479`.

## After M3

Change `adopt-outcome-cards` (roadmap item M3) rewrote the thirteen
actions as short opening lines and lists, sorted every rule, topic and
fact by `docs/placement-model.md`, and made the rare parts rules that the
agent fetches. In bytes, as built, with the limits of "The budget", which
were set from the figures before the change's independent reading (the
change's design, D11); the figures shown are those after its corrections:

| Item | At the base | After M3 | Limit |
|---|---|---|---|
| `idea.intent` | 72,510 | 36,438 | 40,000 |
| `idea.research` | 53,058 | 24,307 | 26,000 |
| `research.execute` | 29,323 | 11,323 | 12,000 |
| `idea.propose-sequence` | 63,647 | 39,251 | 43,000 |
| `change.propose` | 86,264 | 53,865 | 57,000 |
| `change.write` | 78,720 | 70,994 | 76,000 |
| `change.execute` | 88,353 | 69,388 | 76,000 |
| `execute.worker` | 33,741 | 24,523 | 27,000 |
| `change.complete` | 93,505 | 81,786 | 89,000 |
| `review.planning` | 107,456 | 88,876 | 96,000 |
| `review.delivery` | 81,151 | 71,603 | 77,000 |
| `review.worker` | 18,497 | 18,794 | 21,000 |
| `review.dispose` | 90,491 | 75,983 | 82,000 |
| Static rule text | 38,133 | 36,474 | 40,000 |
| Reference small change, designed | 547,353 | 445,589 | 483,000 |
| Reference small change, in full | 756,099 | 606,895 | 653,000 |

"At the base" is the figure after item M1, at `main@46e1b8689`. The
reference small change keeps its three sessions: the form in which one
session runs the whole chain (`work.handed-on`) is not built, so it has no
figure. A fetched rule is not counted in any figure: a session prints it
only when its situation arises. The actions as they stood before M3 are
in `.openspec-kit/reference/framework-before-m3.md` at commit `e214ba479`.

## How the budget changes

Only through a governed change that the owner approves.

## Where the figures come from

- **The limits** come from W1's projection on the renderer of C1
  (`bin/lib/render.mjs`). W2's check compares its own render with them.
- **The projection script** is change `weight-design-catalogue`,
  `evidence/project-cards.mjs`. Run on this folder, it prints every figure
  in "The projection".
- **The v1 baseline** was measured from the Pi session records of the two
  runs. The method is in the change's `evidence.md`, sections 2.1 to 2.3.
