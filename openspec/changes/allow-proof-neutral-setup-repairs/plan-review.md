# Plan Review: allow-proof-neutral-setup-repairs

## Round 1

- **Reviewed checkpoint:** `ef058b45eba226711563784c8d994a14372eabe9` (base merge `55f36e6d`).
- **Entry:** automatic from Change Initiate after owner approval of the exact diffs.
- **Coverage / rigor:** new / Focused.
- **Stage 1:** external advisor, at the owner's direction ("i will route to external reviewer"). The owner returned the External Governed Work Packet manually into the presiding conversation; it was not published to an Issue. The advisor reported OpenSpec 1.14.1, strict change and spec validation clean, 7 delta operations across 5 specs, all accepted scenarios retained, and `git diff --check` clean.
- **Stage 2:** presiding local agent checked each finding against the checkpoint.

| Finding | Summary | Local check | Disposition |
| --- | --- | --- | --- |
| 1 (High) | W1 froze code, inputs and tools in every workflow, contradicting authorized implementation fixes, and implied effect permission from an unchanged claim | Confirmed against `change-execution` "An ordinary check fails" | Accepted; advisor's replacement for "Correct when the result is unchanged", one added and one revised `governed-work` scenario |
| 2 (Medium) | "2 per run" could renew per successor | Confirmed | Accepted; one cumulative recovery sequence with shared wall-clock limit; budget scenario and experiment-readiness wording revised |
| 3 (Medium) | Fast check required even when none exists | Confirmed | Accepted; conditional fast-check text and requirement wording |
| 4 (Medium) | Shared progress vs proof progress conflict; fixture scenario and case 6 could postpone a stop | Confirmed | Accepted; T1 reset ending, brittle-fixture scenario, case 6, "allowance never postpones an earlier stop" |
| 5 (Medium) | Long-running work omitted from I1, R1 and plan-review delta | Confirmed | Accepted; "long-running" added, "proposes" replaces "grants" in planning conditions |

Minimum sufficiency: corrections tighten wording on existing surfaces only; no new surface, tool, test or effect. Preserved: shared-rule placement, default 2 with justified owner-approved increases, wall-clock and fast-loop priority, experiment integrity rules, static proof, AGENTS block exclusion, Decision 8 limitation.

Proof consequence: Automated Evidence 3 and task 3.2 replaced with the advisor's case set and boundary cases. Automated Evidence 1–2 and Human Acceptance 1 unchanged.

Owner approval: "approve" (correction meaning and Change Update route). Route: Change Update, then Plan Review re-entry with bounded coverage.
