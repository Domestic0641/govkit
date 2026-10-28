# Design Workshop Draft v0 (2026-10-17/18), condensed record

Kit checkpoint inspected: `main@03251620be438864f854784f398735cc6676e73a`
(equal to the advisory packet's checkpoint in `inbox/`). Active changes at
that time: `proportional-fresh-context-review-routing` (item 3b, Plan Review
round 3, stopped at the convergence limit awaiting an owner decision);
`classify-governance-failure-recovery` (recovery classes `retry-safe`,
`re-establish`, `new-session`, `owner-action`, `stop`);
`resume-completion-after-unrehearsed-archive`.

## 1. Accepted vs proposed, where the packet's sketch conflicted

| Point | Accepted today | Proposed (3b / roadmap) |
|---|---|---|
| Initiate → Plan Review | Review continues in the planner's session; automatic new plan at Focused+ sends Stage 1 to a contained read-only `pi-reviewer`; Plan Review never launches a replacement agent | Initiate decides placement and launches one fresh review session running both stages |
| Execute → Change Review | Preflight in the Execute session; isolation → fresh planner session which then dispatches the contained Stage 1 (double launch) | One fresh review session |
| Plan problem found in Change Review | Update → Plan Review → Execute → originating Change Review | Fresh review runs Update itself; same-context review sends it by finding reference to a fresh planning session; no return to the originating review |
| Acceptance → Complete | Acceptance does not approve the Complete launch | Item 4: one combined request per decision point |
| Item 4 shape | — | One shared transition action with routes; owner's newer idea: workflow-specific invocations over shared primitives |

## 2. Key design positions

- **Placement is decided once, where the work arrives.** For automatic edges the
  sender decides as part of its exit disposition; for owner requests the
  receiver's `enter` decides. The receiver only verifies. Neither side both
  launches and reviews.
- **Stage 1 and Stage 2 are one action.** No authority, effect or session
  boundary between them.
- **Owner replies are entry routes of the asking action.** No separate
  owner-attention engine. Silence, refusal or changed scope authorizes nothing.
- **Session origin (mandate) seeds the first turn and gives lineage.** It does
  not replace per-turn Governance binding, which answers a different question
  (is a determination validated in this session still current). A fork or
  copied session fails the `sessionId` check and is ignored.
- **Edges = routes of one shared `lifecycle.handoff` command**, declared by the
  source workflow. The graph is a generated projection of the route table
  (the kit's catalog generator already renders routes as journeys).
- **Dashboard first slice is a read-only CLI report** over origin entries,
  disposition records (`osgk.action`) and repository records. "Needs my
  decision" = latest disposition is an owner request with no later reply route.

## 3. Cross-cutting contracts (v0)

Session origin `osgk.session-origin/v0`: sessionId (must equal own header id),
parentSessionId, launchAttemptId (two-sided link), edge, receiver, target
(candidate, not frame), checkpoint, authorityRef (locators only; cf. 3b
finding R3-3), approval, profile, context manifest.

Context policy: default = repository at checkpoint + packet (route and
references only). Exceptions: `meaning.confirmed` carries a source-session
reference (accepted today; retired once meaning is written to the repo);
planning-problem edges carry a committed finding reference; owner feedback
may be passed verbatim. Never planning context into Execute/fresh review, never
execution context into planning.

Owner request: target, checkpoint, askingAction, session, kind
(reserved-authority | direction | blocker | launch-escalation), question,
whyYou, recommendation, options{choice,effects,limits}, evidence, resumes
(action#route).

## 4. Decision register

| # | Decision | Recommendation |
|---|---|---|
| D1 | Item 4 shape | One shared `lifecycle.handoff` command; workflow-owned edge declarations |
| D2 | Session mandate | Seed + lineage only; keep per-turn binding |
| D3 | Same-session edges through the handoff command? | Eventually yes (records dispositions); first slice fresh edges only |
| D4 | Single source of truth | Command routes + action YAML; graph generated |
| D5 | Rigor at launch for new coverage | Drop it: new is always fresh; the fresh reviewer sets rigor (input to 3b) |

Complexity rejected: effect boxes as nodes; Stage 1/2 split; owner-attention
engine; standalone design-schema registry; per-task Execute actions.
Counter-challenge: `change-complete.integrate` may need more boundaries.

## 5. Change Initiate decomposition (owner direction, 2026-10-18)

Stages, all in one planning session unless noted:

1. `change-initiate.frame-objective` — narrow to the smallest independent
   objective, definition of done, success measures, essential elements; a
   sequence of objectives goes to Roadmap Develop. **Approval 1: objective.**
   Writes `proposal.md` as the human's requirements. Creates/uses the change
   worktree + skeleton so Governance can see the target.
2. `change-initiate.plan-exploration` — proportional exploration plan (repo,
   external research, bounded experiment); delegate vs do-it-here. Owner stop
   only for cost/effects/real experiments.
3. `exploration.run` — read-only; same session when minimal, fresh explorer
   session when large (structured handoff: objective + plan, no transcript).
   Writes findings.
4. `change-initiate.propose-meaning` — objective + solution = protected
   meaning, written as `design.md`; names agents and launch sequence.
   **Approval 2: protected meaning (+agents +launch +execute-after-stable-review).**
5. `change-initiate.author` — specs, tasks, validation, `initiate:` checkpoint;
   automatic handoff `plan.complete`.

Owner direction: worktree at the start of Initiate; proposal = objective
(human requirements), design = protected meaning (generated from exploration);
routine gates = objective, meaning, (execute unless pre-covered), acceptance
+ completion; escalation and reserved publication stay conditional.

Accepted support already present: `change-initiation` requirements "Adaptive
upstream planning workflow" (scaffold via upstream New before any artifact),
"Initiation compares the objective, proposed outcome, and plan", "Initiation
selects the upstream cadence", "New-change initiation qualifies runtime then
provisions the canonical branch". Consequence to accept: Evidence & Acceptance
Plan and Capabilities move from proposal to design (Plan Review readiness
checks reference them).

## 6. Specs tied to actions

Keep one normative home, `openspec/specs/`, but make the capability taxonomy
the action catalog: one capability per action and per shared rule. Two
namespaces: `engine/*` (action schema, dispositions, effects, origin and
owner-request records, release machinery) and `norms/*` (what the agent must
do per action). The engine never knows a norm's content, only its shape; the
catalog validator checks that every effect/disposition/fact a norm references
exists in the engine. One engine, one norm set now; swappable norm packs are a
later product decision that this layering keeps possible.

## 7. Editor

Now: YAML cards + generated Mermaid/HTML in this workspace. Later, if wanted:
a browser IDE bound only to the private network interface, opening a roadmap
worktree. Host at inspection: aarch64, ~9 GiB free RAM, Docker present, no
browser IDE installed, one port already in use on that interface.

## 8. Route into the kit

Roadmap Develop on `cli-agent-actions` (its architecture brief names this
"deferred planning exercise"); a bounded handoffs-roadmap revision for item 4
if D1 is adopted; D5 as owner feedback to 3b. Separately authorized; nothing
follows from this workspace automatically.
