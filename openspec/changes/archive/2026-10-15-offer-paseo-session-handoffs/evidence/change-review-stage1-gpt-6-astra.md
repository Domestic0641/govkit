# Isolated Change Review Stage 1 result

Session 5eee3635-725b-48f8-9d09-54b94f95f3df, paseo-session: contained (pi-reviewer), reviewed 3c18841f.

F1 — blocking — `.openspec-kit/lib/session-handoff/review.mjs:31–33`: Any existing absolute path passes as the trusted Claude bridge, so an unrelated extension is admitted despite the preserved bridge-only rule. Fix: compare against an independently configured, documented bridge entry path and test rejection of another existing extension; no digest/probe machinery is needed.

F2 — blocking — `.openspec-kit/lib/session-handoff/review.mjs:67`: Both stop and archive failures are swallowed, allowing `completed` even when the reviewer remains running, contrary to the mandatory cleanup-failure fallback. Fix: report cleanup outcomes and reject the review if session termination cannot be established; add failure tests.

F3 — should-fix — `.openspec-kit/lib/session-handoff/review.mjs:52,83–96`: Local review accepts an omitted reasoning level and never checks inspected model/reasoning against the request; provider defaults or substitutions can therefore produce an admitted review. Fix: require the complete owner-selected pair, validate availability, compare independently observed configuration, and test missing/mismatched settings.

F4 — should-fix — `.openspec-kit/lib/session-handoff/index.mjs:26–32`: The advertised Paseo `wait`, `collect`, `end` and `detach` operations all return `implementation-unavailable`; only `start` is implemented, contradicting the normative helper contract and documentation. Fix: implement the promised operations with bounded session ownership, or obtain an explicit contract correction to expose only atomic starts.

F5 — should-fix — `.openspec-kit/lib/session-handoff/review.mjs:90–110`: The ten-minute clock starts after launch, and collection plus stop/archive receive additional independent timeouts after the remaining review wait expires. Fix: establish one absolute deadline before launch and enforce its remaining budget across the sequence, reporting elapsed time and bounded cleanup separately.

F6 — should-fix — `.openspec-kit/lib/session-handoff/review.mjs:111–112`: Malformed results return before the repository post-check; timeout and other post-launch failures likewise skip it, potentially hiding repository mutations under a generic fallback. Fix: perform and report the post-check on every post-launch exit after cleanup, with tests combining malformed output or timeout with mutation.
