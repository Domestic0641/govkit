# Live-check design lessons

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Live-check design lessons
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The archived change `reduce-session-launch-friction` needed three Change Review
rounds before its live checks were valid. Most of the lost runs came from how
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

## Recommendation

Add these rules to the existing subsections of "Check agent behaviour live":

1. **Model.** The plan names the `live-check` role, or quotes the owner's
   override. Plan Review checks this.
2. **Prompting.** Deliver the prompt as the first owner message at the real
   entry point, never as a work-packet task.
3. **Hiding.** Start the test agent in a clean environment (for example
   `env -i` keeping only `HOME`, `PATH`, `LANG` and `TERM`), with no path to
   the real checkout, and verify both before counted runs.
4. **Apparatus dry run.** Before counted runs, dry-run each scenario's
   apparatus: the stubs refuse and log, names are unique, the workspace is the
   right kind, and nothing leaks.
5. **Fixture premise.** Check that the object the prompt refers to exists.
6. **Verdict when stubs refuse.** Judge from the first logged launch call.
7. **Regression recreation.** Check that the failure reproduces before
   budgeting before-fix runs; otherwise rely on the original record.
8. **Budget.** Budget and disclose reruns caused by invalid apparatus. These
   are distinct from the rule never to retry a completed failed run.
9. **Unchanged-surface failure.** A single failure caused by a surface the
   change did not touch is inconclusive; allow one confirming run.
10. **Records.** Keep sanitized transcripts, or their durable location, with
    the change records.
11. **Paseo cleanup.** After each scenario, remove every Paseo project,
    workspace and agent it registered (for example `paseo project delete`,
    which also deletes the project's workspaces). Give scratch names a
    recognisable unique prefix so cleanup is safe and names never collide with
    earlier runs. Before the batch ends, confirm with `paseo project ls` and
    `paseo ls` that nothing remains, and list anything that could not be
    removed in the change's `evidence.md`.

## Alternatives considered

- **Tooling (a reusable shim and scratch builder).** It would enforce lessons
  3-6 and 11 mechanically, but adds a maintained surface before the rules are shown to
  be insufficient. Revisit if dry runs stay costly after the rules land.
- **Leave the standard unchanged.** The general aims already exist, yet this
  change still lost two review rounds to the gaps.

## Boundaries and open points

- Rule edits inside the existing section only; no new tooling.
- Lesson 10 must be reconciled with the current rule not to commit raw
  transcripts. The likely form is sanitized excerpts or a durable location,
  never raw streams.
- Lesson 8 must fit the existing retry allowance for test defects.
- The later change decides the exact wording and placement.

## Related proposals and roadmap fit

This builds on the archived packet
`improvements/archive/2026-10-21-require-minimal-live-behaviour-checks`, which
introduced the live-check section. No active packet overlaps. No roadmap
objective clearly owns it; it can be planned as a standalone change.

## Revisit conditions

Revisit if the standard's live-check section is rewritten, or if a later
change shows that rules alone do not prevent these apparatus defects.
