# Plan Review

## Round 1

- **Entry provenance:** automatic, from Change Initiate.
- **Review baseline:** `change/fix-session-launch-placement@b144eb03`, base
  `main@c23ca0ea`, clean worktree.
- **Readiness:** complete-plan readiness passed. Strict validation passed.
- **Archive rehearsal:** `passed`. The first plan checkpoint `6a822706`
  returned `specs-invalid`: the merged MODIFIED requirement was over 500
  characters. Initiate corrected it in `b144eb03` before review relied on it.
- **Coverage:** `new`. **Rigor:** Focused, because the change alters helper
  placement logic that decides where an approved session lands.
- **Stage 1 route:** isolated read-only, local, default `plan-reviewer` pair.

### Stage 1 result

Isolated reviewer on the default `plan-reviewer` pair (`claude-bridge/claude-opus-5-5`,
medium). Result `completed / review-collected`, validation problems none.
Seven findings: RF1 high, RF2–RF3 medium, RF4 low-medium, RF5 medium,
RF6–RF7 low.

### Stage 2 assessment

- **RF1, `paseo send` in D3 conflicts with the standing ban (accepted, owner decision).**
  The design was wrong. The ban in the managed block (`AGENTS.md:53`), its
  template and the requirement "Agents use the helper first and offer
  approved direct launches" covers every agent `paseo send` except the
  helper's return route. The owner must choose between:
  - (a) amending the ban, which brings the managed block, the template, the
    spec and `harness-workspaces.md:657` into scope; or
  - (b) hold, verify `Cwd`, then return the prompt for the owner to paste.
    This changes no rule.

  Recommendation: (b).
- **RF2, the no-worktree route's approval source is unstated (accepted).**
  Correction: both routes are Initiate continuations. The existing rule
  applies: approval of the confirmed planning meaning, plus the `always-ask`
  statement yes when it applies. The non-change approval rule does not apply.
  The plan states this in the design and the ADDED requirement, and adds an
  automated case.
- **RF3, the worktree checkpoint check becomes circular (accepted).**
  Verified: `place()` compares the worktree HEAD with itself.
  Proposed correction: on the worktree route, require the worktree HEAD to
  equal the primary checkout's default-branch HEAD. This is exactly the state
  right after `paseo-workspace --apply`, and a stale or advanced worktree is
  refused with the manual handoff. This needs no new option, and it is a
  protected-meaning change, so it goes to the owner with RF1.
- **RF4, the no-worktree packet drops Initiate's source-session wording (accepted).**
  Correction: use the Initiate wording on that route and assert it in
  Automated Evidence 2.
- **RF5, the direct-launch text has no faithful proof (accepted, owner decision).**
  Under (b), the rule is a narrower, safer agent procedure. The options are
  an owner waiver, or a second live scenario in the D5 fixture with the helper
  forced to refuse. Recommendation: waiver. The rule only adds a hold and a
  check before an existing step, and the cost of a forced-refusal scenario
  isn't proportionate.
- **RF6, the lookup failure path is undefined (accepted).** Correction: refuse
  with `initiate-target-lookup-failed` and the manual handoff before any Paseo
  command, with a test.
- **RF7, the `docs/testing.md` row no longer fits (accepted).** Correction:
  make task 2.3 unconditional, and record the bounded repository fixture and
  what it protects.

**Round result:** not stable. Accepted corrections go through Change Update
after the owner decides RF1, RF3 and RF5.

### Owner decisions and correction

- **RF3 and RF5:** the owner agreed ("2 and 3 agree"). RF3 adds the
  default-branch HEAD check. RF5 records the direct-launch text claim as
  waived.
- **RF1:** the owner asked why the `paseo send` ban exists, and was told that
  no record states its reason. The owner described its purpose: keep session
  management in the helper so that it follows predictable patterns. They then
  asked about enhancing the helper further. The agent proposed extending
  `--work` placement and retiring direct `paseo run`. The owner approved only
  "as long as this is the minimum sufficient solution and it's not over
  engineered". The extension failed that test, because no observed failure
  needs it. Applied option (b): hold, inspect, then give the owner the prompt.
  The ban is unchanged.
- **Change Update (bounded, this session):** RF1–RF7 applied to
  `proposal.md`, `design.md`, `tasks.md` and `specs/governed-work/spec.md`.
  Strict validation passed and the archive rehearsal passed.

## Round 2

- **Entry:** automatic return from bounded Change Update at `71ed0f96`.
  Coverage `bounded`, rigor Focused, Stage 1 in this session.
- **Readiness:** passed. Strict validation passed. Archive rehearsal `passed`.
- **Stage 1:** checked each of RF1–RF7 against the corrected proposal, design
  D1–D3, the tasks and the spec delta.
  - **RF1:** D3 and the MODIFIED requirement now forbid the agent's
    `paseo send`.
  - **RF2:** approval is stated in D2, in the requirement, and in a scenario.
  - **RF3:** the default-branch HEAD check is in D1, the requirement and a
    scenario.
  - **RF4:** the Initiate wording is in D2 and Automated Evidence 2.
  - **RF5:** the waiver is recorded as waived.
  - **RF6:** the lookup refusal is in D1, a scenario and task 1.1.
  - **RF7:** task 2.3 is unconditional.

  One wording defect: a comma splice in the ADDED requirement. It was
  corrected without changing meaning.
- **Stage 2:** no open findings. **The plan is stable.**
