# Plan Review: add-caller-branch-prefixes

## Round 1 (current count: 1)

### Preflight

- **Entry:** `automatic` from Change Initiate (checkpoint `169447762a90c731b4975429039ebce8f951220b`, base `main` @ `7ec17ca136954660ef4b94a90b1f26ef2f712cd7`).
- **Placement:** branch `change/add-caller-branch-prefixes`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/add-caller-branch-prefixes`, clean. The merge base equals the trusted base.
- **Diagnostics:** ordinary preflight `ready` (OpenSpec 1.14.1). Status `isPlanningComplete: true`. `openspec validate --strict` is valid.
- **Readiness result:** `ready`. The schema reports proposal, specs, design and tasks; all four exist.
  - The Evidence and Acceptance Plan is in proposal.md, with labels Automated Evidence 1–7 and Human Acceptance 1 in sequence.
  - The Documentation Plan and Effect envelope are in design.md.
  - Each delta was reconciled with its owner: MODIFIED "Cleanup selects only approved branch families" keeps the accepted block and all three scenarios. Both ADDED requirements are new. The compatible unchanged owners are listed in design.md (Specification impact).
  - The 10-task ledger is coherent.
- **skip_specs:** absent. Two deltas exist for the behaviour changes. Consistent.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref refs/heads/main` returned `passed`, with no paths and no whitespace findings.
- **Coverage / rigor:** `new` / Focused. Focused because the change widens which branches are eligible for deletion.
- **Stage 1 route:** automatic `new` Focused, so isolated Stage 1 ran.
  - Session: `paseo-session: contained (pi-reviewer)`, session `ab951d96-94b8-4526-8e2b-5693834ea409`.
  - Model: requested and observed `claude-bridge/claude-opus-5-5` / `medium`, from the host role `plan-reviewer`.
  - Post-check: `completed`. Limitation: the post-check cannot detect pushes or writes outside the worktree.
  - Usability: the result was usable, not flagged.

### Stage 1 result (isolated, advisory)

There were seven findings: four material (RF1–RF4) and three of lower severity (RF5–RF7). Reviewer limitation: it could not read the dagster-etl request or run tests.

### Stage 2 dispositions

- **RF1. Item 3's stated reason contradicts the code: accepted; protected meaning.**
  - Verified: an excluded branch is retained as a candidate. `cleanupBranches` ends `assessed` (`branch-cleanup.mjs:217`), so integrate reports `integrated`, not `partial` (`integrate.mjs:190,212`). The existing test at `tests/default-branch-integration.test.mjs:33-63` asserts `integrated` with a retained candidate.
  - The real effect without item 3: integrate succeeds but always keeps `job/*`, and the caller needs a second `branch-cleanup` call with its own release evidence.
  - The owner approved item 3 on the recorded `partial` premise. So keeping, changing or dropping item 3 changes protected meaning, and the owner must decide before Change Update.
  - If item 3 stays, Change Update corrects What Changes, Automated Evidence 6, task 3.2, D3 and Origin. Without the option: `integrated`, and `job/x` retained as `excluded branch`. With it: `job/x` removed.
- **RF2. A nested `archive/` prefix is allowed: accepted; bounded, within meaning.** `validateEligiblePrefix` refuses any prefix whose first segment is `archive`, and `eligibleBranch` never selects `archive/*` whatever prefixes are declared. Add `archive/x/` to the refusal tests and Automated Evidence 5.
- **RF3. The Paseo helper's canonical doc owner is omitted: accepted; bounded.** Add one sentence to the provisioning paragraph in `.openspec-kit/standards/harness-workspaces.md`. It says non-governed callers may pass `--branch-prefix <segment>`, governed workflows never pass it, and `change/` stays the default. Add it to the Documentation Plan and as a task.
- **RF4. The requester outcome depends on release evidence: accepted; bounded.** Add to the task 4.2 return items and both doc sentences: declared families still need exact release evidence (`--release-file`/`--operation-id`, or integrate's same-operation release) and must not be Paseo-held.
- **RF5. The unsafe-prefix set is inconsistent: accepted; bounded.** Use one set, integrate's component rule:
  - empty;
  - `/`, `..` or `@{`;
  - `[\x00-\x20]`;
  - `~^:?*[]\`;
  - a leading `-` or `.`;
  - a trailing `.lock` or `.`.

  Apply it in D1, Automated Evidence 3, the governed-work scenario and the test table.
- **RF6. "Before any Git call" conflicts with startup order: accepted; bounded.** Reword to "before any Git or Paseo effect" (no ref, worktree or Paseo mutation, and no launcher call). Module-load `inspectGitCheckout` is read-only and stays where it is. Update Automated Evidence 3, the spec scenario and task 1.2.
- **RF7. The verify-session mismatch is ambiguous: accepted; bounded.** `--verify-session` only takes its default `--branch` from the prefix and gains no new mismatch check. The requirement and mismatch scenario are scoped to creation and inspection. This keeps "without the option, behavior is unchanged" true.
- **Governance observation (fixtures need release files and the Paseo stub): accepted; bounded.** Tasks 2.2 and 3.2 state that the fixtures reuse the existing release-file and `PASEO_CLI` stub setup.

**Route:** all accepted corrections go to Change Update in this session. Expected coverage is `bounded`, because no correction replaces the result or its framing. The RF1 owner decision comes first.

**Plan stability:** not stable. Waiting for the owner's decision on RF1.

### Owner decision and Change Update

- **Owner decision on RF1:** "A". Keep item 3 with the corrected reason.
- **Change Update (bounded, this session):** RF1–RF7 and the fixture observation are applied as recorded above.
  - proposal.md: What Changes, Impact, Automated Evidence 3, 5 and 6, and Origin (including the RF1 record and return items).
  - design.md: D1–D4 and the Documentation Plan, which adds `harness-workspaces.md`.
  - Both spec deltas.
  - tasks.md: 1.1, 1.2, 2.1, 2.2, 3.2 and 4.2.
- No correction replaces the result or its framing. Return to Plan Review Preflight as round 2, coverage `bounded`.

## Round 2 (current count: 2)

- **Preflight:** entry is `automatic` from Change Update, checkpoint `c400ae1d`. The branch, worktree and clean state are unchanged, and the merge base is `7ec17ca1`.
  - Ordinary preflight `ready`, `isPlanningComplete: true`, and strict validation is valid.
  - Practice archive `passed`, with no paths and no whitespace findings.
- **Coverage / rigor:** `bounded` / Focused. Stage 1 ran context-integrated, with no reviewer dispatch.
- **Readiness result:** `ready`. The required sections and labels (Automated Evidence 1–7, Human Acceptance 1) are unchanged in place and order.
- **Stage 1 (bounded) result:** every round 1 correction is applied consistently across the proposal, design, specs and tasks:
  - RF1: no live `partial` claim remains. The only mention is the historical RF1 note in Origin.
  - RF2: `archive` first segment refused, plus the `eligibleBranch` guard and tests.
  - RF3: `harness-workspaces.md` added to the Documentation Plan and task 1.2.
  - RF4: release-evidence note added to the return items and the doc sentence.
  - RF5: one unsafe set used everywhere.
  - RF6: "Git or Paseo effect" wording.
  - RF7: verify-session gets the default only.

  The MODIFIED block still keeps every accepted scenario. No new defects were found.
- **Stage 2:** no item needs disposition. **Plan stable.**
- **Acceptance preview:**
  - Automated Evidence 1–6 come from the planned tests in tasks 1.1–3.2.
  - Automated Evidence 7 comes from task 4.1.
  - Human Acceptance 1 is the owner's confirmation of option names, help text and the item 3 departure after delivery. It is not inferred.
- **Execution authority:** the owner's protected-meaning confirmation, including the "A" decision, covers Change Execute of this stable plan. The effect envelope is local delivery only.
