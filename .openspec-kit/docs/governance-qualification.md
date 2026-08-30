# Inspect Plan Review structure with an advisory report

Use the governance qualification report to inspect deterministic structure
before substantive Plan Review. It reads the current OSGK preflight and
OpenSpec Status and Apply Instructions results, then reports their facts and a
small set of exact structural checks. It does not start Plan Review, approve a
plan, select a reviewer, or grant authority.

Run it from an installed project's repository root:

```sh
node .openspec-kit/bin/governance-qualify.mjs \
  --change <change-name> \
  --action plan-review \
  --operation preflight \
  --frame-ref <opaque-qualified-frame-reference>
```

`change` names the OpenSpec change. `action` and `operation` must be exactly
`plan-review` and `preflight`; unsupported operations fail without selecting a
fallback. `frame-ref` is a non-empty opaque reference supplied by the calling
workflow. The command echoes it but never dereferences it or treats it as
proof of authority.

## Interpret the result

The command writes one `osgk-governance-qualification-report/v1` JSON object to
standard output. Each ordered rule has one result:

- `fact` means the named current source supports the exact bounded value;
- `unknown` means an admitted source could not establish the value;
- `conflict` preserves incompatible admitted identities without precedence;
  and
- `deterministic_blocker` identifies a failed exact structural prerequisite.

The process exits zero only when every result is `fact`. A nonzero exit and
`attentionRequired: true` are advisory command-health signals. Plan Review
still owns entry, review scope, rigor, reviewer selection, findings,
corrections, and stability. The report never establishes phase, authority,
approval, acceptance, plan or evidence quality, protected meaning, strategy,
or readiness.

For each rule's source, consequence, limitation, and bounded operation flow,
see the generated [governance qualification rule
catalog](generated/governance-qualification-rules.md).

## Troubleshoot safely

- If runtime or health facts are unavailable, follow the existing [OpenSpec
  integration troubleshooting](openspec-integration.md#troubleshoot-safely).
- If change, repository, or schema identities conflict, inspect the named
  source observations. The report chooses no winner.
- If a required planning heading is absent or an explicit reviewer choice is
  invalid, correct it only through the workflow that owns the plan. The report
  performs no mutation.
- If a structured supplier path changes, treat that as a contract mismatch.
  Do not add a filesystem or prose-derived substitute.

If the capability must be rolled back, use an authorized governed change to
remove the qualification manifest, generated projections, library, adapter,
tests, this guide, and its navigation links. Installed-project owners and
agents must not delete those kit-managed paths manually. Existing Plan Review
and OpenSpec commands remain usable because neither depends on this report;
the [Governance contract](../GOVERNANCE.md) selects the qualified change route
and authority.

## Shadow qualification contract

Later naturally occurring shadow use may inform Roadmap Item 3 only under this
lightweight contract:

- The qualified fields are the v1 fields in the generated catalog.
- A qualifying use is an otherwise authorized, naturally occurring Plan
  Review in which the report is compared with a direct check of its named
  source.
- A field is `supported` when both agree, `contradicted` when the report emits
  a false fact or blocker or misses a deterministic blocker, and
  `inconclusive` when the source or comparison is unavailable or ambiguous.
- Preserve only the rule ID, sanitized input classification, report result,
  direct-check result, correction burden, and limitation in the owning
  change's ordinary evidence. Do not create telemetry, transcripts, or a
  separate evidence system.
- A confirmed false-authority result, false blocker, or missed blocker
  prevents promotion of that field. Stop if privacy-safe evidence cannot be
  retained, ordinary work would be materially burdened, or the accepted
  capability is removed.

Only the owner, through Roadmap Item 3, may decide to retain, refine, promote,
or remove this capability. Shadow observations never make a field mandatory.
