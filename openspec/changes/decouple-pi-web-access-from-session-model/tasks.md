## 1. Decouple main-agent web resolution from the session model

- [ ] 1.1 In `.openspec-kit/pi/package/extensions/index.ts`, resolve one supported `openai-codex` search model and credential for the main-agent web tools independent of the session's provider and model, preferring the session model only when it is already supported.
- [ ] 1.2 Fail closed with an explicit actionable error when no supported Codex model or credential resolves; admit no result and perform no provider fallback or substitution.
- [ ] 1.3 Record the model that actually performed each search in the tool result.

## 2. Extend focused Pi web evidence

- [ ] 2.1 Add coverage for a non-`openai-codex` session with a qualified Codex credential: bounded search and result-scoped read succeed, budgets and citation allowlisting hold, and the recorded model is the resolved Codex model.
- [ ] 2.2 Add coverage for the unavailable case: no resolvable supported Codex model or credential produces the actionable fail-closed error with no fallback.
- [ ] 2.3 Confirm the compatibility guard, per-agent-run state reset, untrusted-evidence labeling, and isolated Stage 1 qualification and failure behavior remain unchanged.

## 3. Update the affected documentation

- [ ] 3.1 Update `.openspec-kit/pi/package/README.md` to describe main-agent web availability through the qualified `openai-codex` model and credential rather than the chat session's model, preserving the security model text.
- [ ] 3.2 Inspect `.openspec-kit/docs/openspec-integration.md` and `.openspec-kit/standards/isolated-agent-profiles.md`; update only where they state session-model binding for the ordinary main agent.

## 4. Validate the delivered change

- [ ] 4.1 Run the focused Pi test family and strict OpenSpec validation.
- [ ] 4.2 Run `git diff --check` and the repository link/structure checks for changed documentation.
