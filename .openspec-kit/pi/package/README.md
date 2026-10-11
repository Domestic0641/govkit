# OSGK extension for Pi

The OSGK Pi extension connects a compatible Pi agent session to the Governance Kit installed in your project.

The Kit supplies rules and workflows. The extension delivers Governance instructions
automatically, relates them to Pi session activity and adds the tools below.

**Installing OSGK project files does not automatically install or load the extension.**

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
- Uses a restricted read-only tool set.
- Uses the selected supported model and reasoning level.
- Operates without an ordinary persistent session and within defined time and resource limits.
- Returns advice to the requesting workflow.

It does not implement corrections, grant Human Acceptance, make lifecycle decisions or replace the presiding review workflow.

### 3. Public web search and reading

The extension provides two tools to the ordinary Pi agent:

- `web_search` — bounded public web searching with source provenance.
- `web_read` — reading public sources returned by the current agent run's search.

These use the supported `openai-codex` provider and an available compatible model and credential.

The web tools do not automatically use the session's selected model when that model is unsupported for search, and they do not silently switch to an unrelated search provider.

External content is untrusted. Search results do not grant project authority.

### 4. Progress guidance

The extension adds guidance encouraging the main agent to provide meaningful progress updates during longer tool-based work.

Updates should describe substantial progress and what comes next rather than narrating every tool call.

This is qualitative model guidance, not a timer, mandatory update frequency or control-return event.

## How OSGK records support session continuity

The extension allows OSGK to maintain **its own custom records inside Pi's existing session history**. Those entries track Governance action invocations, instruction-delivery evidence and certain failures or uncertainties, so OSGK can assess which prior confirmation is applicable to the current session.

OSGK uses Pi's session and tool-call identifiers to connect a record to the activity that produced it. The records support continuity and diagnosis; they do not independently authorize work, replace lifecycle records or prove that an effect succeeded. OSGK does not create a separate permanent session-history database.

For supported canonical Bash confirmation, bounded call-lifetime attempt/completion evidence also preserves correlation when stdout is redirected or mixed. Standalone and unchanged-output `tee` remain supported; multiple or incomplete attempts remain uncertain. Ordinary unrelated errors do not alone discard qualified state. See the [confirmation invocation boundary](../../docs/governance-confirmation.md#confirmation-in-a-bash-call) for forms, limitations and recovery.

The internal connection between OSGK's commands and Pi's session information is sometimes called the *Pi Bridge*. It is built into this extension. You do not install or configure another component called the bridge.

## Install and load the extension

Follow [Install or upgrade OSGK](../../docs/install-or-upgrade.md#configure-the-pi-extension) for the canonical procedure.

The installation journey covers:
- Checking the compatible Pi version and project protocol.
- Installing or upgrading the recommended extension release.
- Selecting one extension copy.
- Granting the appropriate project trust.
- Checking actual extension loading and supported host behavior.

Do not load a released copy and a source-development copy of OSGK at the same time.

Project installation, extension installation, successful loading and qualified Governance delivery are distinct results.

## Supported environment and qualification

The inspected OSGK protocol pins Pi 0.84.4 and identifies a documented Pi-through-Paseo 0.8.0 qualification route.

Paseo manages workspaces when used; it is not a separate Governance engine or a universal OSGK installation prerequisite.

The Pi context schema permits an absent Paseo agent identity. That does not establish an independently supported standalone Pi delivery route.

A different Pi version, host or startup route requires applicable compatibility and qualification evidence before being represented as supported.

Source tests and SDK fixtures establish only the behavior they actually observe. They do not, by themselves, prove live host loading, provider acceptance or model compliance.

## Security and permission boundaries

Pi extensions execute with the permissions of the user running Pi.

Review the package before installation and authorize any package, project-trust, configuration or session-reload changes separately.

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

Source development uses the entry at `.openspec-kit/pi/package/extensions/index.ts`.

The extension also imports runtime helpers and reads policy from the active project's checkout. Consequently, using a released extension does not necessarily isolate an active session from experimental changes to those checkout files.

Read [Source Pi extension development](https://github.com/Domestic0641/openspec-governance-kit/blob/main/README.md#source-pi-extension-development) before developing or testing the extension.

The [Agent action framework](../../docs/agent-action-runtime.md) documents the shared command/action engine and source ownership.
