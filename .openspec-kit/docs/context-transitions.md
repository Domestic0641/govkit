# Context at each transition (draft for discussion)

Principle 13 asks four questions at every move from one action to the next:
is a fresh context needed, should context come from an earlier session, what
intelligence is needed, or does the work simply continue here. The action
that invokes the next one makes this decision at its disposition (principle
13). This page answers the questions for the change lifecycle, so the owner can correct the answers
before any card is converted.

Each row says where its answer comes from:

- **kit**: accepted kit text today, mainly `harness-workspaces.md`
  ("Owner-approved session launch", "Model roles") and `review-and-response.md`
  ("Classify the review scope and choose Stage 1");
- **owner**: owner direction recorded in this workspace;
- **open**: not decided; the question is listed at the bottom.

"Planner", "executor", "reviewer", "explorer" and "worker" are roles
(principle 10). Intelligence names the model role in
`.openspec-kit/config/model-roles.yaml` where one exists.

| # | Transition | Context | Intelligence | Why | From |
|---|---|---|---|---|---|
| 1 | Owner's request → frame objective | Current session when the conversation that led here holds the intent; otherwise a fresh planner session | planner | The owner's intent is the input; don't lose it, don't carry unrelated context | kit (fresh offered on entry), owner |
| 2 | Frame objective → research plan | Same session | planner | Same role, same context | owner |
| 3 | Research plan → research run | Same session when small; fresh explorer when large. The explorer gets the approved objective and the plan only | explorer: the worker profile; its model is a model-role choice | Efficiency: keep the planner's context for judgment | owner |
| 4 | Research run (fresh) → propose meaning | Back to the planner's context: the planner session, or a fork of it, receives the findings | planner | The planner owns the decision; findings are input to it | owner; mechanism open (Q2) |
| 5 | Propose meaning → author | Same session | planner | Same role; writing records what was just approved | owner |
| 6 | Author → Plan Review preflight | Same (producing) session | planner | Preflight needs to know exactly what was produced | kit, owner |
| 7 | Preflight → Stage 1 | Decided by Preflight from coverage and rigor: an automatic new or effectively new review at Focused rigor or above goes to a fresh, read-only reviewer; Verification rigor, bounded coverage and an owner-entered review stay in context | plan-reviewer when fresh | Review effort and independence follow the stakes | kit (kept as is by the owner, 2026-10-19) |
| 8 | Stage 1 → Stage 2 (plan) | Kit today: the planner presides over Stage 2 in its own session. Whether that is more effective than a fresh context is open | planner | Findings are dispositioned by the role that owns the plan | kit; effectiveness open (Q4). The paused 3b change proposed a fresh session |
| 9 | Stage 2 → Change Update | Same planner context. A fresh planner, possibly stronger, only when the correction is a dramatic change of direction showing the planner was on the wrong path | planner, or stronger | Role continuity unless that context is the problem | kit (Update never moves), owner (the exception) |
| 10 | Change Update → Plan Review again | Same session; Stage 1 as in row 7 | planner | As rows 6 and 7 | kit |
| 11 | Plan accepted → Execute | A fresh executor session. For a simple change, one that `review.isolation` gives no isolated review, execution may run in the planner's session (rule `work.handed-on`, "A simple change in one session"; `change.execute` has Context `either` since roadmap item M3) | worker when fresh | The plan must be executable from the repository alone in both forms | owner, 2026-11-20 (was: fresh executor session; kit, owner) |
| 12 | Execute supervisor → worker | Here when the unit is small or the next units depend on it; a fresh worker with a bounded, structured assignment otherwise (rule `work.handed-on`; `execute.worker` has Context `either` since roadmap item M3) | worker when fresh | Efficiency: a fresh worker needs only its assignment | owner, 2026-11-20 (was: fresh worker; owner) |
| 13 | Execute → Change Review preflight | Same Execute session | worker | Preflight needs to know exactly what was delivered | kit |
| 14 | Preflight → Stage 1 (delivery) | Fresh for new or effectively new delivery; same context for a bounded fix | planner (kit mapping; Q5) | As row 7 | kit |
| 15 | Stage 1 → Stage 2 (delivery) | Open: the executor's context, or the planner's (fork) | open | Delivery is judged against the plan | open (Q1) |
| 16 | Change Review → implementation fix | Back to the executor's context (same session or a fork), unless that context is the problem | worker | The executor fixes delivery; review never implements | owner; 3b rule 4 is consistent |
| 17 | Change Review → planning problem | Planner's context (fork), then Change Update, Plan Review and a fresh Execute | planner | The executor never changes the plan | kit, owner |
| 18 | Change Review → Complete | Fresh session | worker | Mostly mechanical; no planning context needed | kit |

Roadmap Develop and Improvement Capture follow rows 1–10 with their own
actions. Today the kit leaves both manual.

## Open questions

- **Q1. Who dispositions delivery findings?** The executor's context (it knows
  the delivery) or a fork of the planner's (it owns the plan the delivery is
  judged against)? The kit today moves to a fresh planner session when Stage 1
  is isolated.
- **Q2. Fork or wait?** When work is delegated (an explorer, a reviewer, a
  worker), does the delegating session wait for the result, as the kit's
  isolated reviewer works today? Or does it end, with a fork of it receiving
  the result later? Pi supports `pi --fork <session>`; the kit doesn't use it
  yet.
- **Q3. Explorer intelligence.** Planner level, or lower for bounded reading?
  The kit has no explorer role. *Answered (owner, 2026-11-02, A3): no explorer profile; research and discovery go to the cheap delegated worker (research.execute on the worker profile), and its model is a model-role choice.*
- **Q4. Is Stage 2 more effective in the planner's context?** For: the
  planner knows the owner's intent, the rationale and the rejected
  alternatives, so it can tell a real defect from a settled choice, and the
  correction lands where the plan's reasoning lives. Against: a planner may
  defend its own choices and dismiss findings that challenge them. Stage 1's
  independence and the duty to disposition every finding with reasons limit
  that risk; they don't remove it. One way to answer it: compare past Stage 2
  dispositions in archived changes with what later rounds or delivery
  showed.
- **Q5. Change Review's reviewer role.** The kit maps isolated Change Review
  Stage 1 to `planner`, not `plan-reviewer`.
- **Q6. What counts as a "dramatic change of direction"?** Proposal: Stage 2
  finds that the objective or the chosen solution was wrong, not merely
  incomplete.
