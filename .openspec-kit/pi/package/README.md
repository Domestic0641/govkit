# OSGK extension for Pi

The OSGK Pi extension connects a compatible Pi agent session to the Governance Kit installed in your project.

The Kit supplies rules and workflows. The extension delivers Governance instructions
automatically, relates them to Pi session activity and adds the tools below.

**The extension ships with the project's Kit. Installing its files does not prove trusted loading or qualified Governance delivery.**

## What the extension provides

### 1. Automatic Governance confirmation

For each eligible human message delivered to the qualified Pi session, the extension supplies the appropriate turn-specific Governance instructions privately to the model.

The agent uses those instructions, the current conversation and the project's Governance rules to determine whether to retain or establish the working mode and, when GOVERNED, the exact target and authority.

A clarification answer is treated as another ordinary human message.

Internal tool calls and model continuations do not cause another automatic Governance instruction packet for the same human input. Later model requests in that turn receive only one compact qualified mode/frame reminder; it does not restart confirmation or grant permission, and changed or unqualified state replaces or suppresses it.

The extension delivers instructions; **the agent remains responsible for interpreting owner intent, and receiving workflows remain responsible for authorizing effects**.

### 2. Isolated Stage 1 review

The `osgk_isolated_review` tool can run one bounded review assignment in a fresh Pi child context.

It is designed for an independent Stage 1 assessment under an eligible OSGK workflow.

The child:
- Receives a frozen review packet and the selected review profile.
- Uses only `read`, `grep`, `find` and `ls`, with inherited resources disabled.
- Uses the selected supported model and reasoning level.
- Operates without an ordinary persistent session and within defined time and resource limits.
- Returns advice to the requesting workflow.

It does not implement corrections, grant Human Acceptance, make lifecycle decisions or replace the presiding review workflow.

### 3. Progress guidance

The extension encourages meaningful progress updates during longer tool work,
not routine tool-call narration. This is model guidance, not a timer, mandatory
update frequency or control-return event.

### Optional research tools

OSGK registers no `web_search` or `web_read` and has no web-access dependency.
Projects may independently choose trusted research tooling when external
evidence would improve their work. That tooling remains project-owned and is
not inherited by the isolated reviewer. Missing material evidence must be
reported and handled through an eligible manual or external advisory route.

## How OSGK records support session continuity

The extension allows OSGK to maintain **its own custom records inside Pi's existing session history**. Those entries track Governance action invocations, instruction-delivery evidence and certain failures or uncertainties, so OSGK can assess which prior confirmation is applicable to the current session.

OSGK uses Pi's session and tool-call identifiers to connect a record to the activity that produced it. The records support continuity and diagnosis; they do not independently authorize work, replace lifecycle records or prove that an effect succeeded. OSGK does not create a separate permanent session-history database.

For supported canonical Bash confirmation, bounded call-lifetime attempt/completion evidence also preserves correlation when stdout is redirected or mixed. Standalone and unchanged-output `tee` remain supported; multiple or incomplete attempts remain uncertain. Ordinary unrelated errors do not alone discard qualified state. See the [confirmation invocation boundary](../../docs/governance-confirmation.md#confirmation-in-a-bash-call) for forms, limitations and recovery.

## Install and load the extension

Follow [Install or upgrade OSGK](../../docs/install-or-upgrade.md#start-pi-in-the-project) for normal setup. Governing agents use the [integration runbook](../../docs/pi-integration-agent.md) for qualification and legacy transitions.

The Kit integration installs the discovery entry and matching implementation.
Start Pi in the intended project and resolve its normal trust prompt. The
governing agent handles compatibility, loaded-source and session qualification.

Do not load a released copy and a source-development copy of OSGK at the same time.

The thin `.pi/extensions/osgk.ts` entry forwards to the implementation at
`.openspec-kit/pi/package/extensions/index.ts` in the same checkout. The Kit release supplies its matching extension.
Kit file
installation, trusted loading and qualified Governance delivery are distinct
results. Legacy global/local selections need the separately authorized
transition in the agent runbook.

### Bash configuration

In qualified ordinary Pi-through-Paseo sessions, OSGK forwards Pi's configured
`shellPath` from the matching persisted global and trusted-project settings.
A trusted project setting overrides the global setting. OSGK uses the current
project's actual trust; it neither grants trust nor writes settings.

When applicable settings are readable and no path is configured, Pi's native
Bash discovery applies. An invalid explicit path refuses execution without
fallback. If applicable settings cannot be read or parsed reliably, OSGK
refuses execution with a bounded diagnostic. This settings-error refusal is an
OSGK safety rule, stricter than Pi's native settings warnings.

Automatic integration supports Bash only. Qualify the running session's
persisted settings source, agent directory and trust through the
[Pi integration runbook](../../docs/pi-integration-agent.md). Fresh settings
reads do not establish equivalence with an unreloaded parent cache, arbitrary
SDK overrides or a separately selected agent directory. A source or directory
mismatch requires planning reconsideration before claiming parity.

## Supported environment and qualification

The protocol requires stable Pi 0.84.4 or newer with compatible required interfaces. Paseo is qualified through its actual workspace and startup route; recorded host versions describe individual observations.

Paseo manages workspaces when used; it is not a separate Governance engine or a universal OSGK installation prerequisite.

The Pi context schema permits an absent Paseo agent identity. That does not establish an independently supported standalone Pi delivery route.

A different Pi version, host or startup route requires applicable compatibility and qualification evidence before being represented as supported.

Source tests and SDK fixtures establish only the behavior they actually observe. They do not, by themselves, prove live host loading, provider acceptance or model compliance.

## Security and permission boundaries

Pi extensions execute with the permissions of the user running Pi.

Review the bundled source before loading and authorize any package, project-trust, configuration or session-reload changes separately.

The built-in Pi Bridge supplies bounded session information to subprocesses launched through the trusted Pi bash tool. Same-user programs receiving this context may read or transmit it. The bridge is not a sandbox against untrusted local code.

The isolated reviewer has its own restricted tool configuration, but that does not turn the main extension into an isolated execution environment.

Governance instructions, recorded facts and successful validation never grant permission for unrelated project effects.

## Session evidence and limitations

Governance instructions are projected privately into the model-bound request, not added as an ordinary agent chat message.

OSGK's custom Pi session records can establish that an instruction packet was prepared or projected, and can associate a confirmed action with its session context. They do not establish final provider acceptance, model compliance or guaranteed disk durability.

If a necessary binding or source identity is missing, stale or uncertain, the agent must stop dependent work or follow qualified recovery.

The extension does not provide automatic policy hot-reloading, an independent controller or a persistent Governance conversation.

Without a loaded, qualified extension, the command-line route offers limited instruction and validation assistance rather than equivalent automatic delivery or Pi session-history continuity.

See [Working mode confirmation](../../docs/governance-confirmation.md) for the detailed behavior.

## For maintainers

Source development uses the same local discovery entry, `.pi/extensions/osgk.ts`.
The authoritative implementation remains at `.openspec-kit/pi/package/extensions/index.ts`.
Recognized consumer installations verify managed integrity. Exact canonical
source checkouts may qualify development source without consumer installation
state; that is not immutable installed-release readiness. Host-loader imports
come from compatible Pi; source fixtures use the declared development dependency
and cannot prove normal loading.

The extension also imports runtime helpers and reads policy from the active project's checkout. Consequently, using a released extension does not necessarily isolate an active session from experimental changes to those checkout files.

Read [Source Pi extension development](https://github.com/Domestic0641/openspec-governance-kit/blob/main/README.md#source-pi-extension-development) before developing or testing the extension.

The [Agent action framework](../../docs/agent-action-runtime.md) documents the shared command/action engine and source ownership.
