# CLI agent actions: status-normalization review

## Authority and scope

The owner-approved HA1 work-session task requested normalization of legacy
Ready/Active item statuses to Proposed, preserving Done and unrelated strategy.
The owner confirmed the exact preview with “confirm”: change Item 2 from Ready
to Proposed, update corresponding current-status references, preserve Done,
next-candidate priority, dependencies and unrelated strategy; record and review
each correction in isolated roadmap worktrees; request publication separately.
Sequence: Authoring → automatic Review → separate publication approval.
No implementation, change acceptance or publication is authorized.

Source: clean change/automate-roadmap-workflow-transitions at 15c3301e.
Paseo session: 4f2128f7-8c30-4be9-9680-d3a948dd398e.
Pi session: 01a1411f-25d1-75ce-ae21-99c3c8ff5bc3.
Published default/base B: aeb835bb3114d52631bef63ba413d05ffc116e41.
Destination: roadmap/cli-agent-actions in the uniquely registered isolated
/home/ubuntu/Dev/osgk-roadmap-cli-agent-actions worktree, created from B.

Frozen scope: roadmap.md, review.md and
review-history/2026-10-15-before-status-normalization.md in this collection.
Only Item 2's status token changes. No packets are adopted or dispositioned;
existing linked packet dispositions and support remain unchanged.

## Prior baseline

The [previous review record](review-history/2026-10-15-before-status-normalization.md)
is retained byte-for-byte from immutable checkpoint
`aeb835bb3114d52631bef63ba413d05ffc116e41` (review record last changed at
`e41512e1af39832f41833ed1641b5319aecee2e3`). Its historical unpublished wording
is preserved, not treated as current publication evidence.

## Writing reconciliation

Targets: the owner-facing correction preview, Item 2's status line, and this
review record. Audience: owner and later roadmap readers. The preview was
reduced to exact effects and retained confirmation/publication boundaries.
For the status line, “Proposed; next strategic candidate” was considered;
“Proposed as the next strategic candidate” retains the original relationship
more directly. All other strategy text remains byte-identical. This record
separates authority, scope, prior evidence and current review rather than
mixing historical and current publication claims.

## Automatic review

Preflight: automatic entry from the confirmed Authoring scope above; bounded
coverage and Verification rigor, context-integrated. Scope is one status token
plus owning records. Risk and complexity are low; the change is reversible and
directly provable. No strategy, dependency, architecture, permission or proof
claim changes. Uncertainty is limited to future default drift, rechecked at
publication. Keeping Ready is simpler mechanically but retains a legacy status;
Proposed preserves candidate priority without suggesting lifecycle admission.
The prior strategic review remains applicable; only status terminology and
current-record accuracy require rechecking. No overlapping edits were observed.

Stage 1: compare the complete roadmap with B, inspect Done and all item status
lines, unchanged candidate priority, directly linked support and history pointer.
No Active item status exists; ordinary references to active work are not statuses.
Stage 2: no correction findings. Stable for this bounded terminology correction,
not a new acceptance decision or a re-review of unrelated strategy.

Validation: exact single-token roadmap diff, prior record byte retention,
local history link, unchanged Done statuses and git diff --check.
Checkpoint action: same-context continuation, no intermediate relied-upon
identity; one roadmap: commit owns Authoring and automatic review. No amendment
or remote effect. Next: separate owner publication approval for the reviewed tip.
