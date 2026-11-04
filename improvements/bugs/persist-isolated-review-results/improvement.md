# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Persist isolated review results durably before the reviewer session ends
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

A local isolated Stage 1 review returns its result only once, inside the JSON
that `session-handoff.mjs start` prints on stdout. The helper then ends the
reviewer session. Nothing writes the result to a file. If the calling agent
truncates, loses or never reads that stdout, the presiding agent has no
recorded copy, and the review appears lost.

This affects every owner and presiding agent that relies on isolated Plan
Review or Change Review. A lost result tempts a re-run, which costs a full
review round and, under the review rules, needs owner approval.

Desired outcome: a completed Stage 1 result always exists in one durable,
verifiable place before the reviewer session ends, and Stage 2 starts only
from that copy.

## Current understanding and evidence

- In `.openspec-kit/lib/session-handoff/review.mjs` on `main` (`4aab4c1a`), the
  helper collects the result with `paseo logs <id> --filter text`. It returns
  the text in its result object, and `bin/session-handoff.mjs` prints that
  object to stdout. The only files the helper writes are the packet and the
  delivery diff, both in temporary directories that it removes afterwards.
- Incident, 2026-11-04: in a consuming project, the presiding agent showed
  only the last 6,000 characters of the helper's stdout for an
  effectively-new isolated Plan Review. Findings 1–7 of 10 seemed lost. The
  agent told the owner they were unrecoverable and offered a re-run. The full
  23 KB result was later found in the reviewer's own Pi session file under
  `~/.pi/agent/sessions/`. The agent's truncation caused the loss, but the
  design gave it only one fragile copy, and it did not know where to look to
  recover it.
- This is the third failure in the same family of an ephemeral review result.
  See [Related proposals and roadmap fit](#related-proposals-and-roadmap-fit).

Limitation: this packet does not say whether `paseo logs` still returns text
after the helper's cleanup ends the session. The incident recovery used the
provider session file.

## Exploration, ideas, and options

1. **Agent guidance only:** tell agents never to truncate helper stdout.
   Rejected because the result would still have a single fragile copy and
   would still be lost on a crash, timeout or context compaction.
2. **Write into the reviewed change folder:** rejected because it mutates the
   checkpoint under review and mixes advisory reviewer output into governed
   artifacts before Stage 2 has assessed it.
3. **Helper-owned durable private file (recommended):** the helper writes the
   result before it ends the session, outside the reviewed worktree, with its
   identity and hash.
4. **Rely on provider session files:** this is useful for recovery, but it is
   provider-specific and not a contract.

## Recommendation and likely value

1. **Persist:** before it ends the reviewer session, the helper writes the
   located result to a private file, for example
   `~/.cache/osgk-review/<change>/<kind>-round-<n>-<checkpoint>.md`, with mode
   0600. The file records the change, kind, round, checkpoint, reviewer
   session id, validation and a SHA-256 of the text. Stdout returns the path,
   the hash, the finding headings and a short summary instead of only the full
   text.
2. **Stage 2 admission:** Plan Review and Change Review Stage 2 read the result
   from that file. They start only when the file exists and its hash matches.
   The review record cites the path and hash.
3. **Recovery rule:** the review standard tells agents that a missing or
   truncated result is recovered from the persisted file, then from
   `paseo logs <id>`, then from the reviewer's provider session file. It is
   never replaced by re-running the review, and the agent must not report the
   result as lost until those sources are checked.

Value: no lost review rounds, no false "unrecoverable" reports to the owner,
and an auditable link between the review record and the exact reviewer output.

## Related proposals and roadmap fit

- Archived change `validate-local-review-results` (2026-10-16) stopped the
  helper discarding output that failed its format check. It did not persist
  accepted output.
- Archived change `recoverable-session-handoff-interruption` (2026-10-29)
  addressed a review lost when a shell time limit killed the blocking helper.
  It did not make the result durable.
- This packet completes that family. No active packet or roadmap item
  overlaps. No roadmap is needed.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
