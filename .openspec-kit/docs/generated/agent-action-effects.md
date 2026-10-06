<!-- Generated from effects.yaml; do not edit. -->
# Agent-action effect catalog

Effects change session or external state. Reads are observations or inspection IO.

## native-action-entry-append

Append the compact invocation/result entry to the verified native Pi session.

Owner: .openspec-kit/pi/package/extensions/index.ts#registerActionBash

When available: Qualified native adapter and valid bounded invocation record.

Evidence: Returned native tool details report attempt, outcome and durability; append visibility alone is not proven disk persistence.
