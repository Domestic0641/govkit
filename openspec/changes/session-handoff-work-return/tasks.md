# Tasks

Design decisions D1–D6 and evidence E1–E5 are in `design.md`. Each task names
its governing decision; follow it exactly and return to planning if a task
would change an existing test assertion or a change-lifecycle behaviour.

## 1. Shared return function and labels

- [ ] 1.1 (D3) In `.openspec-kit/lib/session-handoff/paseo.mjs`, generalize
  `labelledIds` to take a label list and add `findLabelledAgents(run, labels)`;
  keep `findRoleAgents(run, change, role)` and the change-keyed call sites as
  thin wrappers with unchanged results.
- [ ] 1.2 (D3) Move the body of `returnToPlanner` into an exported
  `deliverToPlanner({ run, labels, cwd, approval, launchApproval, packet })`
  with the same check order and result codes; make the change route call it
  with `roleLabels(change, 'planner')` and its existing packet composition.
- [ ] 1.3 (D1) Add `WORK_ID` validation and `workLabels(id, role)`. In
  `startLifecycle`, pass `workLabels(workId, role ?? 'worker')` as
  `paseoLabels` for a work launch with `workId`; no labels otherwise.
  Add `work-id-invalid` and `--work-id` `option-outside-work` problems in
  `startProblems`.

## 2. Operations

- [ ] 2.1 (D2) Extend `markPlanner` for `workId`: guard requires repository
  and work id (not change); cwd must equal the current top-level; refuse a
  labelled executor or planner of the current change with `mark-planner-role-conflict`;
  label and confirm with `workLabels(id, 'planner')`.
- [ ] 2.2 (D4) Add `returnToWorkPlanner(options)` in `paseo.mjs` implementing
  D4 steps 1–6, including `composeWorkReturnPacket`, the fresh-planner launch
  only for `planner-not-found` with `--approval` (packet = return packet plus
  the fresh-planner line, not `composeWorkPacket`), and no launch for every
  other reason.
- [ ] 2.3 (D4) In `.openspec-kit/lib/session-handoff/index.mjs`, add `return`
  to `OPERATIONS`; route Paseo `return` to `returnToWorkPlanner`; manual
  `return` reports `manual-unsupported`.
- [ ] 2.4 (D1, D2, D4) In `.openspec-kit/bin/session-handoff.mjs`, add
  `--work-id` to `FLAGS`, treat `return` like `mark-planner` for the
  implementation label, pass `workId` and the packet file text through, and
  derive repository without requiring a change branch for the work-id forms.

## 3. Documentation

- [ ] 3.1 (D6) Update `.openspec-kit/standards/harness-workspaces.md` *Return
  to the planner*, *Work transitions inside a stage* and the operations
  paragraph as D6 lists. Keep all existing rule text otherwise unchanged.
- [ ] 3.2 (D6) Extend `USAGE` in `.openspec-kit/bin/session-handoff.mjs`.
- [ ] 3.3 (D6) Update the `docs/testing.md` session-handoff row only if its
  scope wording no longer covers the new cases.
- [ ] 3.4 (D6) Change the return-routes sentence in
  `.openspec-kit/templates/agents-block.md` and identically in root
  `AGENTS.md`'s managed block; change nothing else in either.

## 4. Verification

- [ ] 4.1 (E1) Add the E1 tests to `tests/session-handoff.test.mjs`, using the
  existing injected-run fakes and fixtures.
- [ ] 4.2 (E2, E3) Run the full test suite and
  `openspec validate session-handoff-work-return --strict`; confirm no
  existing assertion changed. Record results in `evidence.md`.
- [ ] 4.3 (E4) Check the documentation targets against D6 and record the
  preserve-claim proof and the owner's waiver of the change-claim live check
  in `evidence.md` (as waived, not passed).
- [ ] 4.4 (E5) Run the owner-approved live check on local Paseo exactly as E5
  describes, archive every session it created, and record commands, outputs
  and session ids in `evidence.md`.
