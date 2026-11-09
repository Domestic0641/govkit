# Plan Review: reduce-session-launch-friction

## Round 1 — Preflight (automatic from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate in this session.
- **Placement:** branch `change/reduce-session-launch-friction`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/reduce-session-launch-friction`,
  trusted base `9fd9aedd` (= `origin/main`), plan checkpoint `63a79561`, clean.
- **Complete-plan readiness:** `isPlanningComplete: true`; proposal, design,
  `specs/governed-work/spec.md` and `tasks.md` present; strict change
  validation passes.
- **Practice archive** (`--target-ref origin/main`): `specs-invalid` on
  `openspec/specs/governed-work/spec.md`. Three merged requirements exceed the
  500-character strict limit: "Launch approval comes from a named owner
  source", "Non-change governed entries launch into the default workspace" and
  "Paseo launches are Linux-local only and fall back to the manual handoff".
  The accepted spec at base validates, so the delta introduced them.

### Stage 2

- **P1-1 (plan defect, archive rehearsal):** shorten the three modified
  requirement statements by moving their enumerations into scenarios.
  Disposition: accepted. Class: wording/structure only; protected meaning
  preserved (same approval sources, same default-workspace and default-branch
  rules, same list of documented limits). Route: Change Update in this
  session, then Plan Review round 2. Expected coverage: `bounded` for the
  correction; the plan has not yet had substantive Stage 1, so round 2 reviews
  it as `new`.

### Change Update result

P1-1 applied in `4baec1ea`. The three requirement statements now keep their
enumerations in scenarios. Strict validation passes.

## Round 2 — Preflight, isolated Stage 1, Stage 2

- **Entry provenance:** automatic (continuation of round 1 correction).
- **Placement:** same branch and worktree, base `9fd9aedd`, checkpoint
  `4baec1ea`, clean.
- **Practice archive** (`--target-ref origin/main`): `passed`.
- **Coverage / rigor:** `new` (first substantive review), Focused. The change
  alters approval and retry rules, which are permission factors.
- **Stage 1:** isolated, automatic. Helper `start --kind plan --coverage new
  --round 2`; role `plan-reviewer` default tier from the host layer,
  `claude-bridge/claude-opus-5-5` / `medium`, provider `pi-reviewer`, session
  `e1157adc-4dbf-4868-a92d-86ca25389899`, status `completed`, validation
  without problems, cleanup done. The full result is kept at
  `~/.cache/osgk-handoff/reduce-session-launch-friction/plan-review-r2.json`
  (host-local). It is usable: nine findings with evidence and limitations.

### Stage 2 dispositions

Every item below is accepted and keeps the owner-confirmed protected meaning
(proposal *Origin*, items 1–6). The route is Change Update in this session,
then Plan Review round 3. Expected coverage is `bounded`: these are
corrections inside the plan's framing.

- **R2-1 Rerun after an uncertain start (high).** Accepted. Owner item 5 says
  that when a start may have happened, the marker and adoption check runs
  first. The plan treated the helper's in-call check as enough, but that
  check is what produces `ambiguous`. Correction: the agent does not rerun
  straight after an `ambiguous`, `launch-outcome-unknown` or unreadable
  result. It waits at least 60 s and lists sessions (`paseo ls --all --json`)
  for the reported marker. If a session with that marker exists, it reports
  that session and does not rerun. Only when none exists does a rerun count
  as the next attempt. The helper itself still never retries inside a call.
  Modify the accepted "Uncertain launch outcomes are reconciled before any
  retry" requirement to say so, and record the residual risk of very late
  creation.
- **R2-2 Review values in the retry loop (medium-high).** Accepted. Coverage,
  round, `--owner-decision` and `--owner-request` problems carry no fix
  placeholder and are not auto-correctable. Add them, and `--baseline`, to
  the values a correction never changes. Add a unit test that
  `correctedCommand` never alters `--coverage` or `--round`.
- **R2-3 Unreconciled accepted owners (high).** Accepted. Add MODIFIED
  requirements:
  - "The recorded approval is owner direction for one handoff only": the
    owner's words, any note, and the handoff identity are derived from the
    entry, target, branch and checkpoint; the approval source string is
    gone.
  - "Duplicate placement records stop without repair": provisioning is
    unchanged; launches use the one record of the change's project and
    refuse otherwise.
  - "Session titles are helper-built and capped": the scenario uses
    `--note` text.
  - "Launch corrections never change approved meaning": separate the
    helper's own title correction from agent call corrections.
  Missing `--approval` reports `launch-confirmation-required` under
  `always-ask` and `approval-missing` otherwise. Correct the reconciliation
  section.
- **R2-4 Work header for `--workspace` (medium).** Accepted. Define a work
  header that names the target workspace's own identity: workspace ID, cwd,
  and its repository, branch and commit when the cwd is a Git checkout. The
  caller's identity appears only under *Source session*. The receiver
  qualifies placement against the target identity, so the accepted
  "Launched sessions still qualify placement and admission" requirement
  holds unchanged. Add a unit test of the header.
- **R2-5 Default branch (high).** Accepted with a different remedy. The owner
  asked for the default branch to come from the remote, so the plan keeps
  that, but derives it through `git remote set-head origin --auto`. That
  command asks the remote and records `origin/HEAD`, so `origin/HEAD` stays
  the only rule and every consumer (target catalog, provisioning, receiving
  sessions) sees the repaired value. Its only effect is the local
  remote-tracking ref, the same class of effect as `git fetch`. If it fails,
  the helper refuses `default-branch-unknown` and gives that command as the
  fix. This replaces the `ls-remote` fallback.
- **R2-6 Task-text rule and labelling (medium).** Accepted. One rule: an
  owner request or a confirmed plan covers the launch, including task text
  the agent writes from it. The packet labels the task truthfully:
  `## Owner-approved task` when the owner wrote or approved the text
  verbatim, and `## Task (written by the agent from the owner's request)`
  otherwise. The helper takes `--task-source owner|agent`, with `agent` as
  the default. Correct the proposal's "every authority boundary unchanged"
  line: approval coverage widens as the owner directed, including plan
  confirmation for non-change launches the plan names; protected meaning,
  acceptance, completion and publication are unchanged.
- **R2-7 Task 4.6 grep scope (high).** Accepted. Limit the grep to
  `.openspec-kit/`, `.agents/`, `AGENTS.md`, `docs/`, `tests/` and
  `openspec/specs/`; `roadmaps/` and archives are excluded.
- **R2-8 C4 proof and memory retry (medium).** Accepted.
  - Add a unit-level proof that a refusal yields a corrected command which
    then launches.
  - L4 starts from the real 9 November condition: the owner message carries
    the refusal from an earlier call and asks for the session. The evidence
    records that the error was induced.
  - The memory retry applies only when the agent actually closed a session;
    otherwise it reports the limit at once.
- **R2-9 Which forms need `--approval` (medium).** Accepted. Lifecycle,
  non-change and work starts require it. Review starts require it only under
  `always-ask`. The return route uses the lifecycle call's approval. Add a
  unit test that a review starts without it under `ask-on-escalation`.

**Minimum-sufficiency recheck:** no new capability is added. `--task-source`
is the smallest way to label task text truthfully. `set-head` replaces
`ls-remote`, which removes a network-timeout path and the rule split. The
outcome and plan baselines are otherwise unchanged.

### Change Update result (round 2 corrections)

R2-1 to R2-9 applied to `design.md`, `proposal.md`, `tasks.md` and the
delta spec. The delta adds MODIFIED requirements for the approval record,
duplicate placement, session titles, launch corrections and uncertain
outcomes. Next: Plan Review round 3, `bounded` coverage over these
corrections.

## Round 3 — bounded, presiding session

- **Placement:** checkpoint `10ea2da1`, clean; practice archive `passed`.
- **Coverage:** `bounded`, over the R2-1 to R2-9 corrections only, reviewed
  in the presiding session (the helper does not dispatch bounded rounds).
- **Stage 1 (context-integrated):** each R2 item was checked against the
  design, proposal, tasks and delta spec. Three stale references found:
  - R3-1: the design risk list still described the `ls-remote` fallback.
  - R3-2: proposal item 5 still said the existing in-call marker check runs
    first, not the delayed check.
  - R3-3: task 1.2 left `--task-source` out of `FLAGS`.
- **Stage 2:** all three accepted as wording consistency fixes inside the
  corrections, applied in this round. No new findings, and protected meaning
  is unchanged.
- **Verdict:** stable. The plan is ready for Change Execute.

## Round 4 — Stage 2 from Change Review CR3-1 (owner-approved)

- **Entry:** possible plan change from Change Review round 3, with owner
  approval "All right. Please make the change and then run it."
- **Disposition:** accepted. Change Update in this planner replaces the
  design's live-launch plan with standard live checks (*Live checks*:
  `live-check` role, scratch clones, `paseo` shim, before/after on `9fd9aedd`,
  scenarios S1–S6, claims C7–C8 added) and adds tasks 6.1–6.3. No
  requirement or delta-spec change.
- **Review (bounded, presiding):** checked the new section against the
  testing standard (model, realistic design, stubs, hiding, before/after,
  proportionality). One gap fixed: the verdict counts from the first logged
  `run`, because the shim's refusal may prompt agent retries. Residual
  disclosed: the Windows guard relies on interrupting the run and on the
  host's owner approval prompt.
- **Coverage note:** owner-directed; it follows a recorded owner decision,
  so the round count restarts.
- **Verdict:** stable. Execution authority: the owner's approval above.

## Round 5 — Stage 2 from Change Review CR4-2 (owner-approved)

- **Entry:** plan defect from Change Review round 4; owner approved option 1
  ("Approve"): rerun S1–S3 with the prompt as the first owner message of a
  plain Pi session.
- **Disposition:** accepted. *Live checks* now starts test agents through the
  Pi CLI in the scratch instead of `start --work`; task 6.4 added. No
  requirement change.
- **Review (bounded, presiding):** the shim on `PATH` comes from the
  scratch's `.pi/settings.json` `shellPath`, so it still applies to a
  CLI-started session. Hiding, model and before/after rules are unchanged.
- **Verdict:** stable.
