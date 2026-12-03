# The old kit's rules: keep, distil or leave, on the evidence

Replaces drops 5 to 11 of `audit/recommendations.md`. The facts are in
`audit/rules-evidence.md`: one row per paragraph of each of the 72 rules,
with the problem it answered where one is recorded. Nothing here is
decided.

## The test

A paragraph is kept only if there is evidence that it solves a problem or
that its absence causes one. Three kinds of evidence were looked for:

- **Incident:** a recorded failure, review finding or trial result that the
  text answers.
- **Owner:** the owner directed or worded it, with a date or a source, and
  no failure is recorded with it.
- **Inherited:** carried from the first kit, with neither.

## What the evidence shows

| Evidence | Paragraphs | Size |
|---|---|---|
| Incident | 26 | 15 KB |
| Owner | 163 | 65 KB |
| Inherited | 207 | 80 KB |
| None found | 3 | 1 KB |
| All 72 rules | 399 | 160 KB |

Three limits on these numbers:

- "Inherited" means no problem is recorded here, not that there was none.
  The first kit's own history (the distillation files the rules cite) is
  not in this repository's tree and was not searched.
- "Owner" text may answer a problem the owner saw and did not record. Only
  the owner can say which.
- The workers searched a few sources per paragraph. A row is a lead, not a
  proof.

Two findings cut the other way, and matter as much:

- **Text that was shown not to work.** Live probes found that agents did
  not re-read the session label before acting (missed 6 of 6) and did not
  say the scope back in direct mode (missed 6 of 6)
  (`routing.focus`, `routing.working-mode`). More text did not fix either.
- **Weight was itself a recorded problem.** The old kit ran a change to
  slim its rules and raised its card-weight limits more than once.

## How a kept rule is delivered

In order of preference. A rule goes to the lowest tier that still works.

| Tier | When the agent sees it | Used for |
|---|---|---|
| 1. A command does or refuses it | at the moment, in the command's message | anything a command can see |
| 2. A template field | when writing the record | the shape of what is written |
| 3. On demand | when a named situation arises | a standard that only some changes need |
| 4. With the card | every run of that action | a judgment the card's ordinary path needs |
| 5. Always on | every session | what must hold before any action starts |

**On demand needs a trigger a command can see.** The old kit adopted
fetched rules with no run showing that an agent fetches one. So each
on-demand standard here hangs on a template field: the plan's task gets a
`Touches:` line (`tests`, `documents`, `agent instructions`, or `none`).
When it is not `none`, the command prints the matching standard to the
planner when the tasks are written, puts it in the worker's packet for that
task, and gives it to the reviewer. No one has to remember to fetch.

## Verdict by family

Sizes are the old text. "Keep" sizes are estimates until the text is
written.

### Testing: keep whole, on demand

| Rule | Old size | Evidence | Verdict |
|---|---|---|---|
| `verification.testing-standard` | 7.1 KB, 16 paragraphs | 5 incident (test runs of 20 to 40 minutes and 3 to 6 full runs per change in a hosted project; 81 of 212 commits ran no test; temporary folders leaked), 4 owner (2026-12-03), 7 other | Keep all 16 paragraphs as `standards/testing.md`, on demand when a task touches tests. It was written a week ago against real failures; I would not distil it before it has been used. |
| `verification.by-risk` | 0.7 KB | owner, inherited | Leave: "Tests earn their cost" in the standard says the same. |
| The project's testing guide (template) | 33 lines | part of the same change | Keep: the standard reads the project's level and limits from it. |

### Documents: keep a short standard, on demand

| Rule | Old size | Evidence | Verdict |
|---|---|---|---|
| `docs.one-owner` | 2.8 KB | 3 owner paragraphs, 4 inherited | Keep the three owner paragraphs, distilled. |
| `docs.quality` | 2.1 KB | 1 owner paragraph, 5 inherited | Keep the owner paragraph and "verify facts against the source". |
| `docs.agent-instructions` | 2.3 KB | all inherited | Leave. It is about writing instructions for agents, which is kit maintenance. |

No failure is recorded for any documentation paragraph. The case for
keeping is the owner's direction and clause 20. Proposed
`standards/documentation.md`, about 1 KB, on demand when a task touches a
durable document:

1. One maintained source for each piece of content; other places link to
   it. Before changing a statement, find every other place that makes it.
2. Document only what a reader will need later, and name that reader. What
   the code shows is not written again.
3. Write for the reader and the task: plain, complete, essentials first. No
   history of how the work was done in a document for users.
4. Planning drafts the wording of a policy or procedure; execution checks
   it against what was built.
5. Check each factual claim against its source.

The owner is asked which principles are the key ones (section "Decisions").

### Checking agent behaviour: keep the proven part, on demand

| Rule | Old size | Evidence | Verdict |
|---|---|---|---|
| `evidence.live-behaviour-check` | 3.2 KB | 3 incident paragraphs (a review of 13 changes and about 60 live sessions found repeated setup and prompting failures) | Keep those three and "judge from state and tool calls, never from the agent's own claims", as `standards/live-check.md`, on demand when a task touches agent instructions. About 2 KB. |

### Handing work to other sessions: keep six lines, with the card

The session rules are 13 rules and 35 KB. Ten paragraphs answer counted
failures in a survey of 3,393 session records. The session layer is reused,
so the failures can recur.

| Kept line | The failure it answers |
|---|---|
| Start, reach and close sessions only through the kit's session command | 394 direct calls left sessions unlabelled and unclosed |
| Never start a second session for the same work; a start that looks failed may have succeeded | duplicate sessions after an interrupted start |
| A refused or uncertain start is read, not retried | 183 refused starts, each costing a turn |
| A limit (memory, model, workspace) is reported, never worked around | about 25 environment refusals |
| A session that stops without returning is a blocked return: read its record and its worktree before anything else | 203 of 827 executor sessions ended with nothing delivered |
| Read what a session did before using its result | returns that found the planner busy or missing; replies that misstated the work |

About 0.8 KB, as `rules/handing-on.md`, loaded with the cards that have a
delegate step. Where the session command already refuses (the repeated
launch guard), the line can go and the refusal message carries it.

The other session paragraphs (one planner per target, resets, orchestration,
cleanup lists, another repository, who asks the owner) are owner-directed
with no recorded failure, or are behaviour the commands own. Leave the
text; the lock and the cleanup command stay as code.

### Single lines to add where they belong

| Line | Evidence | Where |
|---|---|---|
| Run formatters and fixers only on the files the task names, never on a folder | 199 sessions lost other people's uncommitted work | `cards/worker.md`, Notes |
| A costly or external run gets at most two more attempts | owner's wording | `cards/execute.md`, Notes |
| An approval already given is not asked for again; a question still unanswered is asked again | a measured failure in a small-model trial | `rules/always.md`, 1 |
| No credentials, personal data or raw transcripts in any record | clause 19 | `records/README.md` |

### Already covered: nothing to carry

`owner.authority`, `owner.overrides`, `owner.requests` (the rest),
`planning.minimum-sufficiency`, `planning.protected-meaning`,
`planning.change-boundaries`, `roadmap.sequencing`,
`research.sources-and-depth`, `review.isolation`,
`review.correction-routing`, `recovery.bounded` (its first paragraph),
`verification.observable-completion` (its first and fifth paragraphs),
`evidence.skipped-checks`, `work.handed-on`, `work.delegation`,
`work.task-size`, `routing.feedback`, `records.privacy`. Each is a clause, a
card step, a template field or one of the five rules now.

### Leave: the subject is gone

`routing.primary-idea-first`, `routing.close-with-a-trace`,
`routing.follow-up-outcomes`, `routing.open-items-at-a-close`,
`follow-ups.outside-governed`, `follow-ups.common-purpose`,
`roadmap.relationship` (ideas and sequences); `recovery.mechanical-resolution`,
`recovery.spec-restoration`, `recovery.archived-change` (the OpenSpec
archive); `build.kit-fixes`, `docs.agent-instructions` (maintaining the
kit); `routing.target`, `routing.entry-action`, `routing.working-mode`,
`routing.focus`, `routing.owner-messages` (session labels and modes, which
the probes showed text does not hold; always-on rule 4 asks one question
instead).

### Leave until the trial shows a problem: no evidence recorded

| Rule | Old size | Note |
|---|---|---|
| `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `evidence.least-elaborate-method`, `evidence.proof-work`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`, `evidence.experiments` | 11 KB | all inherited. `experiments` is the likeliest to be wanted by a project that runs them. |
| `review.rigor`, `review.gate-scope` | 3.7 KB | inherited. The one sentence I would watch for: "return only material findings; a style preference is not a finding". If the trial's reviews raise noise, it comes back first. |
| `planning.explore-stance`, `planning.explore-in-review` | 1.6 KB | inherited |
| `planning.outcome-fidelity`, `planning.fidelity-in-delivery`, `planning.sufficiency-after-approval`, `planning.unique-meaning`, `planning.project-context` | 9 KB | inherited, or owner-worded with no failure |
| `research.credible-choices` | 1 KB | inherited |
| `build.coding` (the rest) | 1 KB | inherited |
| `owner.continue-or-stop`, `owner.clear-communication`, `routing.progress` | 4.2 KB | owner-worded first sentences. The host's own instructions cover progress updates and plain wording. |
| `sessions.*` (the rest) | about 30 KB | owner-directed mechanics |

## What this comes to

| | Old kit | Proposed |
|---|---|---|
| Always on | (static text) | `rules/always.md`, about 1.6 KB |
| With a card | most of 160 KB, by citation | five rules, about 6 KB in all, plus `handing-on`, 0.8 KB |
| On demand | few | testing 7 KB, documents 1 KB, live check 2 KB |
| Left | | about 140 KB |

## Decisions for the owner

1. The test and the tiers: is this the right way to decide?
2. The trigger: a `Touches:` line on each task, so the command delivers a
   standard and nobody has to fetch it.
3. Testing: carry the standard whole, undistilled, for now.
4. Documents: are the five principles the key ones? What is missing?
5. The "owner" paragraphs in the leave-until-the-trial table: does the
   owner know of a real failure behind any of them? Those come back.

## The owner's answers (after the first reading)

- **Documents.** Nothing that can be read from the code is documented.
  Only the policy and context that shaped or constrained the code, and
  documentation for users. Written as `standards/documentation.md`.
- **The plan shows tests and documents were considered.** The plan has a
  Tests section and a Documentation section, always filled ("none" needs a
  reason). The plan review records its review of each, with exact edits or
  a rewrite for every drafted text. The delivery review records that they
  were delivered. This replaces the proposed `Touches:` line: a section
  that is not "none" is the trigger for its standard.
- **Testing.** Carried whole as `standards/testing.md`, with the project
  testing guide's template.
- **Checking agent behaviour.** Not carried over. The old rules were not
  effective and a change to tighten them was planned and not made. To be
  designed again when a change needs it.
- **Handing work to other sessions.** Not carried over as text. The failures
  it answers were counted before the action framework automated hand-offs.
  Step 7 checks, for each of the six lines, whether the session command
  already does or refuses it; a line comes back only where it does not.
- **The rest.** Listed paragraph by paragraph for the owner's review in
  `audit/rules-left.md`.
