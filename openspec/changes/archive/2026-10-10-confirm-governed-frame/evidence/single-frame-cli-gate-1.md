# Gate 1 — single-frame rules and typed submission review

This package is current source rendering and repository evidence, not fixture qualification, live model behavior, owner approval or acceptance. Fixture Gate 2 has not run. Runtime tests still require migration from retired preparation/--state expectations; no passing successor suite is claimed. Task 65/66 closure remains pending.

## Read in order

1. [Agent journey](../../../../../.openspec-kit/docs/action-families/governance.confirm-frame/agent-journey.review.md)
2. [All nine action previews](../../../../../.openspec-kit/docs/action-families/governance.confirm-frame/README.md)
3. [Command options/routes](../../../../../.openspec-kit/docs/action-families/governance.confirm-frame/command.review.md)
4. [Frame Decision Rules](../../../../../.openspec-kit/standards/governed-routing.md#frame-decision-rules)
5. [Actual target facts text](single-frame-cli-gate-1.target-facts.md) and [structured audit](single-frame-cli-gate-1.target-facts.json.gz)
6. [Source hashes/projection sizes](single-frame-cli-gate-1.sources.json)

Each Continue uses one identical common procedure/rules and only its matching mode fragment. Post-validation has no reassessment rules. Resolve/common all-mode Continue and semantic preparation are retired. The native source correlation candidate uses existing verified history and delivered terminal/receipt evidence; its A-to-B refusal and fresh-recovery behavior still need Gate 2 qualification on automatic/manual paths.

[Archive/conflict boundary illustration](single-frame-cli-gate-1.archive-conflict-preview.md) is hypothetical, not fixture evidence.

The structured audit is gzip-compressed losslessly to avoid versioning a large expanded repository inventory.

## Proposed command/journey cases

The following are controlled literal Bash examples and expected behavior, not executed submissions or grants of authority. Syntax alone cannot authorize any case.

```sh
# 1 Existing change / Plan Review
./osgk governance.confirm-frame establish --mode "governed" --target "confirm-governed-frame" --entry "osgk-plan-review" --provenance 'Owner requested Plan Review for this change.'
# 2 New change / Initiate
./osgk governance.confirm-frame establish --mode "governed" --target "improve-error-handling" --entry "osgk-change-initiate" --provenance 'Owner requested a new error-handling plan.'
# 3 Improvement
./osgk governance.confirm-frame establish --mode "governed" --target "reduce-agent-token-usage" --entry "osgk-improvement-capture" --provenance 'Owner requested investigation of token usage opportunities.'
# 4 Roadmap
./osgk governance.confirm-frame establish --mode "governed" --target "agent-runtime-modernization" --entry "osgk-roadmap-develop" --provenance 'Owner requested a runtime modernization roadmap.'
# 5–7 Non-GOVERNED
./osgk governance.confirm-frame establish --mode "operate"
./osgk governance.confirm-frame establish --mode "direct"
./osgk governance.confirm-frame establish --mode "read-only"
# 8 Compatible same-target entry change: no duplicate target-switch approval
./osgk governance.confirm-frame establish --mode "governed" --target "confirm-governed-frame" --entry "osgk-change-execute" --provenance 'Owner requested Execute on the same reviewed change.'
# 9 Target switch: separate explicit prior-state switch approval required
./osgk governance.confirm-frame establish --mode "governed" --target "improve-error-handling" --entry "osgk-change-initiate" --provenance 'Owner explicitly approved switching from confirm-governed-frame to planning improve-error-handling.'
# 10 Malformed submission: expected non-GOVERNED frame-arguments refusal
./osgk governance.confirm-frame establish --mode "operate" --target "confirm-governed-frame"
```

Native validation still independently checks target existence/newness, archive/source coverage, entry compatibility, selected-source stability and location. Workflow admission remains separate. An unauthorized but syntactically valid submission is prohibited by model authority rules; the parser is not an owner-intent classifier. DIRECT still needs informed bounded approval before submission.

## Review questions

Can you follow Establish, selective continuation and post-validation without duplicate semantic definitions? Are the flag examples and provenance requirements clear? Do facts expose their limitations? Is the clarification/switch-approval path understandable? Are the retirements and unchanged native safety boundaries represented truthfully?

After explicit owner Gate 1 review, resume incomplete fixture migration/qualification in existing tests. A representative controlled archive/conflict text/JSON pair and source-drift/question/manual-injected checks must be qualified there; these actual local facts do not manufacture a conflict case. No live or A/B dispatch follows automatically. AE5, footer, HA1–HA3/default/whole-change acceptance remain pending.
