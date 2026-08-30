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
standard output. Each ordered fact definition has one result. The compatibility
key for its stable fact-definition ID is `ruleId`:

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

For each fact's meaning, provenance, rationale, structural outcomes, and
limitations, see the generated [governance qualification fact
catalog](generated/governance-qualification-rules.md). The compatibility
filename still contains `rules`, but the document defines facts. It does not
give Plan Review or another lifecycle phase instructions, and no current Plan
Review procedure consumes the report automatically.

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

## How future shadow checks work

A shadow check is a later observation of this advisory capability during
ordinary authorized work. It does not add a gate or authorize extra work.

1. During a naturally occurring Plan Review, the responsible agent may run the
   report only when the ordinary review is already authorized.
2. For each field being checked, the agent compares the report value with a
   fresh direct check of the exact source named in the fact catalog. The report
   cannot serve as its own verification source.
3. The agent classifies that field as:
   - `supported` when the report and direct source agree;
   - `contradicted` when the report states a false fact or blocker, or misses a
     deterministic blocker; or
   - `inconclusive` when the source or comparison is unavailable or ambiguous.
4. The owning change's ordinary evidence may retain only the fact-definition
   ID, sanitized input classification, report result, direct-check result,
   correction burden, and limitation. Do not retain transcripts or create
   telemetry or a separate evidence system.
5. Stop collecting observations if privacy-safe evidence cannot be retained,
   ordinary work becomes materially burdened, or the capability is removed. A
   confirmed false-authority result, false blocker, or missed blocker prevents
   promotion of the affected field.
6. Roadmap Item 3 may later use these observations as evidence when the owner
   decides whether to retain, refine, promote, or remove the capability. The
   observations themselves never make a field mandatory or grant lifecycle
   authority.
