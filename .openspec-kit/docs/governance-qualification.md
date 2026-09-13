# Inspect Plan Review facts with the shared catalog

The former fixed `osgk-governance-qualification-report/v1` report and inventory
are retired. Their useful read-only suppliers now serve the explicit
`plan-review.preflight` selection in the shared agent-action fact catalog. This
is a breaking wire-format migration; callers must consume
`osgk-fact-consumer-result/v1` and stable `definition` identities.

Run the optional structural inspection from an installed project root:

```sh
node .openspec-kit/bin/governance-qualify.mjs \
  --change <change-name> \
  --action plan-review \
  --operation preflight \
  --frame-ref <opaque-qualified-frame-reference>
```

The result contains only the facts selected for `plan-review.preflight`, their
source, freshness, limitation, and one of `fact`, `unknown`, `conflict`, or
`blocker`. It is read-only and advisory. It does not enter Plan Review, select a
reviewer, establish authority or readiness, judge plan quality, or prove
acceptance. Unsupported consumers fail rather than falling through.

The same source catalog also selects the repository, worktree, Git, runtime,
session, and committed-frame observations used by
`governance.confirm-frame`. Neither consumer implies that the catalog is a
closed evidence universe. See the generated [fact catalog](generated/agent-action-facts.md)
for the selected definitions and their limitations.

If runtime, repository, change, or schema facts are unavailable or conflict,
inspect the named direct sources and follow [OpenSpec integration
troubleshooting](openspec-integration.md#troubleshoot-safely). Only the owning
lifecycle workflow may decide a correction or route.
