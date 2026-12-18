# Compact owner asks, sequence saving, and visual framework explorer

## Why
Owner approval stops print verbose line-by-line diffs and repeated blocks, approving a proposed sequence can save only the first item and drop the rest of the strategy work, and there is no unified visual view of cards, gates, rules, flow, and live loop status.

## What changes
- Owner-ask stops become more compact: ratings/risks collapse cleanly, non-increasing kit-text sizes summarize in one line, `revisedShown` shows concise highlights instead of noisy line-by-line diffs, and scenario rows format readably.
- When planning proposes a multi-item sequence at Intent, the default approval saves the entire sequence together (items, ordering, research links, and taken-up follow-ups) while opening only the first item.
- A visual explorer unites cards, gates, rules, overall workflow, and live detached loop status in one inspectable view.

## You will see
- Shorter, easier-to-scan owner-ask stops with concise revision highlights and readable scenario summaries.
- Saying yes to a proposed sequence at Intent records every item in the sequence on the queue with its research and follow-ups preserved.
- Opening the visual explorer shows the live gate flow, cards, rules, and current loop status together.

## Not included
- Changing gate thresholds, mechanical floors, or approval authority rules.
- Execution loop recovery or session cleanup (`loop-correctness-and-recovery`, `loop-hygiene-and-lean-packets`).
- Verification hardening or research citation validation (`verification-hardening-and-research-citations`).

## Depends on
none

## Priority
Independent item (Priority 2; can run anytime, before or after `verification-hardening-and-research-citations`).

## Capability: owner-approvals
No requirement changes: compacting owner-ask formatting and concise revision highlights serve existing `owner-approvals` R1, R3, R6, and R9 without changing what is approved or recorded.

## Capability: proportion
No requirement changes: a visual explorer uniting live cards, gates, rules, and flow builds on existing `proportion` R3 (*Plain-English gate overview generated from framework*).

## Capability: planning
No requirement changes: saving a proposed sequence together at Intent with its research and follow-ups fulfills existing `planning` R6 (*The wanted items are one set, planned as a whole*) and R15.

## Follow-ups taken up
- make-owner-ask-stops-more-compact-collap-20261217
- show-concise-highlights-instead-of-line-20261217
- build-a-visual-explorer-uniting-cards-ga-20261218
- default-intent-approval-to-saving-the-en-20261218

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-18
- session: d6e4c587-db82-4ce4-905b-22fde8428f7b
- authority: yes
- base: 7420b9fa7d71f9ecec705630117fa5386be53448
- summary: Compact owner asks, sequence saving, and visual framework explorer
- status: wanted
- note:
