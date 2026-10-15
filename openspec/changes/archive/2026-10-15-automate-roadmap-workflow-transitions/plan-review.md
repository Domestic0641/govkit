# Plan Review

## Round 1 — Preflight

- Entry: automatic (Change Initiate handoff). Coverage: new. Rigor: Deep. Stage 1: isolated, local.
- Baseline: `change/automate-roadmap-workflow-transitions@2f750950f005787dc2adbb3a0399351afe5fa375`; trusted base `e30b28413c2b9134df74878343ba59deab50d2c1`; clean.
- Readiness: `isPlanningComplete: true`; strict change validation passed.
- Practice archive (`--target-ref origin/main` = `62b9a678`): first run `specs-invalid` (three requirement texts over 500 characters, in `change-completion` and `governed-work`). Change Initiate corrected the wording in its own commit before any review relied on it (amended `77c83c08` → `2f750950`). Rerun: `passed`.
- Reviewer configuration: owner selected "opus 5.5 medium". `paseo-session: contained (pi-reviewer)`; requested and observed `claude-bridge/claude-opus-5-5` / `medium`; session `39eb3705-5b1a-4654-a64f-f02735958936`; cleanup true; repository post-check completed. Limitation: the check cannot detect pushes, writes outside the worktree, or changes to other branches or the stash.

## Stage 1 result

Six findings (full text in the reviewer result, summarized here):

1. D3 status write is not in the step 5 rehearsal tree; T-side Status edits can conflict after the irreversible archive; no file version or conflict route is defined.
2. Wrapped multi-line Status fields: one-line replacement leaves orphaned text.
3. D4 automatic Roadmap Develop continuation lacks a frame/target-change route and contradicts unmodified rules ("Roadmap and improvement handoffs stay manual", workflow-rules handoff limits, Roadmap Develop skill text).
4. Unmodified accepted requirements duplicate old scenarios (roadmap-development "Minimum viable strategic sequence" and "Owner-approved project-owned artifacts"; change-initiation "Documentation responsibility planning"; governed-work lines 1676/5480 and "independent destination admission"). Requirement title contradicts body. Evidence 2 omits `openspec/specs/`.
5. Human Acceptance 2 is circular under the accepted deferred-acceptance completion rule; D3/D4 have no pre-acceptance proof.
6. Placement contradictions in `.openspec-kit/docs/governed-git-lineage.md`, `.openspec-kit/docs/openspec-integration.md` and harness-workspaces' lifecycle-boundary paragraph are not in the Documentation Plan.

Limitations: read-only; no validation, Git or tests run; source owner session unavailable.

## Stage 2 dispositions

| # | Disposition | Correction class | Route |
| --- | --- | --- | --- |
| 1 | Accepted | Design/procedure defect within confirmed meaning | Change Update: compute and stage the edit on the T version before the step 5 rehearsal; a conflict or T-side divergence writes nothing and becomes D4 pending input, no Execute restart |
| 2 | Accepted | Design defect | Change Update: edit unit is the whole Status list item (marker plus continuation lines); guard admits exactly that item |
| 3 | Accepted (rule conflicts and missing mechanism) | Design completion; authority exists | Change Update: specify the frame change (target roadmap collection, entry `osgk-roadmap-develop`, provenance citing the owner's approved meaning) and amend the conflicting Operations, workflow-rules and Roadmap Develop text. Authority check: the owner asked that the roadmap update "should not be something that has to be run manually" and approved the preview stating "Strategy still goes to Roadmap Develop automatically … You don't have to start it yourself." Roadmap Develop still requires owner confirmation before strategy writes. |
| 4 | Accepted | Specification-coverage defect | Change Update: add MODIFIED/RENAMED deltas for each duplicate and extend Evidence 2 to `openspec/specs/` |
| 5 | Accepted | Evidence and acceptance defect | Change Update: add a disposable-repository rehearsal (Automated Evidence 3); restate Human Acceptance 2 as a non-blocking post-integration follow-up. **Needs owner approval**: this changes this change's acceptance terms |
| 6 | Accepted | Documentation Plan defect | Change Update: name each passage, with a planned edit or a stated change-only scope |

Minimum sufficiency: the corrections add one rehearsal and spec/document coverage needed for the confirmed outcome. They add no new capability. Dropping D4 (the reviewer's simpler alternative) was rejected because it would remove an owner-approved part of the outcome.

Result: **not stable**. One correction batch routes to Change Update after owner approval of the finding 5 acceptance restatement.

## Change Update — round 1 corrections

Owner approval: "approve." to the six fixes, with live tests 1–5 as the acceptance plan and test 1 in the real repository.

- F1: design D3 rewritten. The edit is computed from T's file and applied before the step 5 practice archive. A rehearsed conflict restores the branch file and becomes D4 pending input. The first draft (no write on any file divergence) was rejected during Update because it would skip most real completions.
- F2: the edit unit is the whole Status list item, with deltas and a scenario added.
- F3: design D4 specifies the `confirm-frame establish` frame change and provenance. Operations, workflow-rules and the Roadmap Develop sentence are added to the Documentation Plan and tasks.
- F4: MODIFIED deltas for roadmap-development "Minimum viable strategic sequence" and "Owner-approved project-owned artifacts", change-initiation "Documentation responsibility planning" and governed-work "Paseo-bound lifecycles transfer…"; one RENAMED requirement. Unchanged-compatible reasons are recorded for governed-work "Governed mutation uses generic Git placement" and "…independent destination admission". The Evidence 2 search now includes `openspec/specs/`.
- F5: Human Acceptance 1 is a live real-repository roadmap update. Human Acceptance 2 is five live completion scenarios in a disposable repository, run before Change Review completes, with bounded setup recovery. Task 4.2 prepares the setup.
- F6: the docs and harness paragraph are named in the Documentation Plan and task 1.1.

Validation: strict change validation passed; practice archive `passed`; `git diff --check` clean. Returns to Plan Review Preflight.

## Round 2 — Preflight and review

- Entry: automatic return from Change Update. Coverage: bounded (round 1 corrections only). Stage 1: context-integrated.
- Checkpoint: `bfa32511b348905de0014f2a0bb6a0fc6b4de2c2`; clean; `isPlanningComplete: true`; practice archive `passed`.
- Stage 1: each round 1 finding was rechecked against the corrected artifacts.
  - F1: the edit is in the rehearsed tree and has a fallback.
  - F2: the edit unit is defined consistently in the design and both deltas.
  - F3: the frame change, provenance and the rules to amend are named.
  - F4: every cited duplicate is modified or has a recorded compatibility reason. Remaining `Ready`/`Active` mentions in the deltas describe legacy labels only.
  - F5: both acceptance labels are reachable before completion.
  - F6: the passages are planned.

  No newly introduced defect was found.
- Stage 2: no item requires further disposition. **Plan stable.**

### Acceptance preview

- Automated Evidence 1: `classifyPlacement` roadmap projection test and `./osgk-test`.
- Automated Evidence 2: leftover-contradiction search including `openspec/specs/`, strict validation, practice archive, links, `git diff --check`.
- Human Acceptance 1: owner-observed live roadmap update from this change's worktree in the real repository; publication only with owner approval.
- Human Acceptance 2: five owner-observed live completion scenarios in a disposable repository (ordinary, diverged-elsewhere, diverged-status conflict, wrapped Status, final item with automatic Roadmap Develop entry).

None is inferred; each needs its observation and the owner's decision.
