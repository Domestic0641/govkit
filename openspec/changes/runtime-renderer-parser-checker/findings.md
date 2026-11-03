# Findings

## Change Review round 1

- **Delivery checkpoint:** `c044fa0e` (32/32 tasks). Review baseline `1cdabecc`. Coverage `new`. Provenance: `automatic`, the Change Execute delivery handoff.
- **Stage 1:** isolated, session `91a75de1`, pi-reviewer claude-bridge/claude-opus-5-5 low. Validation passed, and the result was usable.
- **Presiding reruns at `c044fa0e`:**
  - `check-framework.mjs`: 37 ok, exit 0.
  - `check-server.mjs`: 0 problems.
  - `render.mjs idea.intent --json` parses.
  - The six `check-mapping.mjs` runs give problems 0/0, 0/1 and 0/23.
  - The `framework.md` diff is exactly the 12 planned form-only lines.
  - Nothing under `.openspec-kit/`, `.agents/`, the schema or `runtime.md` changed.
  - `openspec validate --strict` reports the change valid.
- **Behaviour and scope:** no defect found.

### Stage 2 dispositions

| # | Finding | Disposition | Route |
| --- | --- | --- | --- |
| 1 | Wrong task and invariant references:<br>• `evidence.md` §6.1 gives invariant 12 as "task 2.5"; it should be 2.4.<br>• §6.2 item 23 says "invariants 4 and 12 use it (tasks 2.1, 2.5)". Invariant 12 does not use `when`.<br>• §6.2 item 24 cites "task 2.8"; it should be 2.6.<br>• `card-comparison.md` cites "(task 1.7)" for the Records `when:`; it should be 1.2. | Accepted. These records feed the AE12 strategy reconciliation. | Execute correction |
| 2 | The head comment in `framework.mjs` (line 32) says only "a route has no Effects". The parser does read a route `- Effects:` line, at lines 160 and 195, so the checker can report it. The §1.8 claim "reads no form the comment omits" is therefore slightly wrong. | Accepted, low severity. | Execute correction: one clause in the head comment, and fix §1.8 |
| 3 | The evidence names base `382ef2e1`, which differs from the review baseline `1cdabecc`. | Rejected as a defect. `382ef2e1` is the branch base, equal to `origin/main`. The commits from `382ef2e1` to `1cdabecc` touch only this change's planning files, so the "at base" measurements hold for both commits. | None |
| 4 | Pre-integration record (found in Stage 2, step 9):<br>• `evidence/integration-check.txt` records `pass` for tree `2ed03377`, but `matchesCheckpoint(…, c044fa0e, {change})` returns `false`.<br>• `evidence.md` describes the same run as "mode=skip … only untested paths changed", which contradicts the file. | Accepted. This is an unresolved finding under step 9. `.osgk/integration-check.yaml` is unchanged from the base. | Execute correction: rerun the check on the final corrected tree and record it truthfully |

All four accepted items are implementation-only corrections inside the approved delivery paths and need no plan change. The return is `bounded`.

### Carried to Human Acceptance (not defects)

- **HA1 (owner reads the `idea.intent` card):** pending.
- **Owner question A:** the `idea-ledger` review template names rule `review.isolation`, but the rule is not on the card. Should a template's naming of a rule pull that rule onto the card?
- **Owner question B:** B1b's per-run row 3 sentences are no longer rendered. The adopted step 1 text carries the rule.

### Possible plan changes (owner answers, for Plan Review Stage 2)

- **P1 (owner question A: "yes"):** when a template a card renders names a rule, the card also renders that rule in full. This changes the card content rule in design D5 and needs a renderer change and a render check.
- **P2 (owner question B: "B2"):** keep the full-text guardrail from B1b. Add to `project.spec-text` in `framework.md`, as Use or Definition text, that a spec's full text is read only through its command and in full, with no `head`, `grep` or `sed`, and that a part is not the full text. This is new agent-read wording, so it goes beyond C1's form-only limit on `framework.md` and needs a plan amendment.

Neither change is dispositioned here. The review fixes 1, 2 and 4 above are carried into the same execute round as P1 and P2.
