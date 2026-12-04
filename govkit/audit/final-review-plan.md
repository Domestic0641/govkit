# Final review before cutover: the plan

Approved by the owner on 2026-12-04 ("Okay, I approve. Please go ahead.").
This is direct work, not a change through govkit: a review changes no
requirement. It changes nothing in the kit; fixes are separate work the
owner decides afterwards.

You are the review's planning agent, on Fable 5.2 at medium effort
(`claude-bridge/claude-fable-5-2`). You are the judge and the
decision-maker. Read `AGENTS.md` first, then this file, then
`final-review-known-errors.md` beside it.

## The owner's request, in their words

"I want this agent to do a full review of all of the follow-ups. I want
them to do a review of the entire test session, everything all of the logs,
the tool calls, any usability issues. Any inefficiencies, any token savings
opportunities, any ways to save human time, any ways to make it this tool
easier for the owner and easier for the agent, any patterns where there was
errors or redundant work, redundant tool calls [...] a side-by-side audit of
the new kit versus the previous version of the kit. Looking at the entire
workflow. From a practical perspective [...] high-level themes, behaviors,
outcomes that are important, and then cross-referencing to the new kit to
see: are there any gaps? Are there any omissions? Are there any even things
where the new kit isn't as good as the old kit [...] a complete review of
the new kit, all of its surfaces, instructions, framework, [...] its code as
well. [...] delegate to the cheapest possible workers. And then Fable Medium
will be the judger and decision maker. [...] look at the token efficiency of
the previous change by comparison to the previous version of the kit. And
when you're looking at the previous session, also look for any errors the
agent made that maybe I didn't see. And then I want to have a
recommendation for cutover: yes or no. And then I want a comprehensive set
of [...] follow-ups that then can inform the next phases of planning. You
may even identify several items. And then we should identify items that
should happen before cutover and items that should happen after cutover.
[...] this is our last chance to kind of get this right before we cut
over."

Also the owner's, from the trial: communication with the owner must be "as
clear, easy to understand as possible. Things explained simply, in
practical terms, really focusing on their practical consequences", with the
paperwork under the hood. Apply that to everything you show them.

## What the review produces

1. A cutover recommendation: yes, no, or yes after named conditions.
2. A findings list, each finding with its evidence (file and line, log
   and entry, commit), sorted into: before cutover / after cutover / drop.
3. Follow-ups and proposed wanted items for the next planning phases. The
   existing follow-ups are folded in: confirmed, merged, sharpened or
   dropped. New follow-ups are added with `bin/govkit follow-up add`, as
   `offered`, and shown to the owner in one question. Wanted items are only
   proposed in the report; they are recorded later, through `planning`.
4. A short report for the owner in plain language: what works, what does
   not, what it costs, what to do next. Outputs go in `govkit/audit/`, with
   the name prefix `final-review-`, committed on `main`.

## Who does what

- You write each worker's brief, judge what returns, spot-check every row
  a finding rests on, and write the synthesis and the recommendation.
- Workers are the cheapest capable model: inventories and log extraction on
  Haiku; work that needs comprehension (code review, the old kit's themes)
  on Sonnet. Reach them through the `claude-bridge` provider only. Workers
  report facts with locations and make no recommendations. They commit
  nothing.

## The six workstreams

Workstreams 1 to 5 run in parallel; 6 is last.

### 1. The trial session, read end to end

Sources:

- The planning session:
  `~/.claude/projects/-home-ubuntu-Dev-osgk-minimal/5985e3d7-b819-4009-90f5-af79a5f61314.jsonl`
  and the same session as pi recorded it (the kit's session id
  01a24200-b40b-7422-b3bf-0c3e97e3f45c):
  `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal--/2026-12-04T17-01-12-076Z_01a24200-b40b-7422-b3bf-0c3e97e3f45c.jsonl`
- The two workers (pi sessions of 2026-12-04, 17:46 and 17:55 UTC):
  `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal-.govkit-worktrees-stale-item-in-lists--/`
  and their Paseo records in
  `~/.paseo/agents/home-ubuntu-Dev-osgk-minimal-.govkit-worktrees-stale-item-in-lists/`
- The Paseo daemon log: `~/.paseo/daemon.log` and
  `~/.paseo/20261204-1604-01-daemon.log`
- Git: `main` from 7e630ff63 to 212a00bf6 (the plan and its ledger are in
  `plans/stale-item-in-lists/`), and the whole `records` branch.

Extract: every tool call with its purpose and output size; repeated or
redundant calls; refusals and failed calls with their cause; each owner
stop, what was asked, and whether the stop was needed; time spent waiting;
tokens by step and by session. Then classify: usability problems for the
owner, for the agent; token savings; human-time savings; error patterns.

Also find the errors the agent made that the owner did not see. Start from
`final-review-known-errors.md`, which is the trial agent's own list: treat
it as leads to verify, not as the answer, and look for what it leaves out.

### 2. The follow-ups, against their evidence

`bin/govkit follow-up list` shows them (15 from the trial, all open, all
for "new capability"); `bin/govkit follow-up show <id>` prints one. For
each: is the claim true; the root cause; how often it would recur; the
smallest fix. Merge duplicates.

### 3. Old kit against new kit, by outcome

- The old kit: `legacy/` here (`legacy/framework.md`, 5,593 lines, is its
  normative text; `legacy/bin/` its commands), and its repository with its
  history and real past changes at `~/Dev/openspec-governance-kit`.
- First, from the old kit's framework, cards, history and real changes:
  the themes, behaviours and outcomes that mattered in practice, among
  them how it shared meaning with the owner at each approval.
- Then check each theme against the new kit: covered, covered worse,
  missing, or deliberately dropped (the plan's parked list and
  `govkit/audit/recommendations.md` say what was dropped on purpose).
- Build on the audit files already in `govkit/audit/` (`framework.md`,
  `machinery.md`, `recommendations.md`, `action-guards.md`,
  `session-guards.md`, `rules-left.md`). They were gathered by cheap
  workers and are marked unverified: spot-check what you rely on.

### 4. The whole new kit, every surface

- Instructions (about 3,000 lines): `govkit/constitution.md`, the six
  cards, the rules, the record templates, the standards, the preamble, the
  docs, `govkit.yaml`, `AGENTS.md`. Look for contradictions, steps that
  cannot be followed, text that serves no clause, and what an agent is made
  to read more than once.
- Code (about 4,400 lines in `govkit/bin`) and tests (about 3,700 lines in
  `tests/govkit`): defects, unhandled states, and whether each test earns
  its run time. Time each test file once.
- Carried-over material not yet sorted (`docs/`, `tests/` outside
  `tests/govkit`, `scripts/`, `.agents/skills/`, `.github/`): list what
  still refers to paths that no longer exist.

### 5. Token and time cost, old against new

- The trial's cost by step and by session, the workers included (the kit
  reported `cost: 0` for the first hand-over; its usage is in the hand
  record and the pi session).
- The same for two small changes of similar size done under the old kit,
  from their session logs. Pick them from the history of
  `~/Dev/openspec-governance-kit` and show the owner your pick at the
  checkpoint.
- Where the tokens went, and what would have saved the most.

### 6. Synthesis (you alone)

Themes across the five; each finding sorted before or after cutover; the
recommendation; the report.

## Checkpoints with the owner

- One before synthesis: the raw themes on one page, and the two old-kit
  changes picked for the cost comparison. Wait for the owner.
- Then the final report, the offered follow-ups in one question, and one
  question: cut over or not.

## Limits

- Budget: 40 US dollars of model cost in all. Stop and ask the owner at
  60.
- Tests: each test file timed once, nothing rerun to see whether it
  passes, no command over 10 minutes.
- Change nothing in `govkit/` outside `govkit/audit/`, nothing in
  `legacy/`, and nothing in the other repository.
- Never pipe, cut or redirect a `bin/govkit` command.
- Keep the owner posted with one short line at each step, as `AGENTS.md`
  asks, and name things in plain words with any code in brackets after.
