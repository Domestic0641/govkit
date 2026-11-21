# Example A: a fetched rule split off

This example fixes how a special part of a pasted rule becomes a rule of its own that the agent fetches. It is applied as it stands in group G1. The executor splits other rules the same way, by [`../placement-model.md`](../placement-model.md), "When a rule may be fetched".

**F** is `openspec-kit2/framework.md`. Sentence numbers are those of `trace.mjs split owner.authority` at the base.

## The case: `owner.authority`, "Exact overrides"

`owner.authority` is pasted on nine cards (6,766 bytes, 49 sentences). Its seventh paragraph says what to do when the owner waives a required prerequisite. No run of the kit's test task has met that situation.

### Against the five tests

| Test | Result |
|---|---|
| 1. The situation is an event the agent can see | Yes: an owner message that tells the agent to skip, waive or override a required check, record or step |
| 2. It is off the ordinary path | Yes: no action's ordinary path includes a waiver, and none of the runs of W3, M1 or M2 met one |
| 3. The line that stays says when to fetch and what to hold back | Yes: "before you act on it" |
| 4. Nothing needed to recognise the situation is fetched | Yes, once sentence 7.7 stays: it says what is not an override |
| 5. It is none of the things never reduced | Yes: it is no stop, record or exit of an action. It is the detail of how a waiver is applied |

### The text after the split

**In `owner.authority`, the paragraph becomes:**

> **Exact overrides.** When the owner tells you to skip or waive a required check, record or step, print `./osgk rule owner.overrides` before you act on it. Silence, repository status, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**The new rule, in the Rules catalogue of F, after `owner.authority`:**

```markdown
## owner.overrides · Exact overrides

**Status:**
draft

**Applies:**
fetched

**Summary:**
Act on an owner's waiver only when it names the target, the result and what is waived. State each skipped prerequisite and its risk first, record `waived` and never `passed`, and keep every limit that cannot be waived.

**Statement:**
**What an override is.** The owner may waive a repository-required prerequisite for one named target and result. The instruction names the target, the result, and the prerequisite to waive or all that remain.

**Before and after acting.** Before acting, state each skipped prerequisite and its risk. Record `waived`, never `passed`, and do not request the same confirmation again. Keep obeying the limits that cannot be waived, and report failed operations honestly.

**What an override cannot do.** An override cannot bypass platform, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true, fabricate evidence or make a failed operation successful.

**Kit source:**
Split from `owner.authority`, paragraph "Exact overrides", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: special rules are fetched). `owner.authority` keeps the line that names the situation and the sentence on what is not an override. Ledger rows of the paragraph: `conversion/frame/distillation.md` G13 (R11, R134–R139).
```

The three bold leads are layout: the schema's Statement style asks for one lead to a paragraph, and the check does not count a lead as words.

### The rows

In `trace/table/rules.md`, section `owner.authority` (the other rows of the section are the executor's):

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 7.1–7.6 | rule (owner.overrides) · kept | Moved whole. A waiver is a rare event that the agent sees in the owner's message; the line "Exact overrides" in this rule names it and the command. | |
| 7.7 | rule · kept | It says what is not an override, so it is needed to recognise the situation and stays. | |

Under the heading "New text" of the same section:

| New text | Why | Source |
|---|---|---|
| "When the owner tells you to skip or waive a required check, record or step, print `./osgk rule owner.overrides` before you act on it." | The line that names the fetched rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase": special rules are fetched by the agent); design D3 |

A new section `owner.overrides` holds no row for a base sentence, because the rule did not exist at the base. Its head says: "New rule, `fetched`. It holds sentences 7.1–7.6 of `owner.authority`. Named by `owner.authority`, 'Exact overrides', which every card that pastes that rule carries."

### What the check confirms for this case

- Sentences 7.1 to 7.6 are word for word in the Statement of `owner.overrides`, and 7.7 in `owner.authority`.
- `owner.overrides` is `fetched`, no step lists it in `Ref`, and no card pastes it.
- `./osgk rule owner.overrides` is named in text that a session receives, and that text reaches every card that carried the moved sentences at the base: the nine cards that paste `owner.authority`.
- The Kit source of `owner.overrides` names `owner.authority`.

## What follows the same way

- **A whole rule that is special** changes its `Applies` to `fetched` with no split. The trial printed ten rules on demand, whole or in part: `routing.close-with-a-trace`, `sessions.route-kinds`, `sessions.context`, `sessions.owner-questions`, `sessions.launches`, `sessions.waiting`, `sessions.orchestration`, `planning.compose-existing`, `roadmap.relationship` and `evidence.experiments`. They are the first candidates.
  - The trial's steps already hold their lines. Each line is checked against "The line that names a fetched rule" and corrected where it lacks the situation or the act to hold back.
  - **A rule is `fetched` for every card or for none.** The trial printed these rules on demand on the four built cards only. A rule that another action's ordinary path needs cannot be `fetched`. The executor reads every step that cites the rule at the base before it changes the kind. Where the other action needs only some paragraphs, those are split off for it as a pasted rule ("A part for other actions"), and the special part is `fetched`.
  - `sessions.context` and `sessions.owner-questions` are changed again in G4 (example D), where the new rule `work.handed-on` states the pattern beside `work.delegation`.
- **A part for other actions.** The trial left 70 sentences of 13 rules off the four cards as `later`, each row naming the actions the paragraph is for (`trial/table/rules.md`). Each such run of sentences is now placed:
  - onto the card of the one action that needs it, as `card (<action>) · kept`, with the sentence added to the step that uses it; or
  - into a rule of its own that the steps of the several actions that need it cite, as `rule (<new id>) · kept`.
  - For example, the trial marks sentences 7.1 to 8.2 of `review.rigor` as `later` for "`review.planning` and `review.delivery`". If the executor's reading of every citing step confirms that only the gate reviews and their reviewer need them, they become a rule `review.gate-scope`, `pasted`, cited by the review steps of those actions, and `review.rigor` no longer holds them.
- **Permitted changes to this example at execution:** the rule's position in the catalogue, and punctuation that the parser or the checker needs. A change to the words of the line, of the Summary or of what is moved returns to planning.
