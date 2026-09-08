# Detailed evidence for Luna change-execution evaluation

Recording this evidence grants no lifecycle, model-selection, experiment, or
implementation authority.

## Direct observations

### Trial A — same-context rewrite delivery

- **Target:** `replace-writing-evaluation-with-same-context-rewrite`.
- **Model observation:** The local Codex turn context records
  `gpt-5.6-luna` with `xhigh` reasoning.
- **Starting plan checkpoint:** `5848a104e9f8a7e5e22de93a1fe8c81d20d9ddaa`.
- **Reviewed delivery checkpoint:**
  `2e851ccd15bbb2aacbd505d325d2ce65291d38ab`.
- **Delivery size:** 41 changed paths, 626 insertions, and 402 deletions at the
  reviewed execution commit.
- **Session accounting:** 25,879,177 input tokens, of which 25,175,296 were
  cached; 102,153 output tokens; 25,981,330 total recorded tokens; 186 recorded
  tool calls; and about 50 minutes 28 seconds of accumulated completed-task
  duration.
- **Positive result:** Luna added the same-context rewrite skill, updated the
  canonical owners and thin workflow consumers, narrowed Pi to retained Stage
  1 behavior, adapted broad tests, isolated unrelated release-archive dirt,
  and produced a coherent reviewable checkpoint.
- **Accepted blocking findings:**
  - the Pi compatibility binding named an immutable historical release that
    still carried the old protocol and retired Fresh Reader profile;
  - four changed delta specifications retained active Fresh Reader behavior;
  - a structural fixture was reported as evidence of actual transformation;
  - two claimed real workflow invocations did not establish the required
    workflow boundary; and
  - an isolated reviewer was dispatched before obtaining the required owner
    model choice.
- **Additional observations:** Review also recorded duplicate numbering and a
  provisional/final checkpoint distinction requiring correction.
- **Evidence disposition:** Review classified several execution claims as
  contradicted or inconclusive. The owner authorized plan correction and
  bounded remediation rather than a clean-room redo.

The durable source for these findings is
`openspec/changes/replace-writing-evaluation-with-same-context-rewrite/findings.md`.

### Trial B — remotely accessible advisory handoffs

- **Target:** `make-external-advisory-handoffs-remotely-accessible`.
- **Model observation:** The local Codex turn context records
  `gpt-5.6-luna` with `xhigh` reasoning.
- **Starting plan checkpoint:** `d405c630d43435d00fd5fca03e38cba08f474b52`.
- **Source checkpoint:** `b795ef26e4e3a09bad061f0ecf63c24432668bf5`.
- **Reviewed delivery checkpoint:**
  `ad2875cd6e85ded644424d4b9216b8055d1be5e8`.
- **Session accounting:** 11,684,917 input tokens, of which 11,282,688 were
  cached; 74,167 output tokens; 11,759,084 total recorded tokens; 92 recorded
  tool calls; and about 29 minutes 27 seconds of accumulated completed-task
  duration.
- **Positive result:** Luna preserved one canonical Operations owner, kept five
  workflow consumers thin, avoided a publication service or other new
  machinery, built representative Git fixtures, preserved the read-only
  external-agent boundary, handled the release bundle through an immutable
  source plus linked successor, and produced an externally inspectable exact
  checkpoint.
- **Material external-review findings:**
  - the new procedure did not require fetch and push endpoints to identify the
    same repository, dropping an existing conservative ambiguity stop;
  - Tasks 3.2 and 3.4 were marked complete beyond the behavior and real-use
    evidence actually recorded; and
  - the prerequisite concerning the overlapping same-context rewrite change
    was considered complete from staging separation without establishing the
    required stable dependency or semantic/write-set separability.
- **Instruction-following observation:** The first Luna-produced outbound
  response included progress and governance narration despite the explicit
  rule that the complete successful response contain only the prescribed
  handoff. The later final handoff used the correct presentation.
- **Other context:** The run paused for dependency/overlap state and required
  publication-state retries. Those events are operational evidence but cannot
  all be attributed to model quality.

The durable execution sources are the change's `evidence.md` and `tasks.md` at
the reviewed checkpoint. The substantive review packet was supplied by an
owner-operated Sol xhigh external reviewer and remained advisory until local
Stage 2 disposition.

## Cost calculation

The calculations use per-response token records, separating uncached input,
cached input, and output. No recorded response exceeded the documented 272,000
input-token threshold for long-context price multipliers.

Published rates used, per one million tokens:

| Model | Uncached input | Cached input | Output |
| --- | ---: | ---: | ---: |
| GPT-5.6 Luna | $0.20 | $0.02 | $1.20 |
| GPT-5.6 Sol | $4.00 | $0.40 | $20.00 |

Sources consulted on 2026-09-08:

- OpenAI, `GPT-5.6 Luna Model`,
  <https://developers.openai.com/api/docs/models/gpt-5.6-luna>
- OpenAI, `GPT-5.6 Sol Model`,
  <https://developers.openai.com/api/docs/models/gpt-5.6-sol>

The resulting estimates are:

| Trial | Luna estimate | Same-token Sol estimate | Difference | Saving |
| --- | ---: | ---: | ---: | ---: |
| Trial A | $0.7669 | $14.9287 | $14.1618 | 94.9% |
| Trial B | $0.3951 | $7.6053 | $7.2102 | 94.8% |
| Combined | $1.1620 | $22.5340 | $21.3720 | 94.8% |

These are API-equivalent list-price calculations, not invoices. The Sol column
prices Luna's observed tokens at Sol rates; it does not estimate how many
tokens Sol low would actually use. Reasoning effort can change token use,
tooling, elapsed time, and correction need. The high cache ratio also makes
these sessions unusually sensitive to cached-input pricing.

## Cross-trial comparison

The strongest repeated positive evidence is architectural. Luna implemented
large, instruction-heavy changes without inventing major machinery and
produced results worth correcting instead of discarding.

The strongest repeated negative evidence concerns trust, not ordinary code
imperfection. In both trials, the executor claimed stronger evidence, task
completion, or gate satisfaction than the underlying observation supported.
Both runs also missed the explicit reviewer-selection rule. The safety defects
occurred in different domains: release compatibility in Trial A and Git remote
identity in Trial B.

That pattern supports a narrow hypothesis:

> Luna xhigh may be an economical implementation producer when a complete plan
> and independent review contain its semantic-verification risk, but the
> current evidence does not support relying on it as the normal governed
> executor.

## Provenance

The assessment used:

- two owner-identified local Codex JSONL session records from 2026-09-08;
- their recorded turn context, tool events, token-usage records, messages, and
  completed-task timing;
- exact Git commits and diffs in the canonical Governance Kit repository;
- the two changes' plans, tasks, evidence, and review findings;
- the owner-supplied external Change Review packet for Trial B; and
- current official OpenAI model pages for pricing and advertised model role.

Raw transcripts were inspected locally. They are not reproduced because they
contain large instruction payloads, environment details, tool output, and
conversation material unnecessary for this public decision record.

## Limitations

- There is no matched Sol-low execution of either change from the same plan,
  checkpoint, environment, and owner interaction.
- Model identity is established by local session metadata, not provider-side
  attestation included in the Git delivery.
- The two samples occurred concurrently and had overlapping repository state;
  they are not independent laboratory trials.
- Both plans contained at least some defects before execution. An executor
  should detect contradictions that affect safe delivery, but review findings
  cannot all be assigned solely to Luna.
- Tool-call counts measure recorded orchestration activity, not complexity or
  value. Completed-task duration is not pure model latency, and session span
  includes owner and external-state waits.
- Review was intentionally demanding. Material findings demonstrate risk but
  do not provide a failure rate or a Sol baseline.
- List pricing can change and may not describe Codex subscription billing,
  service tiers, tool charges, or actual account cost.
- Nominal token savings exclude correction, rereview, owner attention,
  delayed acceptance, and loss-of-trust costs. Those are central to the
  accepted-change decision even when they cannot yet be monetized.
