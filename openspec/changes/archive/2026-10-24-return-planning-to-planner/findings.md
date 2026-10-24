# Change Review findings — return-planning-to-planner

## Round 1 — first complete delivery

### Preflight

- **Entry:** automatic, from Change Execute (frozen result at `2bd39269`, clean tree). Provenance: `automatic`.
- **Review baseline:** none before; the trusted base `74e19918` is the diff baseline. Coverage `new`; rigor Focused; isolated Stage 1 (first complete delivery).
- **Scope:** 40 changed paths (helper, tests, rules, six skills, managed block, generated HTML, this change's records). Task ledger 20/20. `openspec validate --strict`
  valid; `node --test tests/session-handoff.test.mjs` 65/65 at `2bd39269`.
- **Dispatch:** `session-handoff.mjs start --kind change --coverage new --round 1 --baseline 74e19918`, reviewer `40a8983b…` (`pi-reviewer`, `claude-bridge/claude-opus-5-5`, low), started once, archived itself
  after one result. **Execute's slip:** the command's output went through `head`, so the helper's `intake` line and its repository post-check were not seen. The result was recovered from the reviewer's
  Pi session transcript and has the required marked block ([evidence/change-review-r1-stage1-result.txt](evidence/change-review-r1-stage1-result.txt)); the working tree was clean and no leftover diff file was found
  afterwards. Treat the intake validation as unconfirmed.

### Stage 1 result (summary; full result in the evidence file)

The reviewer found the labels, return route and fallback order, `always-ask`/`always-external` handling, close-by-label, `mark-planner`, `close-source --planner` and the D8 coverage rules
match the plan, and found two material issues. It could not run git or tests and read only part of the delivery (limitations are in its result).

### Review Finding 1 — an idle executor can stay open

- **Source:** Stage 1. **Target:** `2bd39269`. **Evidence:** `design.md:227` (D7 row 5: "executors are closed by label"); `evidence.md` scenario 5; `paseo.mjs` close assembly.
- **Assessment:** confirmed. Delivered behaviour: an executor is closed only when a packet names it; Change Complete closes planners only (this is what the `change-completion` spec delta says). Run 3's executor
  `1abb227f…` stayed idle because the scratch owner sent feedback straight to the planner, so no packet named it. The proposal's motivation lists idle executors that "keep using memory".
- **Disposition:** possible plan change, **not remediated here**. The choices are an implementation correction (Complete also closes every other live labelled executor of the change, which adds an effect and a requirement) or
  a plan correction (narrow D7 row 5 and accept the leak as stated). Both change protected meaning, so Plan Review Stage 2 decides and owns any owner proposal.
- **Route:** Plan Review Stage 2, through the helper's return route to this change's planner. **Status:** resolved in Round 2 (option A delivered at `3819405a`).

### Review Finding 2 — proof ran on an earlier tip; part of D7 waived

- **Source:** Stage 1. **Target:** Automated Evidence 4.
- **2a — later commits (resolved):** `git diff --name-only bfc35954..2bd39269` lists no path outside `openspec/changes/return-planning-to-planner/` (9 record files); `session-handoff.test.mjs` is 65/65 at `2bd39269`.
  The live proof therefore covers the delivered helper, rules and skills.
- **2b — waiver and agent-played owner (accepted as a disclosed limitation):** the isolated Plan Review failed twice on the cheap pair, and Execute, acting as scratch owner, waived it; so the fresh-planner-then-isolated-review path of D3/D8
  was not shown working end to end, and every scratch owner answer came from the Execute agent. Unit tests cover the helper side of that path. This changes no delivered file, so it is not a correction.
  It goes to the owner at Human Acceptance, with the option to rerun that one scenario with a working reviewer pair.
- **Status:** 2a resolved; 2b pending the owner's weighing at Human Acceptance.

### Non-findings noted by Stage 1

Busy-planner fallback (`planner-ambiguous` until a later launch closes the idle planner) is designed behaviour in D4; adding `governance-actions.html` to Impact was an in-plan correction; the `agent-action-runtime.test.mjs` load failure is a missing
environment package.

### Acceptance state

Human Acceptance 1 is open and not inferred. Delivery is not acceptance-ready until Finding 1 is dispositioned by Plan Review Stage 2 (and, if it corrects the plan, Change Update, Plan Review and Change Execute return here).

## Round 2 — correction for Review Finding 1 (option A)

### Preflight

- **Baseline / tip:** plan `cbf77aaa` (Plan Review round 9 stable) → `3819405a` (`execute:` tasks 3.9–3.11, 4.4). **Provenance:** automatic. **Coverage:** `bounded` (a correction that adds one label lookup to an existing command and replaces nothing); Stage 1 context-integrated in the Execute session.
- **Scope packet:** `.openspec-kit/lib/session-handoff/paseo.mjs` (`closeSource --planner`), `tests/session-handoff.test.mjs`, `.openspec-kit/standards/harness-workspaces.md`, `.agents/skills/osgk-change-complete/SKILL.md`, `tasks.md`, `evidence.md`. Preserved: planner closing, per-agent checks of `closeOne`, packet source-close section, all earlier live proof (no change to the launch path).

### Stage 1 result

- Behaviour matches the `change-completion` delta and D5: idle labelled executors other than the caller are stopped and archived through the existing checks; a running one is reported `executor-running` and not stopped (test asserts no `stop`/`archive` call); planners unchanged; no-planner refusal only when no planner or executor exists. Test run: 66/66; strict validation valid; `git diff --check` clean.
- Smallest-implementation check: one extra label lookup and a status read; no new state. No overbuild found. Limitation: not re-run live, as the plan states.

### Stage 2

- **Review Finding 1 — resolved** by the delivered correction at `3819405a` (Plan Review chose option A). No new finding; no possible plan change.

### Review Finding 3 — owner direction: planner sessions must stay open (possible plan change)

- **Source:** owner feedback after round 2 (verbatim): "planner should stay open. isolated sessoins can be auto archived. complete can be a separte frehs ession if we tink that is more effiecnt than adding it to planner. but only exeucttion and isolated revie ssessions sshould get cleaned up"
- **Assessment:** contradicts delivered and planned behaviour: `close-source --planner` at Change Complete (D4/D5, `change-completion` requirement "Completion closes the change's planner", `osgk-change-complete` step 13, `harness-workspaces.md`) closes planners; D4 also closes a previous idle planner whenever a new planner starts. Complete already launches as a fresh worker session
  (`harness-workspaces.md` "Owner-approved session launch"), so the owner's Complete question needs no change. Isolated review sessions are already ended by the helper's `end`; whether any are left live is for Stage 2 to check.
- **Disposition:** possible plan change, **not remediated here**. Questions for Stage 2: remove planner closing from Complete (keep idle-executor closing); whether D4's closing of the previous planner on a new planner start also goes; whether isolated review sessions are always archived.
- **Route:** Plan Review Stage 2 via the helper's return route. **Status:** open. Delivery from round 2 is stable against the current plan but is superseded in part if the plan changes.

### Acceptance state

Delivery is stable. Human Acceptance 1 stays open and is not inferred; Finding 2b remains for the owner's weighing there.

## Change Review round 3 (delivery 2ebe3bb3, tasks 5.1–5.6, design D9)

- **Provenance:** automatic; Execute returned the delivery to this planner with `start --entry osgk-change-review` (the D9 route itself). Coverage `bounded` (return after a review correction); Stage 1 context-integrated in this planner; round 3 of the current count.
- **Stage 1 / Stage 2:** helper, CLI, standards and five skills match D9: `osgk-change-review` is a planner entry on the return route; return packets name no executor; an Execute launch names only older idle executors; `close-source --planner` and the abandonment command are gone; Change Review Preflight runs in the planner; completion is asked as one question with Human Acceptance; Complete has no close step. `node --test tests/session-handoff.test.mjs` 65 pass; strict validation valid. D9-L observations 1–5 are supported within tested conditions (cheap pair, scratch owner answered by the Execute agent, hand-started planner).
- **R3-1 (nonblocking, corrected here, record-only):** the captured `evidence/d9l-s*.txt` files had trailing whitespace, so `git diff --check b30d8ab9..HEAD` failed although Execute reported it clean (its check covered the working tree only). Stripped the trailing whitespace; content otherwise unchanged; range check now clean.
- **R3-2 (owner decision, not a delivery defect):** practice archive against `main` reports `merge-conflict` on `.agents/skills/osgk-plan-review/SKILL.md`, `mechanical: false`. `main` (archived `reset-review-round-count-on-owner-request`) rewrote the round-count text in step 3 and the Stage 2 round bullet; this branch also edits that file. Change Complete will give a judged stop on it. Needs an owner-approved merge of `main` into this branch keeping both meanings, then a bounded review of the merge.
- **Result:** stable; acceptance ready subject to R3-2.

## Change Review round 1 of a new count (after owner direction; delivery 16208b77, tasks 6.1–6.4, design D10–D11)

- **Provenance:** automatic return to this planner via `start --entry osgk-change-review`. Coverage `bounded`; Stage 1 context-integrated.
- **Stage 1 / Stage 2:** `buildTitle` produces `<Kind> #<n> [<marker>]` with kinds Plan/Execute/Complete/Review/Work; planner entries map to Plan; `review.mjs` passes Review; numbering counts only same-kind titles in the cwd; unreadable listing drops the number. The `main` merge (262630d7) keeps `main`'s round-count text and this branch's planner-return sentence in `osgk-plan-review/SKILL.md`. No findings.
- **Result:** stable; acceptance ready.
