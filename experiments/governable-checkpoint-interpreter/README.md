# Governable checkpoint interpreter experiment

This directory is a project-local, checkpoint-specific experiment. The written
checkpoint procedure in
`.openspec-kit/standards/operations-and-handoffs.md` remains canonical. Nothing
here grants authority, performs a checkpoint effect, or belongs to the
Governance Kit distribution.

`node scripts/checkpoint-shadow.mjs` is **READ ONLY**. Use its `validate` mode
for operational freshness checks and `shadow --repo <path> [--evidence
<packet.json>]` for a read-only trace. It has no projection or file-writing
mode. A packet that reaches an intended-effect preview must carry one
`authorizedPaths` array, and every evidence-item scope must repeat that exact
ordered list. The successful JSON preview repeats the paths verbatim; a
missing or conflicting list fails closed.

`node scripts/checkpoint-model.mjs` is a **MAINTENANCE** tool. Use `validate`,
`project`, and `semantic-diff <old-model> <new-model>` there. `project` renders
to standard output by default; it writes only with an explicit `--output
<path>` or `--write-generated-reference` option.

See `method.md` for the evidence-led conversion method and `derived/reference.md`
for the generated human view.
