# Smoke-test evidence

These sanitized observations support the final Change Review at `ef6227f9` for delivery `cf3ccbc9`. They preserve delivered prompts, visible answers, exact tool arguments/results, chronology, Governance actions and projection receipts. Private thinking and encrypted reasoning signatures are excluded. Source-record hashes identify the original local records; these exports are not byte-identical native sessions and cannot replace runtime trust admission.

- [Native short](native-short.json): corrected extension loaded, three human turns.
- [Manual short](manual-short.json): all extensions disabled, three human turns; saved Pi transcript exists, but the CLI receives no extension-provided native binding.
- [Native long](native-long.json): six complex prompts, 32 tool calls; some prompts explicitly discourage redundant confirmation, so this is coached stress evidence.

All tests use standalone Pi 0.84.4 with openai-codex/gpt-6.1-sol, low reasoning. Each human turn starts a fresh print process and resumes the same saved session. Within-turn tool cycles are real model requests. This does not prove persistent Paseo loading or provider receipt of each ephemeral reminder. Deterministic SDK tests cover request-context construction separately.

The short tests initially stopped after their first turns because a 256 KiB threshold incorrectly counted duplicated streaming JSON. Results were retained. Owner-directed removal of that threshold allowed the same sessions to finish. Execution and continuation fields preserve both phases. The native short's initial 11-task count is incorrect; the final answer correctly reports 10. No accuracy failure is silently removed.

No repository changes, installation, publication or session deletion occurred during the observations. Local raw records remain outside the repository; no private reasoning or credentials are included here. For interpretation, authority, earlier failed observations and acceptance limits, see [the parent evidence record](../../evidence.md#final-change-review--owner-requested-smoke-evidence).


## Persistent supported-host follow-up

[Persistent final observation](persistent-final.json) tests committed source `310dc52a` in one Pi 0.84.4 process managed by Paseo 0.8.0, using openai-codex/gpt-6.1-sol / low. Three human inputs completed with nine tool calls, three automatic receipts, one legitimate initial establishment and no follow-up confirmation calls or failure markers. Process birth predates all three prompts; the designated process remained running after completion. Unlike the observations above, human inputs did not start fresh print processes.

The export excludes private thinking and preserves source ordinals, visible tool chronology, native Governance records and scoped process metadata. It is not a complete provider-request capture or fleet/Windows/loading-cardinality proof. The proposed clearer reminder wording was not applied to this source. See [the observation and review result](../../evidence.md#final-persistent-pi-through-paseo-observation) for frozen scope, original-record hash, historical failures and remaining acceptance.
