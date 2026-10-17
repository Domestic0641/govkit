# Change Review

## Preflight

- Entry provenance: automatic from completed Execute in the same session; not human review entry. All nine CLI-tracked tasks are complete.
- Immutable reviewed-plan base: `9be466b4cb6a4dfc0a5ee433fbd7632afe6a1913`.
- Frozen delivery: `ef4737569c7f86f09d9e602b634ab005d5c840e2`, tree `7764f048491e0d07b9ad239655c2dbee145be63e`. Preserve this substantive review baseline. The exact 11-path delivery packet and evidence dependencies are recorded in `evidence.md` and inspectable in its diff from the immutable base.
- Placement: preflight and actual-session verification passed at the delivery checkpoint in the canonical registered change worktree; clean. OpenSpec 1.14.1 healthy; Status reports complete planning and Apply reports 9/9 tasks complete. Standalone change; no roadmap or external dependency action.
- Coverage: new. No previous implementation review exists; Plan Review stability is not a delivery-review baseline.
- Factors: scope is the two runtime modules, existing test and four instruction sources with generated copies and ledger/evidence. Risk is diagnostic path disclosure and retaining refusal semantics. Complexity is a split comparison plus error properties, with no added state or dependency contract. Uncertainty is bounded by passing synthetic local tests but no live-model/Windows claim. Reversible through ordinary code revision; session binding and other failure reasons remain protected. Direct proof covers mismatch fields, text, rendered history, transport refusal and no attempt. A generic reason would not satisfy the accepted outcome; accepting other checkouts is explicitly excluded.
- Stage 1 selection: isolated, whole first delivery, under automatic/new Change Review rules. The Execute session ends mutation ownership and moves to a fresh planner to preside over the isolated reviewer and Stage 2. No substantive Stage 1 review has been dispatched or performed.
- Planner preview: provider `pi`, `claude-bridge/claude-opus-5-5`, low reasoning, default tier; configured `always-ask`. Launch approval pending. The previous owner-named Execute pair applied only to that earlier handoff.
- Review scope: complete proposal/design/delta/tasks, stable Plan Review, delivery diff and evidence; inspect both runtime behavior and every revised instruction/generated consumer. Recheck archive applicability before acceptance readiness. Independent review and Human Acceptance remain pending.

## Continuation

Launch the qualified planner only after approval through `session-handoff.mjs`, entry `osgk-change-review`, handoff `change-review-preflight-isolated`. The receiving planner preserves this automatic provenance, new coverage and isolated selection; it qualifies its own placement and admission and dispatches the contained read-only Stage 1. This record is not a finding disposition or acceptance result.

## Stage 1 (context-integrated, owner override)

- Isolation waived, not passed: the owner directed "just do the review stage one and stage two in this session." Stage 1 and Stage 2 ran in the presiding planner session against the frozen delivery `ef473756` from base `9be466b4`. No `pi-reviewer` session was launched, so this review is not independent of the session that presided over it.
- Scope: the whole first delivery. Reviewed the proposal, design, delta, tasks, stable Plan Review, full 11-path diff and evidence.
- Conformity: `session.mjs` splits the realpath comparison out after the shape check, as Decision 1 requires, so an unvalidated `cwd` cannot inject a path. It returns the exact reason text and `checkoutMismatch: {sessionCwd, root}`. `interfaces.mjs` adds `code`, and adds `fix` only for a mismatch (Decision 2). `commandFailure` and `action.mjs` already prefer `error.fix`. The four instruction sources match Decision 3. The generated `AGENTS.md` block and catalog changed only through regeneration; generator `--check` passes. No overbuild and no added state; the delivery matches the smallest complete baseline.
- Behavioural note: the failure `code` was previously reported as `internal-error`, because the error had no `code`. It is now `osgk-confirmation-transport-unqualified`. Task 1.2 plans this change. No consumer matches on either value, so this is necessary and intended.
- Delta and archive applicability: one ADDED requirement whose name is absent from `openspec/specs/agent-action-runtime/spec.md`. It applies cleanly. No `skip_specs` contradiction.
- CR-1 (nonblocking, wording): the revised AGENTS template sentence lacks a comma, so it reads "...even when work happens in a worktree and follow its returned procedure". The meaning is still recoverable. Disposition: recorded only, with no correction required for acceptance. A later wording pass may add the comma.

## Stage 2

- Superseded: the earlier acceptance-ready result below no longer stands, because of this owner feedback.

### CR-2: plan correction (owner-directed, confirmed)

- Source: owner feedback after Stage 2. The owner asked whether the governance instructions could carry the exact path for running the command, then chose to fold "the fact version" into this change. Human Acceptance is withheld "until we know that this is working". The owner confirmed the correction below after checking that the injected facts come from the session's starting checkout (`ctx.cwd` in `.openspec-kit/pi/package/extensions/index.ts`), not from the agent's current shell directory.
- Classification: protected plan correction within this change, which keeps the same outcome (agents run governance commands from the right checkout). Route: Change Update, then Plan Review (this session), then Change Execute, then this Change Review.
- Changed meaning:
  - `governance.establish-frame` and `governance.continue-frame` also declare the existing `worktree.identity` fact ("Canonical worktree").
  - Step 2 of each procedure tells the agent to run `./osgk governance.confirm-frame` from that path.
  - A new spec scenario covers this behaviour.
  - Proof gains a focused render test and a live Pi check: a command run from another checkout shows the mismatch refusal, and the injected context shows the session checkout path. The live check gates HA-1.
  - CR-1's missing comma is fixed in the same Execute pass.
- Preserved:
  - the strict session-to-checkout binding, with no redirect;
  - the delivered mismatch diagnosis and fix (the CR-0 review stands for those surfaces);
  - the prose rules;
  - no new fact type and no procedure templating;
  - standalone, with no roadmap involvement.
- Rejected simpler or alternative options:
  - a new `session.checkout` fact, which duplicates `worktree.identity`;
  - path placeholders in the procedures, which would change rendering and source identity for every action.

### Earlier Stage 2 result (superseded for acceptance)

- No item requires correction. CR-1 is accepted as nonblocking. No plan, roadmap or Execute route is needed. Stage 2 is stable.
- Outcome: the 2026-10-16 failure mode now produces a diagnostic that names both checkouts and gives the re-run instruction. The binding stays strict, and agents sent into worktrees are told where governance commands run. This achieves the confirmed outcome without shifting work to the user.
- Acceptance readiness (superseded by CR-2): HA-1 was offered, then withheld by the owner pending the live proof.

## Round 4 — Execute delivery of CR-2 (automatic re-entry)

### Preflight

- Entry provenance: automatic from Execute's frozen result and scope packet in the same session; not human review entry.
- Reviewed-plan base: `77ace254` (Plan Review Round 3, stable). Frozen delivery: `406110ab`, clean tree, branch `change/fix-governance-command-worktree-checkout-mismatch`.
- Coverage: bounded to the CR-2 corrections (Decision 5, the CR-1 comma, tasks 4.1-4.5). Decisions 1-4 and their CR-0 evidence are preserved unchanged.
- Diagnostics: kit preflight `ready`, no doctor warnings, placement matched the delivered tip; Status complete; Apply reports 14/14 CLI-tracked tasks complete.
- Stage 1 selection: context-integrated. Automatic bounded correction stays in the presiding session, so no reviewer is dispatched and no `pi-reviewer` session was launched.

### Stage 1 (context-integrated)

- Conformity: Decision 5 is realized exactly. `worktree.identity` is added after the two branch facts in both action definitions; both submission steps name the Canonical worktree path while keeping the worktree exception; the CR-1 comma is fixed in the template and only regenerated into root `AGENTS.md`. No fact type, presenter, input or placeholder was added, matching the rejected-option record.
- Reruns at the delivered tip: `node --test tests/agent-action-runtime.test.mjs` 106 pass, 0 fail or skip (Automated Evidence 1); strict validation valid, `git diff --check` clean, generator `--check` passed, `./osgk-test` 88 pass, 0 fail or skip (Automated Evidence 2).
- Automated Evidence 3: the live check refused a command run from a temporary detached worktree, naming both checkouts and the re-run instruction, with `"effects":[]`; `git worktree remove` succeeded without `--force`, which Git permits only for an unmodified worktree, so no attempt was written; the served instructions show the Canonical worktree fact with this session's checkout and its submission step names it. Only evidence and task text changed between `f1a5b0eb` and `406110ab`, so that observation is of the delivered code.
- Two in-scope test corrections (the visible-fact replace pattern and the assertion's host test) keep the same obligations and are recorded in `evidence.md`.
- Delta and archive applicability: two ADDED requirements, both absent from `openspec/specs/agent-action-runtime/spec.md`; they apply cleanly. No `skip_specs` contradiction.
- Documentation: every planned target is delivered and `docs/testing.md` is unchanged as planned; generator `--check` proves the generated copies were not hand-edited.

### Stage 2

- No item requires correction.
- Nonblocking notes: Automated Evidence 3 was observed at `f1a5b0eb` and applies to `406110ab` because only evidence and task text changed between them; a live session re-established once, as Decision 5 intends, after the action sources changed identity; and this review corrected its own earlier Automated Evidence 3 addendum, which had overstated the injection as "directly observed" when the injected text came from the owner and from the equivalent served rendering. The delivery and its proof labels are unaffected.
- Owner observation, not a defect: the injected guidance is intentionally not user-visible (`display: false`), as the accepted requirement "Automatic Governance guidance remains model-only context" requires. Human Acceptance therefore rests on the served rendering and the owner's copy of the injection, not on a terminal view of it. Making it user-visible would change accepted behavior and needs its own route outside this change.
- Stage 2 is stable. Human Acceptance is the only remaining gate.

### Human Acceptance request

- HA-1 (CR-2): review the live refusal and the injected Canonical worktree line, and confirm an agent would now run governance commands from the session's checkout rather than proposing to move the session.
- HA-2 (original outcome): review the delivered mismatch diagnostic and the revised managed instructions line, and confirm they would have led the 2026-10-16 agent straight to the fix.
- Neither is inferred. Delivery is not acceptance-ready until the owner answers; no Change Complete launch is offered before that.

### Human Acceptance result

- HA-1 and HA-2: accepted by the owner as delivered ("I'll accept it as it is"), after reviewing the full injected governance message and the CR-2 diff.
- Considered and declined: a separate fact carrying the complete local establish command, referenced by the procedures instead of the path wording. The owner judged it beyond this change; it may be revisited if checkout-mismatch issues recur. This is not a defect in the accepted delivery.
- Acceptance readiness: ready for Change Complete.

## Changed-base correction review

Automatic entry from Execute `c55f66dc90d3c98ed56f0de601abcec6a8809e20`; bounded to importing main `fd5be7f7ba96d94960614a236bc862e824aafaee` and the owner-directed keep-main HTML resolution. Context-integrated Stage 1; no isolated reviewer launched. The prior delivery and Human Acceptance remain the substantive baseline.

Stage 1 compared both runtime modules against current main and the earlier accepted delivery: the checkout comparison, diagnostic, error code/fix and no-attempt behavior remain, alongside main's trust-diagnostic and target-refusal changes. Runtime proof passes 107 tests; default suite passes 89 tests; strict change validation passes. Both added delta requirements remain absent from the imported accepted spec, and the archive rehearsal passes against current main. No new requirements, implementation abstraction or roadmap/packet effects were introduced. Roadmaps and improvement trees match main exactly. The generated HTML also matches main exactly.

Stage 2: no further correction required. Generator checking reports HTML drift, waived rather than passed under the owner's instruction to leave that file unchanged; stale generated catalog is the disclosed limitation. The confirmed diagnostic outcome remains achieved. HA-1 and HA-2 observations concern unchanged behavior; preserve the owner's recorded acceptance rather than infer new acceptance. The subsequent owner instruction explicitly authorizes fixing the integration conflict and finishing completion. Review is stable; return to the already-authorized completion workflow in this session.
