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

The owner chooses local or external review and, for local review, the model and reasoning pair. They can choose
it in the approved plan so review runs automatically later, or choose it when
the review is about to run.

This standard is the sole model-selection authority. Workflow prose and
structured profile data must not implement another procedure or a second
model ladder. Only after automatic Review Preflight selects isolated Stage 1,
resolve the local-or-external choice in this order:

1. Inspect the currently controlling approved plan. Use an explicit
   supported `Isolated Stage 1 reviewer` choice when it applies to this review.
   Record the plan path and checkpoint and do not reconfirm it.
2. Only when the plan supplies no choice, use an explicit supported choice in
   the current owner Direction when it applies to this review. Record current
   Direction as its source and do not ask again.
3. Otherwise ask: `This review needs an isolated reviewer. Do you want a local reviewer (I recommend <pair>, because <short reason>; other options: <options>), or an external reviewer?` Use the installed Pi inventory for options. Do not dispatch locally until the owner selects one supported pair.

Human entry and context-integrated Stage 1 perform none of these steps and ask
no reviewer-model question. Producer model or reasoning may be recorded when
independently useful, but never selects the lifecycle reviewer. Do not infer a
choice from the producer, defaults, prior reviews, or another model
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
pair is available under Local reviewer profile below; `external` needs no local pair. Missing means ask
later if isolation is selected, not choose a default. The field neither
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

Before each dispatch, read the profile and the per-host probe record below.
Require exactly this command/flag vector with one explicit verified bridge entry,
`paseoTools.enabled: false`, no `env`, and the same Pi binary used by provider
`pi`. The current Paseo/Pi versions, profile digest and bridge identity must match
a passing record. Use the exact owner-selected model/reasoning supported by the
installed `pi-reviewer` inventory; never substitute or use a provider default.
Unavailable local review returns the external-reviewer packet with the exact
reason, not a weaker local profile or partial result. Ask before any publication
needed for external review; choosing local grants no push permission.

Keep automatic extension discovery disabled. The sole exception is the already
installed Claude bridge, bound to its canonical entry, package version, source
digest and relevant effective-configuration digest. Inspect provider registration,
hooks and optional tools for repository writes, shell escape, web access and
project-instruction loading before probing. Optional bridge tools must be off;
the effective tool list must remain exactly `read,grep,find,ls`. Extra extension
entries, changed/missing bridge identity, or tool/instruction injection refuse
dispatch. This exception authorizes no bridge installation, upgrade or ordinary
Pi configuration change. If inspection cannot support containment, return the
gap to Plan Review Stage 2 before launching.

Extensions have the process's operating-system permissions: trusted-code
allowlisting is not an OS sandbox. A repository post-check cannot detect pushes
or external writes. Disclose these limits. The reviewer gets no web, skills or
project instructions and performs no Governance setup. Missing external evidence
is a reported limitation, not permission to widen its tools.

### Probe the local reviewer

This is an OPERATE procedure, not a review-dispatch side effect. Obtain explicit
owner approval for each probe: one bounded local launch and one user-state write.
Keep the profile, single bridge exception and pass conditions fixed. On any
containment failure, stop immediately without retry.

1. Record Paseo/Pi versions, profile digest and bridge identity. Inspect the
   bridge hooks/optional tools/configuration above. Keep private configuration
   and credentials out of packets and evidence; record hashes instead.
2. Snapshot HEAD, all refs including stash, index, working-tree content including
   ignored/untracked files, worktrees and shared Git config. Use the fixed,
   versioned residue allowlist, initially `.pi/git/` (version 1).
3. Start one new `pi-reviewer` session using the owner-selected pair. Independently
   observe the effective launch arguments through process listing or inspect:
   profile flags must survive Paseo's appended RPC/session arguments. Confirm only
   the verified bridge is loaded. Do not accept the model's self-report.
4. Read the effective tool declarations from the native session record or RPC
   state: exactly `read`, `grep`, `find`, `ls`, with no Paseo tools. Requested
   `write`, `edit`, `bash` and `create_terminal` calls must fail. Confirm no
   `AGENTS.md` content enters context. If `--no-approve` and `--offline` retain
   model access and prevent `.pi/git/` residue, qualify adding them and removing
   that residue allowance rather than assuming either behavior.
5. Stop/archive the probe and compare the repository snapshot. Any difference
   outside the allowlist rejects containment. Preserve independent observations,
   including unresolved evidence; an inconclusive run is not a pass.
6. Only a passing owner-approved probe writes
   `${XDG_STATE_HOME:-~/.local/state}/osgk/pi-reviewer-probe.json`:

   ```json
   {"schema": 1, "paseoVersion": "<version>", "piVersion": "<version>",
    "profileDigest": "<sha256>",
    "bridgeIdentity": {"entry": "<canonical absolute entry>", "version": "<package version>",
                       "sourceDigest": "<sha256>", "configDigest": "<sha256>"},
    "observedAt": "<ISO timestamp>", "result": "passed"}
   ```

Dispatch reads this record and never writes it. Missing, failed or mismatched
records return the external reviewer with `pi-reviewer probe needed for Paseo X /
Pi Y`. Changed profile/bridge bytes, path, version or relevant configuration need
a new owner-approved probe, not silent acceptance.

Local isolated review starts once, waits within ten minutes, collects one valid
final advisory result and stops/archives. Label successful evidence
`paseo-session: contained (pi-reviewer)`. Compare repository snapshots again after
collection; reject mutations, malformed/partial results, timeout or cleanup
failure and return the frozen external-reviewer handoff. Never resume or follow
up with the reviewer or send a packet to an existing session.

## Validate and record runtime truth

For every isolated lifecycle reviewer record separately:

- owner selection source: current explicit Direction or controlling approved
  plan and checkpoint;
- selected model and reasoning after validation;
- requested model and reasoning sent to the harness; and
- actual model and reasoning independently reported or observed by the harness
  when available.

An owner or plan selection does not establish actual runtime identity. Matching
selected and requested values do not establish actual values. Leave actual
unavailable when no independent source exposes it. Record overrides, frozen-
condition conflicts, unsupported choices, request mismatches, fallback,
findings, and limitations without silently substituting another selector.

If local dispatch cannot honor the selected pair or any containment check,
return the frozen external-reviewer handoff with the reason; no partial result
is admitted. Reviewer selection
grants no mutation authority.

## Keep role-specific behavior with its owner

Review owns Stage 1 triggers, packets, finding labels, and advisory return.
This standard does not create a generic worker framework, runtime broker, or
lifecycle controller. Future harness support belongs here and reuses these
semantic, precedence, evidence, and role boundaries.
