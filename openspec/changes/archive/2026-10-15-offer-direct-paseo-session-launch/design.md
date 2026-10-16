# Design

## Context

Three surfaces define when an agent may start a Paseo session outside the helper:

- **The accepted spec.** `governed-work` › "Agents do not bypass the helper" has no exception.
- **The standard.** `harness-workspaces.md` › *Owner-approved session launch* has an "Owner-requested exception" that requires the owner to ask first and to approve the exact command.
- **The managed block.** The line in `agents-block.md` repeats the standard's exception.

The owner wants the agent to offer such a launch proactively.

## Decisions

1. **One rule across all three surfaces.** The spec states the requirement. The standard is the procedural owner. The managed block keeps a short pointer-style summary.
2. **Approval of a described launch, not of a raw command.** The owner approves what the session will do, the full prompt, and the provider, model and thinking level. Showing the command line is optional. The full prompt stays visible because it carries the session's instructions.
3. **Two triggers:**
   - the owner requests a session the helper cannot start; or
   - a session would help fulfil the owner's request.
4. **Fallback.** If approval is declined or absent, the agent returns the prompt for the owner to start.
5. **Unchanged boundaries:**
   - The helper is used whenever it fits.
   - `paseo send` stays prohibited.
   - Each approval covers only the sessions listed in that offer.
   - A launched session gets no inherited authority.
6. **No code.** No helper or runtime change. The generated `AGENTS.md` block is refreshed with the existing generator, not edited by hand.

## Standard wording

Replace the two paragraphs from "Never start or message a Paseo session with direct…" through "…the exception never replaces a launch the helper supports." with:

> Always use the helper for governed work and handoffs when a lifecycle or work launch fits, and never use direct Paseo commands to get around it.
>
> **Offered direct launch.** When the owner asks for a handoff or new session that the helper cannot start, or when a new session would help fulfil the owner's request, consider whether a direct `paseo run` would work. If it would, offer it without waiting to be asked. State exactly what the session will do (working directory or workspace, workflow and target), the full prompt it will receive, and the provider, model and thinking level, with a recommendation. Then ask for approval. The raw command need not be shown. One offer may list several sessions. Run only the approved launches, each exactly as described. If the owner declines or does not answer, return the prompt for the owner to start. The launched session establishes its own Governance and admission and inherits no authority. `paseo send` to an existing session remains prohibited.

Permitted edits: wording and line-wrapping only, provided every element above is kept.

## Managed-block wording

Replace the third bullet of the shared workflow rules in `.openspec-kit/templates/agents-block.md` ("Start or message another agent session only through…") with:

> - Start or message another agent session through [`session-handoff.mjs`](.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch) whenever a lifecycle handoff or owner-approved work transition fits. When the owner asks for a session the helper cannot start, or one would help the owner's request, offer a direct `paseo run`: describe what it will do, its full prompt and the provider/model/thinking, and ask for approval. Run only what the owner approves; otherwise give the owner the prompt. Never use `paseo send`.

Then run `node .openspec-kit/bin/generate-agent-action-catalog.mjs` to regenerate the root `AGENTS.md` block and any derived catalog pages.

## Risks

- **Over-offering.** An agent could offer sessions too often. The "would help fulfil the owner's request" trigger limits this, and every launch still needs approval.
- **Installed projects.** Projects that install the kit get the new behavior at their next kit upgrade. This is intended.
