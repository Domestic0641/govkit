# Evidence: classify-governance-failure-recovery

## 1.1 Reproduction (before any production edit, base `0f0bf39a`)

- **Fixture:** `tests/pi-extension.test.mjs` "Automated Evidence 1"
  (shared `recoveryFixture`). It establishes GOVERNED in a copied project,
  edits `.openspec-kit/templates/agents-block.md`, then sends the next owner
  message.
- **Command:** `node --test --test-name-pattern='Automated Evidence 1' tests/pi-extension.test.mjs`
- **Observed on unchanged code:**
  - delivered to the agent: `Automatic Governance instructions are unavailable (osgk-context-projection-unavailable)`;
  - recorded `osgk.cgf-failed` diagnostics:
    `osgk-context-binding-changed`, then `osgk-context-receipt-uncertain`.
- **Meaning:** the template/system-prompt mismatch in `qualifiedKernel`
  raises `binding-changed` inside `prepareDelivery`. The `context` handler
  then adds a follow-on `receipt-uncertain`, and the agent sees only the
  generic code. This confirms RF-1 and the reported symptom.

## 2.1 Diverged rules (D0) — Automated Evidence 1

- **Code:** `qualifiedKernel` returns `{kernel, rulesDiverged}`, which has
  three outcomes:
  - **match:** the kernel matches the template, as before;
  - **diverged:** the system prompt has the managed-block marker but the
    kernel no longer matches;
  - **absent:** no marker, which throws `binding-changed` /
    `system-prompt-missing`.

  The binding records `rulesDiverged`. The retained check then needs only the
  marker. The delivery body and `withinTurnReminder` start with the
  divergence warning.
- **Tests:** `tests/pi-extension.test.mjs`
  - "Automated Evidence 1: diverged rules warn and continue, absent rules
    fail closed";
  - "Automated Evidence 1: a session without the OSGK managed block fails
    closed".
- **Command:** `node --test --test-name-pattern='Automated Evidence 1' tests/pi-extension.test.mjs`
  passes 2/2.
- **Observed:**
  - after a template edit, the next owner message delivers normal
    instructions that start with the warning, and records no failure;
  - the later request's reminder also starts with the warning;
  - a session with no marker fails on two consecutive messages with
    `osgk-context-binding-changed: system-prompt-missing`, class
    `new-session`.
- **Discovery:** `agents-block.md` is part of the action source identity.
  The owner message after an edit therefore adopts current source and starts
  without state, which is existing adoption behavior ("earlier state is not
  silently rebound at adoption"). D0 changes only the kernel check, so that
  adoption now succeeds with the warning instead of failing.
- **Manual recovery:** the recovery binding records `rulesDiverged` but
  delivers no message, and reminders stay suppressed while recovery keeps
  uncertainty (unchanged behavior). The test therefore proves the warning on
  that binding's reminder after the next recorded determination.
- **Assertion meaning:** the stale-kernel test in
  `tests/agent-action-runtime.test.mjs` ("missing or stale loaded kernel
  blocks…") uses a prompt with no managed block. It still blocks, now as
  `system-prompt-missing`, so its meaning is unchanged; only the asserted
  code string changed.

## 3.1 Causes travel on the error (D1) — Automated Evidence 2, per-site causes

- **Code:**
  - Each binding throw site raises `bindingChanged(cause)`. The combined
    user-ID condition is split into `history-too-long` (more than 4096) and
    `history-rewritten`.
  - The retained check is split into three causes:
    `session-or-worktree-changed`, `retained-entry-missing` and
    `system-prompt-missing`.
  - Both catches pass `osgkCause` to `markProjectionFailure`, which keeps it
    only for binding-changed and only when it's in the finite set.
  - A `prepareDelivery` failure with an `osgk-context-*` code is delivered
    under that code. Other exceptions stay
    `osgk-automatic-preparation-unavailable` with their verifier cause.
  - No check's logic changed.
- **Per-site proof:**
  - `tests/agent-action-runtime.test.mjs` "native compaction fails closed…"
    now asserts both the delivered and the recorded `cause` for each variant:
    - five state variants give `state-result-mismatch`;
    - kernel missing gives `system-prompt-missing`;
    - session and worktree changes give `session-or-worktree-changed`;
    - a missing delivery entry gives `retained-entry-missing`.
  - `tests/pi-extension.test.mjs` "Automated Evidence 2: history causes…"
    covers `history-rewritten` and `history-too-long`.
  - The `projectDelivery` session/worktree site uses the same cause as the
    retained check, and is covered by the "session changed" variant's
    family.
- **Commands:** both focused runs pass, 1/1 each.

## 3.2 Recovery table (D2)

- **Code:** `FAILURE_RECOVERY` and `failureRecovery(code, cause)` sit next to
  `confirmationFailureDetails` in `index.ts`. Lookup tries `code:cause`, then
  `code`, then falls back to `stop`. `confirmationFailureDetails` now takes
  both `recovery` and `fix` from the table, so there is one source.
- **Classes and meaning:** exactly the design rows. The wording was edited
  only for clarity:
  - each `re-establish` fix names the command and ends with the D2
    recurrence sentence;
  - the interruption and loaded-definition fixes keep their earlier safety
    sentences.
- **Test:** `tests/pi-extension.test.mjs` "every allowlisted and designed
  failure has an explicit recovery row" passes. It reads the allowlist from
  source, so a new allowlisted code without a row fails the test.

## 3.3 Real failure rendering and follow-on attribution (D3, D4) — Automated Evidence 3

- **Rendering:** the first line of `failureDelivery` is now
  `Automatic Governance instructions are unavailable (<code>[: <cause>]). Recovery: <class>. <fix>[ Follows from <code>[: <cause>].]`,
  followed by the unchanged safety paragraph.
  `osgk-context-projection-unavailable` is no longer emitted. A grep of
  source, tests and docs outside this change and the archive finds no
  references.
- **D1 re-delivery:** when `currentDelivery.failed` came from preparation and
  the `context` handler's follow-on is `receipt-uncertain`, the original
  failure message is re-delivered. The follow-on is still recorded.
- **D4:**
  - `markProjectionFailure` captures the previous `lastFailure` before
    updating it, and returns an origin for a receipt-uncertain follow-on or
    an exact repeat.
  - A receipt-uncertain failure takes its origin's class and fix.
  - `lastFailure` clears at the four `historyUncertain = false` sites. It is
    kept through manual recovery.
- **`:554` check:** a re-establish (`establish` recording a determination)
  reaches `:554` and clears the origin, as the test's final step shows. No
  return to planning is needed.
- **`osgk.cgf-failed`:** the record gains an optional `cause` field, set only
  for binding-changed with a finite cause. The test asserts that the record
  has no other new keys.
- **Assertion edits (Evidence 4 rule):** in
  `tests/agent-action-runtime.test.mjs`, 12
  `osgk-context-projection-unavailable` assertions now go through
  `assertUnavailable(text, code[, cause])` with the real observed code:
  - `osgk-automatic-preparation-unavailable` at four sites;
  - `osgk-context-receipt-uncertain` at two;
  - `binding-changed` with `system-prompt-missing` at two;
  - `binding-changed` with `state-result-mismatch` at three;
  - the compaction table, with a per-variant cause.

  The "missing current state must block" check went from "an `osgk.cgf`
  message exists" to the exact code and cause. That makes it stricter, not
  weaker.
- **Test:** "Automated Evidence 3: follow-on failures name their origin
  until a recorded determination" passes.

## 3.4 Bash tool errors (D5)

- **Code:** each of the three tool errors keeps its message prefix and
  appends `. Recovery: <class>. <fix>` from the table:
  - overlap: `retry-safe`;
  - settings unreadable: `owner-action`, keeping the scope and kind words,
    with no paths;
  - input-rejection context mismatch: `re-establish`.
- **Tests:**
  - "Automated Evidence 2: Bash tool errors keep their prefix…" runs a real
    concurrent call and passes;
  - the existing settings test passes after a listed assertion edit: its expected
    message gained the recovery line. It was briefly loosened to
    `startsWith`, and restored to an exact `equal` in Change Review round 1
    (RF-4).
- **Limitation:** the input-rejection mismatch needs a forged transport that
  fails `verifiedInputRejection`. Its rendering is checked against source
  (the throw uses `recoveryLine`), and its row by the table test. No live
  fixture exercises it.

## 3.5 Runtime reload (D6): dropped under the owner-approved fallback — Automated Evidence 5

- **Origin of the failure:** `loaded-definition-mismatch` comes from
  `fact-implementation-invalid` in `facts.mjs` `validateFactDefinition`.
  The in-memory `factRegistry`, from the module that is already loaded, no
  longer matches the definitions on disk. `facts.mjs` is reached through
  static imports from `command.mjs`.
- **Probe:** a throwaway temp-dir script, not kept. Module `top.mjs`
  statically imports `leaf.mjs`.
  1. Import `top.mjs`.
  2. Edit `leaf.mjs`.
  3. Re-import `top.mjs?v=2`.
- **Observed on Node v22.23.3:**
  `{"first":"A","bustedTop":"A","nestedRefreshed":false}`. A cache-busting
  query re-evaluates only the top module, and nested static imports keep
  their cached instance.
- **Other mechanisms considered and rejected as unbounded:**
  - a process-wide `module.register` loader hook that rewrites every runtime
    URL;
  - loading the governed runtime through Pi's transitive `jiti` with
    `moduleCache: false`.

  Each changes how all governed runtime code is loaded and trusted. That is
  an architecture and trust-boundary change beyond D6.
- **Result:** D6 is dropped as the design specifies. The row
  `osgk-confirmation-attempt-unresolved:loaded-definition-mismatch` stays
  `new-session` with the existing reload fix. The explicit-row test asserts
  `confirmationFailureDetails({cause:'loaded-definition-mismatch'}).recovery === 'new-session'`.
  No production code was added for D6.

## 4.1 Restoration fixtures and class cases — Automated Evidence 2

Restoration proof for each `re-establish` row: one
`./osgk governance.confirm-frame establish`, then the next owner message
delivers qualified GOVERNED instructions.

| Row | Proof |
| --- | --- |
| `binding-changed:history-rewritten` | live: "history causes and one-step restoration" |
| `binding-changed:retained-entry-missing` | live, fault kept: "re-establishment recovers with the fault still in place" |
| `binding-changed:state-result-mismatch` | live, fault kept: "re-establishment recovers with the fault still in place" |
| `confirmation-attempt-unresolved` | live: malformed private attempt (`invalid-attempt`), then restore |
| `context-receipt-uncertain` | live: Evidence 3 (follow-on, then establish, then delivery) |
| `automatic-preparation-unavailable` | existing: `agent-action-runtime` "fresh manual recovery retires failure guidance…" |
| `context-source-changed` | existing: "authorized source edits retain Governance context…" (the next owner message adopts current source) |
| `context-receipt-unverified` | **no live proof.** It needs an owner message missing from outgoing context; the row is unchanged |
| `native-input-rejection-context-mismatch` | **no live proof.** It needs a forged rejection transport; the row is unchanged |
| `binding-changed` (no cause) | unreachable: every throw site now names a cause, so this is a defensive fallback |

**Classification outcome:** no proof failed, so the D2 rule reclassified
nothing. The table, spec scenario and docs need no reclassification edits.
The two rows without a live proof are disclosed as limitations for Change
Review. They aren't treated as passed.

**One case per remaining class:**

| Class | Case | Test |
| --- | --- | --- |
| retry-safe | Bash overlap | "Bash tool errors keep their prefix…" |
| owner-action | unreadable settings | existing settings test (exact message with `Recovery: owner-action.` and fix) |
| owner-action | native interruption before attempt | explicit-row test (`confirmationFailureDetails`) |
| re-establish | input-rejection mismatch (tool error) | source and row check only (see above) |
| new-session | session changed | Evidence 3, final step |
| new-session | rules absent | Evidence 1 absent test |
| stop | history over 4096 | "history causes…" |
| stop | body over 64 KiB | row only (`FAILURE_RECOVERY`), no live fixture |

**Command:** each focused test passes.

## 5.1 Documentation

- `.openspec-kit/docs/governance-confirmation.md`:
  - the stable-policy paragraph (formerly `:136-138`) now describes
    warn-and-continue on divergence, failure only when the managed block is
    absent, and the self-development caution;
  - `## Manual confirmation and recovery` gains a `### Recovery classes`
    subsection;
  - `## Self-development limitation` no longer says template edits cause a
    refusal.
- `.openspec-kit/docs/install-or-upgrade.md` was checked. It makes no
  divergence-refusal claim, so it needs no change.

## 5.2 Verification

- Every `tests/*.test.mjs` file was run explicitly (the directory form fails
  as a runner problem). All pass except
  `tests/governance-fact-catalog.test.mjs` "generated catalog is stable and
  check mode detects drift".
- **Pre-existing failure:** a clean detached worktree at `0f0bf39a` (the last plan commit, before any execute edit)
  shows the same failure, and
  `generate-agent-action-catalog.mjs --check` reports drift there too. The
  drift is from earlier work, not this change. The regenerated catalog was
  reverted as out of scope; it's disclosed for Change Review and not treated
  as passed.
- `openspec validate classify-governance-failure-recovery --strict`: valid.
- `git diff --check`: clean.

## Base commits

- **`c424fb5c`:** the change base (`main` when the change was scaffolded).
  Use it for delivery diffs.
- **`0f0bf39a`:** the last plan commit (D6 plan update). It has the same
  runtime and test code as `c424fb5c`. The reproduction and the
  pre-existing catalog-failure check ran there.
- **`745a90de`:** the first delivered commit, reviewed in Change Review
  round 1.

## Change Review round 1 corrections

- **RF-1:**
  - **Code:** the headline class for `osgk-automatic-preparation-unavailable`
    now comes from the attached `confirmationFailureDetails` (`recovery` and
    `fix`), so the headline and details agree. The same advice is stored on
    `lastFailure`, so a follow-on receipt uncertainty inherits it.
  - **Test:** "a changed fact definition renders new-session in the
    headline and details" edits a fact definition in the fixture. It
    asserts the `loaded-definition-mismatch` cause, `new-session` in both
    the headline and the details, and the same fix text.
- **RF-2:**
  - **Code:** a follow-on no longer replaces `lastFailure`, so a chain of
    follow-ons keeps naming the first failure and its class.
  - **Test:** Evidence 3 adds a second interrupted message and asserts it
    still says "Follows from osgk-context-binding-changed:
    state-result-mismatch".
- **Check that the new tests catch the bugs:** with `index.ts` restored to
  `745a90de`, both tests fail (0/2). With the fix, they pass.
- **RF-3:**
  - **Privacy:** the RF-1 test asserts that neither the delivered text nor
    the `osgk.cgf-failed` records contain the fixture path,
    `fact-implementation-invalid`, `Error:` or a stack frame. The record's
    `worktree` field is excluded because it is an existing, intended
    identity field.
  - **Records:** the base commits are reconciled above, and 5.2 is restated
    below.
  - **Generated views:** this change edits no action definition or catalog
    input. The catalog drift is present at `0f0bf39a`, so the catalog
    `--check` cannot pass on this branch for reasons this change didn't
    cause.
- **RF-4:** the settings assertion is an exact `equal` again, on the full
  new message (prefix, `Recovery: owner-action.` and the fix).
- **RF-5:** the next review round uses `--baseline c424fb5c`.
- **Observation (source-changed text):** at `c424fb5c`, `failureDelivery`
  rendered every code, `source-changed` included, with the same shared
  paragraph. The only change is the inserted recovery line, so the meaning
  is preserved.
- **5.2, restated:** every test file passes except the pre-existing
  catalog-drift test in `tests/governance-fact-catalog.test.mjs`. This
  change didn't cause that failure, and it is disclosed as an open
  exception, not reported as passed.

## Change Review round 2 corrections

- **Owner decisions (2026-10-17):**
  - Dropping D6 under the fallback is "fine".
  - RF2-1: "any discrepancy between the loaded AGENTS.md and the live one
    just gives an alert and asks them to read the live file". The marker
    with missing or cut-off rules therefore warns and continues, which is
    unchanged behavior. A session with no OSGK marker still fails as
    `system-prompt-missing`, as decided in round 2 planning.
  - RF2-2: the rows without a live proof stay `re-establish` as a disclosed
    limitation ("that's fine").
- **RF2-1 test:** "cut-off rules after the marker warn and continue". The
  prompt ends right after the marker, and delivery starts with the warning
  with no failure.
- **RF2-2 tests:** "re-establishment recovers with the fault still in
  place".
  - `retained-entry-missing`: the delivery entries stay hidden.
  - `state-result-mismatch`: the state result is stripped from every later
    context.
  - Each recovers after one `establish` and the next owner message, which
    delivers GOVERNED instructions.

  The earlier, weaker proofs are superseded. `receipt-unverified` and
  `input-rejection-mismatch` remain without a live proof, as the owner
  decided.
- **RF2-3:**
  - **Link check:** a local relative-link and anchor check of
    `governance-confirmation.md` passes, with 23 links and none broken.
  - **D0–D2 walkthrough:**
    - D0: the stable-policy paragraph and the self-development section
      match the three outcomes.
    - D1: the docs give the per-cause format.
    - D2: the Recovery classes table matches the `FAILURE_RECOVERY` classes,
      and the docs say the table is the source.
- **RF2-4:**
  - The "fails only" sentence is scoped to the rules checks.
  - Follow-on attribution is scoped to receipt uncertainty.
  - An exact repeat no longer prints "Follows from" itself.
  - The `history-too-long` fix now says "Stop dependent work and report it
    to the owner", with class `stop` unchanged.
  - The docs say "4096 owner messages".
- **RF2-5:**
  - Proposal counts: "three" tool errors and "several" sites.
  - §3.4 now describes the restored exact assertion.
  - The stale-kernel test is renamed "a session without the loaded managed
    block blocks…".
  - The Automated Evidence sections are in order (1 to 5).
- **RF2-6:** the always-passing assertion is removed, and its message moved
  onto `assertUnavailable`.
- **RF2-7:**
  - The generated `agent-journey.review.md:311` sentence refers to
    conversation and tool-result context, not the kernel, so it's left
    unchanged.
  - `### Source and recording failures` gains a sentence. Edits stay
    candidates within the turn; the next owner message adopts current
    source, and the divergence warning points to the template.

## Task 5.3: re-verification after the round 6 spec deltas

- `openspec validate classify-governance-failure-recovery --strict`: valid.
- Archive rehearsal against `main`: passed.
- `git diff main --check`: clean.
- Every `tests/*.test.mjs` file was run on its own. All pass except the
  disclosed pre-existing failure in `tests/governance-fact-catalog.test.mjs`
  ("generated catalog is stable…"). That exception is still open.
- Docs check: `governance-confirmation.md` already describes template
  divergence as a warning and continue, including the cut-off-marker case
  (Change Review round 2). Compaction recovery is unchanged and still pauses
  and recovers. No doc edits were needed.
- RF3-3 wording is applied in `proposal.md` and `evidence.md`: the three
  tool errors, the renamed kernel test, the template trigger, and the
  fault-kept rows in §4.1.

## Change Complete (2026-10-18)

- **Accepted checkpoint A:** `3e64b473` (Human Acceptance 1 recorded in
  `change-review.md`). **Target T:** `main` at `b06b3d9b`.
- **Changed base:** `main` gained `resume-completion-after-unrehearsed-archive`.
  The first rehearsal against T passed, but the prospective tree failed
  "generated catalog is stable and check mode detects drift": this change's
  `index.ts` edit changes the source identity shown in
  `.openspec-kit/docs/generated/governance-actions.html`. Main alone passes
  that test, so the earlier "pre-existing exception" note no longer holds.
- **Mechanical resolution (`generated` class):** merged T into the change
  branch (`c7c22aca`, the one permitted pre-archive merge) and regenerated
  the catalog in that merge; no other path was edited. Owner grant: "Approve
  ha and complete", followed by the direction that Change Complete recovers
  this case. `git diff main` touches only change-owned paths and the
  generated catalog.
- **Verification on the merged tree:** strict change validation, generator
  `--check`, `git diff --check` and `node --test tests/*.test.mjs` (409 tests,
  407 pass, 0 fail, 2 skipped) all pass; repeat rehearsal against T `passed`
  with no whitespace findings.
- **Archive:** `openspec-native.mjs archive --json --yes` archived as
  `2026-10-18-classify-governance-failure-recovery`; specs updated (3 added,
  8 modified). `--compare-synced` against the saved rehearsal `passed`.
  `openspec validate --specs --strict` passes.
- **Links:** the change has no Markdown links and no incoming links; no
  rewrites.
- **Roadmap:** standalone; no Status edit.
