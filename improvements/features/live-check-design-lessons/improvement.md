# Live-check design lessons

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Live-check design lessons
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The archived change `reduce-session-launch-friction` needed three Change Review
rounds before its live checks were valid. A downstream project's change,
`add-approved-job-runs-and-ledger`, later hit further gaps: two run-budget
escalations, an extra Change Review check and a model correction. Most of the lost runs came from how
the checks were designed and run, not from the behaviour under test. The
"Check agent behaviour live" section of
`.openspec-kit/standards/testing-and-evidence.md` states the general aims
(hide the test, confirm the premise, keep invalid runs) but does not name these
failure modes or how to prevent them.

The desired outcome is that a planner following the standard designs a live
check that is valid on its first counted run, and that reviewers can confirm
its verdicts from the change records.

## Current understanding and evidence

[`evidence.md`](evidence.md) maps each lesson to its source in the archived
change's `findings.md` (rounds 3-5) and `evidence.md` (tasks 6.1-6.4). In
brief:

- the plan named a direct model pair instead of the `live-check` role, with no
  quoted owner override;
- test agents received the prompt as a work-packet task, so they did the work
  themselves instead of acting as a parent session (CR4-1, CR4-2);
- the rerun found four apparatus defects: inherited `PASEO_*` and `OSGK_*`
  variables led the agents to the real change and its plan, a scratch
  workspace was the wrong kind, project names collided with stale records, and
  two workspaces shared one title;
- the scratch Paseo project records were left on the host after the runs;
- one claim was not shown because the fixture had nothing for the prompt to
  act on;
- a before-fix baseline did not reproduce, so its runs added little;
- one after-fix failure came from the model misreading a standard the change
  did not touch, and a single run could not settle it;
- the raw transcripts stayed in host-local temporary storage, outside the
  change records.

The downstream change added these lessons:

- the behaviour needed an owner reply partway through, but agents may not use
  `paseo send`; the plan had to improvise a split into two sessions;
- launching was the behaviour under test, so launchers could not refuse;
- one test reviewer ran on a model outside the approved roles;
- an automated plan reviewer failed a legitimate pre-approval plan, and a
  millisecond timing check failed on tiny tables, so runs failed on setup
  rather than behaviour;
- skill fixes made between runs clashed with the rule that a repair reacting to
  an observed result needs a new owner decision, and two budgets ran out;
- one agent polled in its own loop for 20 minutes after its review had failed;
- one criterion named a session that stopped before the point it was meant to
  prove.

## Recommendation

Add these rules to the existing subsections of "Check agent behaviour live":

1. **Model.** The plan names the `live-check` role, or quotes the owner's
   override. Plan Review checks this. Sessions the test agent starts, such as
   workers and reviewers, also use the project's real role models.
2. **Prompting.** Deliver the prompt as the first owner message at the real
   entry point, never as a work-packet task.
3. **Hiding.** Start the test agent in a clean environment (for example
   `env -i` keeping only `HOME`, `PATH`, `LANG` and `TERM`), with no path to
   the real checkout, and verify both before counted runs.
4. **Apparatus dry run.** Before counted runs, dry-run each scenario's
   apparatus: the stubs refuse and log, names are unique, the workspace is the
   right kind, and nothing leaks.
5. **Fixture premise.** Check that the object the prompt refers to exists, and
   that every automated gate on the scenario's path accepts the scenario's
   legitimate pre-approval state.
6. **Verdict when stubs refuse.** Judge from the first logged launch call.
7. **Regression recreation.** Check that the failure reproduces before
   budgeting before-fix runs; otherwise rely on the original record.
8. **Budget.** Budget and disclose reruns caused by invalid apparatus. These
   are distinct from the rule never to retry a completed failed run.
9. **Unchanged-surface failure.** A single failure caused by a surface the
   change did not touch is inconclusive; allow one confirming run. Treat
   instability in the test environment, such as timing noise, as part of the
   premise check: choose fixtures that avoid it, and record its failures apart
   from behaviour failures.
10. **Records.** Keep sanitized transcripts, or their durable location, with
    the change records.
11. **Paseo cleanup.** After each scenario, remove every Paseo project,
    workspace and agent it registered (for example `paseo project delete`,
    which also deletes the project's workspaces). Give scratch names a
    recognisable unique prefix so cleanup is safe and names never collide with
    earlier runs. Before the batch ends, confirm with `paseo project ls` and
    `paseo ls` that nothing remains, and list anything that could not be
    removed in the change's `evidence.md`.
12. **Owner replies.** Provide a sanctioned way to give scripted owner replies
    partway through a test without `paseo send`, such as a split resume: one
    session stops, and a fresh session resumes from durable state with the
    reply in its prompt. State the limit: a split cannot show the agent
    waiting inside one conversation.
13. **Real launches.** When launching is the behaviour under test, use a
    bounded real-launch variant instead of refusing stubs: name the allowed
    models, cap the number of sessions, and tear down every started session
    under rule 11.
14. **Proof point.** Each claim names the exact message or file that proves
    it, and the scenario must reach that point.
15. **Fixes inside a budget.** State when the instruction under test may be
    corrected between runs (a known cause, with claims and criteria
    unchanged), and when the correction needs a new owner decision.
16. **Run limits.** Give each run a wall-clock limit. The test agent waits
    through the project's status command, not its own polling loop.

### Proportion and decidability

The archived change `test-sonnet-progress-reporting-mechanisms` (2026-11-12)
showed the opposite failure: too much apparatus for a low-risk check, and a
design that could not decide its question. Lessons 1-16 add apparatus; the
rules below limit when that apparatus is needed at all. The later change must
keep both.

17. **Proportionate route.** For a low-risk change to agent instructions, the
    default live check is a bounded real-use observation on the change branch:
    make the change and watch the real workflow run. Use a scratch copy,
    fixture and hidden test only when the check involves authority, safety,
    external effects, or behaviour that knowing about the test would change.
    This resolves the conflict between "Select the least elaborate faithful
    method", which ranks a real-use observation above a fixture, and
    "Realistic design", which requires a scratch copy and fixture commit for
    every live check.
18. **Decidability check.** Before any paid run, state which result means yes
    and which means no, and check that the arms can be compared: the same run
    count and the same setup apart from the thing under test. A known
    difference between arms that could change the verdict stops the plan; it
    is not recorded as an accepted limitation.
19. **Gates include the pre-integration check.** "The same gates the agent
    will run" includes the project's declared pre-integration check, run on
    the candidate commit before any counted session.

### Spend ladder and review

The dagster-etl change `simplify-etl-change-to-toolkit` (2026-11-13) ran an
end-of-change proof that cost a paid 1.5-hour run and failed three of five
criteria. Two failures were in the proof, not the product: the planted faults
never reached the frozen plans, and two criteria read data sources that could
not show the result. The standard already had most of the needed rules (the
least elaborate faithful method, short loops, a SETUP-OK preflight, the Proof
Method Gate), but nothing in planning or review made anyone apply them, and
Plan Review findings only ever added apparatus. Lessons 4, 5, 14 and 17-19
cover parts of this; the rules below cover the rest.

20. **Spend ladder.** Any proof that costs paid model time or more than a few
    minutes climbs a ladder, and each rung must pass before the next one is
    paid for: free deterministic checks; a scripted, model-free rehearsal of
    the whole loop; the smallest paid live probe (one unit, a short wall-clock
    cap); then the counted run, once, under a watchdog that stops at the first
    lost criterion. The method order picks a method; the ladder decides when
    to spend on it.
21. **Plan Review checks proportion.** Plan Review asks whether the proof
    triggers the Proof Method Gate and whether the gate was filled in, what the
    cheapest first failure is, and which apparatus could be removed. A review
    finding that adds apparatus names the risk it reduces. The proof-reset
    warning "review findings that keep enlarging the mechanism" applies during
    Plan Review, not only after evidence arrives.
22. **Measured sources and a tested checker.** Each criterion names its data
    source, and the plan checks that the source is complete for the whole run
    (for example, not a windowed log). The checker must pass on real dry-run
    output before a counted run, not only on hand-made records. This applies
    to pass/fail checkers, not only to scored experiments.
23. **Setup iterates; the counted run does not.** Fixes to setup, fixtures and
    the checker are free and unlimited until the dry run is clean, and need no
    owner decision while the claims and criteria stay unchanged. The counted
    run happens once, against criteria fixed beforehand. A run spoiled by its
    setup is recorded as **invalid (setup)**, never as a product failure or a
    pass. This narrows lesson 15.
24. **Early real use.** Task order puts a real-use probe on one real unit as
    soon as the core path works, before the remaining tasks, so a design flaw
    surfaces while it is still cheap to fix.
25. **Trust through openness.** When the owner wants proof they can trust,
    prefer a small, open check the owner can re-run over anti-gaming apparatus
    such as hidden fault files, integrity hashes and disclosure scans. Use
    that apparatus only for a named adversarial risk.

## Alternatives considered

- **Tooling (a reusable shim and scratch builder).** It would enforce lessons
  3-6 and 11 mechanically, but adds a maintained surface before the rules are shown to
  be insufficient. Revisit if dry runs stay costly after the rules land, or
  if split resumes prove too weak and a harness-owned scripted-reply route is
  needed.
- **Leave the standard unchanged.** The general aims already exist, yet this
  change still lost two review rounds to the gaps.

## Boundaries and open points

- Rule edits inside the existing section, including its relationship to
  "Select the least elaborate faithful method", plus the Plan Review checks in
  lesson 21; no new tooling.
- Lesson 10 must be reconciled with the current rule not to commit raw
  transcripts. The owner has said they do not mind session logs being
  committed (2026-11-13), so the later change may allow committed logs after
  a sensitive-information check, instead of excerpts only.
- Lesson 8 must fit the existing retry allowance for test defects.
- Lesson 15 must be reconciled with the current rule that a repair reacting
  to an observed result needs a new owner decision. Lesson 23 proposes the
  split: setup fixes are free, counted-run repairs need the decision.
- Lessons 20-22 touch Plan Review and planning, not only the testing standard.
  The later change decides whether they live in the standard, the Plan Review
  skill, or both.
- Lesson 13 needs a teardown check the runner can carry out.
- The later change decides the exact wording and placement.

## Related proposals and roadmap fit

This builds on the archived packet
`improvements/archive/2026-10-21-require-minimal-live-behaviour-checks`, which
introduced the live-check section. No active packet overlaps. No roadmap
objective clearly owns it; it can be planned as a standalone change.

## Revisit conditions

Revisit if the standard's live-check section is rewritten, or if a later
change shows that rules alone do not prevent these apparatus defects. Revisit
rule 17 if a check run on a change branch leaks or confounds a result that a
scratch copy would have protected.
