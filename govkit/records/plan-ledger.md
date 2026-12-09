# Plan ledger

One ledger beside each plan, on the change's branch. Everything that
happens to the plan is an entry in it, in order: the approval, the plan
review, the evidence for each task, the delivery review and the completion.
Where the approval stands follows the way the work goes: before the plan
review for a plan with a design choice, after it for a plan with none, and
for simple work and work done in place as the approval of what is wanted,
with no plan review. Every entry begins with the header in `header.md`, which the command writes.
An entry is added and never edited. The one exception is the
status in square brackets on a finding line.

## Entry kind: approval

```
<header, as `header.md`; `authority` is written by the command from the
route. For a first approval write nothing else: the command fills the entry
from the plan>
summary: <the first bullet of the Executive summary> (written by the command)
approved: <meaning | revised meaning | what is wanted> (written by the command)
re-check: <for a revised meaning only: "in context: " and the findings the revision answers (the default); or "fresh reviewer: " and why (over half the meaning replaced, or the revision goes beyond what the findings asked). The owner is shown it and may change it>
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
> (written by the command)
> What the owner approved, as the `approved:` line names it. The text is not
> repeated here. The command fills it.
> `meaning` or `revised meaning`: the Meaning part of the plan at this
> commit, for the items it names. For a plan with no design choice it is the
> plan as reviewed, approved after its review.
> `what is wanted`: the items, as the ask about what is wanted showed them.
> It stands for simple work and for work done in place. The owner was not
> shown the plan, and the entry is no approval of its Meaning or its tasks.

## Shown to the owner
> (written by the command)
> Written by the command: the ask as the owner saw it, which differs by the
> way the work goes.
> A plan with a design choice, asked before its review: the decisions that
> are the owner's, when the plan has any; how it will be built (the summary
> bullets); the What changes where table when it has one; the three ratings
> with a line of reason each and "After your yes: …" (a plan with a Review
> line shows how it is reviewed instead); and "If you say yes".
> A plan with no design choice, asked after its review: the same, and before
> the choice what the review found and what was done about each point.
> Simple work and work done in place: the ask about what is wanted. It holds
> the item whole (why it is the least, and the exact text of any requirement
> it changes), the first-look ratings, each known action that needs a yes,
> and the way the work goes; it holds no parts and no tasks.
> The owner is shown this text, and the check fingerprints it, the ratings too.

## What changed
> The command writes it: "first approval", or for a revised meaning the parts
> of the Meaning that changed. For a revised meaning add the finding that
> caused it, and fill the `re-check:` line above.
> Any section may be answered "not applicable: <why>".

## Follow-ups read
> (written by the command)
> Each open follow-up that bears on these items: taken up, left or not
> applicable. Or "none open". The command fills it.
```

## Entry kind: plan-review

```
<header, as `header.md`; `base` is the commit reviewed, written by the
command>
reviewer: written by the command: "same context" or "independent", and the model (do not type it; the command overwrites it)
level: <check | review | challenge>
meaning-unchanged: <yes, no, or "wording: " and the reason: whether the Meaning is as the route plan written last recorded it, approved by the owner or not yet> (written by the command)

## Read
> What was read, in one or two lines: the commit, and the capabilities the
> change touches with their requirements, the purposes, items, research,
> Meaning and Tasks the review relied on. The command wrote the
> commit and the inputs it printed; add what else you read. A plan with no
> design choice is reviewed before the owner has approved it, and the inputs
> say so: read the same things and judge it the same way, and read nothing in
> it as approved.
> Any section may be answered "not applicable: <why>".

## Do the tasks carry the whole meaning and nothing more?
> Level check. Each scenario of the items has a task that delivers it. Parts
> affected lists every part the work touches: each file a task changes is in
> it or in a listed folder (a plan with a Review line has no such list). The
> files and entries the tasks name exist. A cheap executor can do each task as
> written from the repository alone. Each proof would show what it claims and
> is one named test or one short check (a suite or a long job is a finding).
> Run no test: judge a proof's size by reading it.
> Each Where line that keeps a task here is right: the task is a small,
> bounded, low-risk edit. Say what you checked and what it showed, or point to
> a finding ("see finding 2").

## Are the Tests and Documentation sections sound?
> Level check. The plan's Tests and Documentation sections are sound, and each
> document names its file, its reader and its point. Each planned test keeps
> the testing standard. Say what you checked and what it showed.

## Are the stated risks true, and what was left out?
> Level review. Test each risk and assumption the plan states: is the
> assumption true, and is the damage limited as the plan claims? Name one the
> plan leaves out, or say why there is none. The research covers every
> repository surface the meaning touches: check it against the repository
> itself, not only against the report.

## Can the tasks deliver the meaning and serve the purposes?
> Level review. The tasks can deliver the meaning. The meaning delivers its
> items and serves their purposes. Every requirement of the capabilities the
> change touches stays true, or the items change it. Say what you read and what it showed.

## Is the research enough to judge the approach?
> When: open
> Level challenge. Say whether the research is enough to judge the approach
> and its alternatives, and what it rests on. If it is not, the finding is the
> question that must be answered first, not an opinion. Every decision and
> claim in the meaning rests on a report, and no question that mattered was
> left unasked.

## Is there a better way the plan did not list?
> When: open
> Level challenge. Test the plan's "Simpler alternatives considered". Look for
> a simpler or better way that was not listed, or say why none exists, and say
> what would make the approach fail. You may read the code and look things up;
> say what you read. Write each alternative under Findings too: as a note, or
> as an open line when it should change the work.

## Is the plan's level right?
> The three ratings (risk, openness and reach), each with its reason, are
> right for this change: rate the work yourself by the rule `ratings`, and say
> for each what you weighed and whether you agree. A rating that is too low is
> a finding that touches the meaning. For a plan with a Review line, judge the
> level on it and the reason under Why instead; a level that is too light is a
> finding that touches the meaning.

## What could be improved
> Anything you noticed that could improve the project or the way it works.
> Offer each one as a follow-up with `govkit follow-up add` (or the draft
> form, `govkit record new <plan> follow-up`) and name it here by its id.
> Or "none". A worker does not run the command: it writes one bullet for
> each, `- <summary> · why: … · seen: … · for: <capability>`, and the command files each as an
> offered follow-up when the result is taken.

## Findings
> One line each, or "none": `- [open] <the claim> · evidence: <where> · touches:
> <purpose | wanted items | meaning | tasks | delivery>`. A line that does not
> touch the meaning and is harmless if left to the executor is a note:
> `- [note] <the claim> · evidence: <where>`. Notes alone allow the route
> `passed`. Work that belongs to other work is a follow-up, not a finding.
> A correction that changed the meaning is a finding that touches the meaning.
```

A re-check of a correction after a fresh delivery review is a short entry,
made by `govkit start delivery-review`:

```
<header, as the entry above, with `reviewer: same context · <model>`>

## What was corrected
> What the planner changed since the last review, and the finding that
> caused it.
> Any section may be answered "not applicable: <why>".

## Checked against
> What the corrected text was read against: the finding, the commit, the
> parts of the plan the correction touches.

## Findings
> One line each, or "none": `- [open] <the claim> · evidence: <where> · touches:
> <purpose | wanted items | meaning | tasks | delivery>`. A line that does not
> touch the meaning and is harmless if left to the executor is a note:
> `- [note] <the claim> · evidence: <where>`.
```

## Entry kind: evidence

```
<header, as `header.md`; `base` is the commit at the start, written by the
command. One entry for each task. Several entries in one draft are separated by a line `---` with a
blank line on each side>
task: <the task's number in the plan>
outcome: <done | partly done | blocked>
worker: <the hand that did the tasks, with its model; the command wrote "this session": change it when a worker did them>

## Done
> What was changed, and where. For a document, its file, its reader and the
> point it makes (rule `documentation`: `govkit standard documentation`).
> Any section may be answered "not applicable: <why>".

## Proof observed
> The check that was run and its actual result, ending in one word:
> `passed`; `not applicable`, with the reason; `not verified`, with the
> reason; or `waived`, with the owner's words. A check that was skipped or
> could not run is `not verified`, never `passed`.

## Differs from the task
> How and why, or "no". A planner's correction of a planned test or proof, and
> any other detail that had to change, goes here: the delivery review judges
> it. Neither is a change of meaning, and neither is put to the owner. A
> split of the tasks among workers is explained here. On a corrected delivery
> each corrected task gets a new entry, with outcome `done`, which says which proofs to run again.

## Actions that needed a yes
> Each action on the list that the task took (its "Actions:" line in the plan),
> one bullet each: `- <the action> · where: <what it was done to>`. Or "none".
> An action the task does not name is never taken: return it as an open finding.

## What could be improved
> Anything you noticed that could improve the project or the way it works.
> Offer each one as a follow-up with `govkit follow-up add` (or the draft
> form, `govkit record new <plan> follow-up`) and name it here by its id.
> Or "none". A worker does not run the command: it writes one bullet for
> each, `- <summary> · why: … · seen: … · for: <capability>`, and the command files each as an
> offered follow-up when the result is taken.

## Findings
> One line each, or "none": `- [open] <the claim> · evidence: <where> · touches:
> <purpose | wanted items | meaning | tasks | delivery>`. A line that does not
> touch the meaning and is harmless if left to the executor is a note:
> `- [note] <the claim> · evidence: <where>`.
> Work that belongs elsewhere is a follow-up, not a finding.
```

## Entry kind: delivery-review

```
<header, as `header.md`; `base` is the commit reviewed, written by the
command. The start prints every changed file with the task that names it,
or "no task">
reviewer: written by the command: "same context" or "independent", and the model (do not type it; the command overwrites it)

## Proofs run
> (written by the command)
> Written by the command from `govkit deliver-check`: for each task, the
> proof's command, its exit code, seconds and last lines. A Proof that is not a
> command is listed as "observation: not run by the command". A failing proof
> is a finding; so is a hang (stopped at the ceiling). A run that took longer than expected but passed is noted, not a finding. You run no test: this
> is the proof of record.

## Mechanical check
> (written by the command)
> Written by the command: the size, the files no step names, the evidence that
> differs from the task, the project check, the `Checked on` line (the code and
> default branch the check passed on; leave it as written) and the `flags:` line.
> Judge each flag.

## What was read and what the check flagged?
> The mechanical check above, the plan, the evidence entries, and the list of
> every changed file with the task that names it. Say what you read and what
> the check flagged.
> Any section may be answered "not applicable: <why>".

## Is each task delivered as planned?
> Read the diff task by task. The proof's result in the mechanical check shows
> what the task claims. Run no test. The worker's evidence is
> its account, not the proof. A failing proof is a finding; a run stopped at
> the limit is a finding that the proof is too slow; a proof that is an
> observation is judged from what it names.

## Did anything unplanned change?
> Every changed file no task names is explained, and each other change is
> inside its task.

## Was every action taken covered by an approval?
> Compare the actions the evidence says were taken (its section "Actions that
> needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions
> that need a yes" and the owner's later yes on the ledger's lines. One that
> none of them covers is a finding. Say what you compared and what it showed,
> or "none taken".

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
> When: simple
> The owner approved the item and saw no parts and no tasks, so judge in this
> order:
> 1. The result is what the item asks for and nothing more: it does what the
>    item says changes, and nothing the item lists as not included. A result
>    outside the item is a finding, also where a task asked for it.
> 2. The planner's tasks and its Parts affected stayed inside that item. A
>    task or a listed part the item does not call for is a finding against
>    the plan, whatever was built from it.
> 3. Every changed file is in the plan's Parts affected, the work is still as
>    its ratings say (nothing raised its risk, openness or reach), and it
>    makes untrue no requirement the item did not name.
>
> Say what you checked for each and what it showed.

## Were the planned tests and documents made?
> Each planned test was written and run. Each new or changed test keeps the
> testing standard. Each document makes its planned point to its reader and is
> true of what was built.

## Is each scenario shown by evidence?
> When: beyond or requirement-text
> Each scenario of the requirements the items add or change is shown by
> evidence, and the Delivered text the plan proposes is true of what was
> built. For each scenario the plan has the owner confirm, add a line
> `To check: <what to look at or run, and what they should see>`.

## What could be improved
> Anything you noticed that could improve the project or the way it works.
> Offer each one as a follow-up with `govkit follow-up add` (or the draft
> form, `govkit record new <plan> follow-up`) and name it here by its id.
> Or "none". A worker does not run the command: it writes one bullet for
> each, `- <summary> · why: … · seen: … · for: <capability>`, and the command files each as an
> offered follow-up when the result is taken.

## Findings
> One line each, or "none": `- [open] <the claim> · evidence: <where> · touches:
> <purpose | wanted items | meaning | tasks | delivery>`. A line that does not
> touch the meaning and is harmless if left to the executor is a note:
> `- [note] <the claim> · evidence: <where>`. Notes alone allow the route
> `passed`. Work that belongs to other work is a follow-up, not a finding.
> A correction that changed the meaning is a finding that touches the meaning.
```

## Entry kind: owner-answer

```
<header, as `header.md`; the command writes the whole entry when the owner
answers at the third round of findings, or gives words on a route that
needs no owner: `authority` holds the owner's words, `summary` says how many
rounds they answer, and `route` is the route they were given on>

## Rounds answered
> (written by the command)
> Any section may be answered "not applicable: <why>".
> The entries with the route findings or blocked since the owner's last
> words, which these words answer. The count of rounds starts
> again from this entry. For words on a route that needs none, "none", and
> the count does not restart. Written by the command.
```

## Entry kind: completion

```
<header, as `header.md`; `authority` is written by the command from the
route>
summary: <accepted or not accepted, and the Executive summary's first bullet; for work done in place, "accepted, done in place" and the plan's name> (written by the command)
outcome: <accepted | not accepted> (written by the command)

## Scenarios
> The command wrote one line for each scenario of each requirement the items
> add or change, with who confirms it. After `observed:` on an `owner` row,
> write what the owner said they saw, in their words; or, if they accepted
> without looking, `not observed: <the owner's words accepting>`. A `proof` row already names the proof the plan
> gives for it (`accepted on the proof: <the proof>`); change it if another
> test or check showed it. The check lists the rows.
> Work done in place changes no requirement: the command writes "not
> applicable", and asks nothing here or in the sections below.
> Any section may be answered "not applicable: <why>".

## Waived
> Each requirement the owner set aside for this change, with their words.
> The command wrote "none"; replace it when there is one. A scenario the
> owner accepted without looking is not a waiver: write it as `not observed:
> <their words>` on its row under Scenarios.

## Follow-ups raised
> Each follow-up this change raised, with its target and its status. The
> command wrote "none"; replace it when there is one.

## Not accepted
> The owner's reasons, one line each: `- [open] <the claim> · evidence:
> <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`.
> The command wrote "none" for an acceptance; replace it with the reasons
> when the owner does not accept.

## Integrated
> (written by the command)
> Written by the command: the commit merged, the requirements added, changed
> and removed in each capability, and the items delivered. For work done
> in place it says so, with the files changed and what the look named at the
> first look, the kit's check of the files and the project's check showed.
> The entry arrives on the default branch in the merge commit itself.
```
