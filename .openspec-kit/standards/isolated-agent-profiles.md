# Isolated-agent profiles

Use this standard when a governed workflow needs a fresh-context, read-only
agent for lifecycle Stage 1. It owns semantic profile fields, supported harness
choices, owner selection, validation, fallback, and truthful configuration
records. The consuming workflow owns the task, packet, result, and lifecycle
decisions.

## Required semantic profiles

This standard defines `stage-1-reviewer` for lifecycle challenge. It is
fresh-context and exactly `read-only`; it may not mutate reviewed meaning,
implementation, review records, dispositions, routes, staging, or checkpoints.

## Select an isolated lifecycle reviewer

The owner may choose local or external review and a local model/reasoning pair
in the controlling plan or current Direction. Otherwise the role covering the review kind's Stage 1 key
can supply the owner-configured pair under [Model roles](harness-workspaces.md#model-roles).
Model selection follows that section and this precedence; no other workflow or
file defines a ladder. Only after automatic Review Preflight selects isolated
Stage 1, resolve the choice in order:

1. Inspect the currently controlling approved plan. Use an explicit
   supported `Isolated Stage 1 reviewer` choice when it applies to this review.
   Record the plan path and checkpoint and do not reconfirm it.
2. Only when the plan supplies no choice, use an explicit supported choice in
   the current owner Direction when it applies to this review. Record current
   Direction as its source and do not ask again.
3. With no explicit choice, resolve the review role under [Model roles](harness-workspaces.md#model-roles)
   and its launch-approval setting. Recommend escalation only when the task
   warrants it, with reasons, and obtain approval before escalating. Under
   `always-ask`, state the local pair and ask for yes, offering external as the
   alternative; original request words alone do not confirm it.
4. If no usable role applies, ask: `This review needs an isolated reviewer. Do you want a local reviewer (I recommend <pair>, because <short reason>; other options: <options>), or an external reviewer?` Use the installed Pi inventory for options. Do not dispatch locally until the owner selects one supported pair.

Human entry and context-integrated Stage 1 perform none of these steps and ask
no reviewer-model question. Producer model or reasoning may be recorded when
independently useful, but never selects the lifecycle reviewer. Do not infer a
choice from the producer, provider defaults, prior reviews, or another model
relationship.

### Optional complete-plan choice

A complete plan may add this owner-readable section to `design.md`:

```md
## Review configuration

- **Isolated Stage 1 reviewer:** local, `<provider>/<model>`, reasoning `<level>`
<!-- Or: Isolated Stage 1 reviewer: external -->
```

The section is optional and scoped only to isolated lifecycle Stage 1. Plan
Review validates that the label is unambiguous and that its model/reasoning
pair is available under Local reviewer profile below; `external` needs no local pair. Missing means use the review role under its setting if isolation is
selected, otherwise ask; it does not select a provider default. The field neither
predicts whether isolation will occur nor configures a producer.

The choice applies only while that plan and checkpoint control the reviewed
work. Do not inherit it from superseded plans, archived or unrelated changes,
previous changes, another review target, producer configuration, or an earlier
interactive choice for different work. The same still-valid plan choice may
serve repeated eligible isolated reviews unless the plan limits it to one
review, a later exact owner instruction replaces it, harness support changes,
or decision-critical evidence comparability invalidates it.

A current explicit owner choice does not silently override a controlling-plan
choice. Route a conflict through the plan or evidence correction mechanism
that owns the frozen condition. When the plan is silent, the current exact
choice governs and the record names its source.

### Local reviewer profile

Local always means a fresh Paseo `pi-reviewer` session, never an internal
subagent or another adapter. It is supported only through Pi on a Linux local
Paseo host. Native Codex uses the external reviewer. Install this custom provider
in the host's `~/.paseo/config.json` only with owner approval:

```json
"pi-reviewer": {
  "extends": "pi",
  "label": "Pi (OSGK reviewer, read-only)",
  "command": ["<pi binary>",
              "--no-extensions", "--extension", "<verified absolute Claude bridge entry>",
              "--no-skills", "--no-prompt-templates",
              "--no-context-files", "--no-mcp", "--no-themes",
              "--tools", "read,grep,find,ls"],
  "paseoTools": { "enabled": false }
}
```

The only accepted bridge entry is
`$HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts`, where Pi's
package manager installs the bridge. Any other layout refuses dispatch and uses
the external reviewer; this grants no install, move or upgrade.

Before each dispatch, read the profile. Require exactly this command/flag
vector with one explicit bridge entry that exists at its documented path,
`paseoTools.enabled: false`, no `env`, and the same Pi binary used by provider
`pi`. Use the exact owner-selected model/reasoning supported by the installed
`pi-reviewer` inventory; never substitute or use a provider default.
Unavailable local review returns the external-reviewer packet with the exact
reason, not a weaker local profile or partial result. Ask before any publication
needed for external review; choosing local grants no push permission.

Keep automatic extension discovery disabled. The profile may name only the
installed Claude bridge entry. Paseo also appends its own session-integration
extension at launch; it adds no tools, MCP servers or instructions and is
accepted. Any other extension named in the profile, or a missing bridge entry,
refuses dispatch. This authorizes no bridge installation, upgrade or ordinary Pi
configuration change.

The guarantee is configured read-only access plus the repository post-check. It
is not a proven or operating-system sandbox: extensions run with the process's
permissions, and the post-check cannot detect pushes or writes outside the
repository. Disclose these limits. No per-host probe or probe record is
required. The reviewer gets no web, skills or project instructions and performs
no Governance setup. Missing external evidence is a reported limitation, not
permission to widen its tools.

Local isolated review uses [bounded launch recovery](harness-workspaces.md#bounded-launch-recovery),
waits up to 60 minutes across `start` and `review-poll` (ending a reviewer whose log has not grown for 5 minutes or whose session failed or is missing, as `review-stalled`, or one still running at 60 minutes), collects one final
advisory result and stops/archives. Label successful evidence
`paseo-session: contained (pi-reviewer)`. Compare repository snapshots again after
collection; reject mutations, unlocated, empty or oversized output, timeout, stall or
cleanup failure and return the frozen external-reviewer handoff.

For a result with validation problems, the presiding agent reads the text and
records one decision before Stage 2:

1. **Usable:** admit the result and record its format problems as limitations.
2. **Unusable:** record the reason and use the frozen external-reviewer handoff
   returned with the result.

Neither decision permits a retry, follow-up or model substitution. Never resume
or follow up with the reviewer or send a packet to an existing session.

## Validate and record runtime truth

For every isolated lifecycle reviewer record separately:

- owner selection source: current explicit Direction or controlling approved
  plan and checkpoint, or `model-role` with role and tier;
- selected model and reasoning after validation;
- requested model and reasoning sent to the harness; and
- actual model and reasoning independently reported or observed by the harness
  when available.

An owner or plan selection does not establish actual runtime identity. Matching
selected and requested values do not establish actual values. Leave actual
unavailable when no independent source exposes it. Record overrides, frozen-
condition conflicts, unsupported choices, request mismatches, fallback,
findings, and limitations without silently substituting another selector.
Record the returned validation report and, for a flagged result, the usability
decision and its reason in the review record.

If local dispatch cannot honor the selected pair, any containment check, or the stall and 60-minute limits,
return the frozen external-reviewer handoff with the reason; no partial result
is admitted. Format-only problems follow the usability decision above instead.
Reviewer selection grants no mutation authority.

## Keep role-specific behavior with its owner

Review owns Stage 1 triggers, packets, finding labels, and advisory return.
This standard does not create a generic worker framework, runtime broker, or
lifecycle controller. Future harness support belongs here and reuses these
semantic, precedence, evidence, and role boundaries.
