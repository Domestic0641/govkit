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
- **Route:** Plan Review Stage 2, through the helper's return route to this change's planner. **Status:** open.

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
