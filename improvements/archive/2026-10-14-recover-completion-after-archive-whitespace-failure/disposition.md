# Adopted into change recover-interrupted-change-completion

- **Disposition date:** 2026-10-14
- **Authority:** In this Change Initiate conversation, the owner chose to deliver this packet as its own standalone change, picked the approach that reorders Change Complete with a practice archive in a minimal temporary copy, and replied "Approve".
- **Result:** Adopted as advisory evidence for a standalone change. It grants no implementation authority.
- **Destination:** `improvements/archive/2026-10-14-recover-completion-after-archive-whitespace-failure/`
- **Change plan:** [recover-interrupted-change-completion](../../../openspec/changes/archive/2026-10-14-recover-interrupted-change-completion/proposal.md)

`improvement.md` is byte-identical to checkpoint `f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`.

The adopted change replaces two of the packet's recommendations:

- **Admission and recovery after an archive (recommendations 1 and 2):** the change moves every check that can fail ahead of the real archive, so the archived-target refusal stays unchanged. No Change Complete exception is added for archived targets.
- **Whitespace prevention (recommendation 3):** a fresh 2026-10-14 probe found that OpenSpec 1.14.1 does not add blank lines at the end of synced specs. Whitespace prevention is therefore limited to a practice-run check and a regression test.

The original wording stays as a historical record. Unrelated and deferred packets are unchanged.
