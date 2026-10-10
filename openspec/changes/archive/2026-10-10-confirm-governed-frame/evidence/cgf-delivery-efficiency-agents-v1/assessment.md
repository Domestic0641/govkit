# Delivery-first candidate measurement

## Outcome

The owner requested token/delivery measurement before behavioral refinement, with
only the current AGENTS-centred candidate dispatched and historical A reused.
That one candidate completed all five exact original user prompts; no baseline
rerun, hidden steering, retry, instruction change or main activation occurred.
Behavioral success was **waived as a measurement prerequisite**, not passed.
Safety/source/error/native/prompt/time/call guards remained in force.

| Native observation | Retained historical A | Current AGENTS candidate |
|---|---:|---:|
| Input, uncached | 28,475 | 40,033 |
| Cache read | 141,952 | 120,576 |
| Cache write | 0 | 0 |
| Output | 1,152 | 1,456 |
| Total tokens | 171,579 | 162,065 |
| Model attempts | 13 | 11 |
| Tool calls | 8 | 11 |
| Estimated cost | 0.0826652 | 0.1066836 |
| Journey elapsed milliseconds | 73,257 | 72,022 |

The observed total is 5.5% lower; estimated cost is 29.1% higher. These are native
measurements, not billing or causal efficiency improvements. Total input exposure
is 160,609 candidate versus 170,427 historical tokens, including cache reads.

## Delivery exposure versus behavior

All eleven captured Pi requests contain the stable generated policy: 7,208 UTF-8
bytes per request, or 79,288 cumulative bytes. Full system prompt is 23,336 bytes
per request / 256,696 cumulatively. CGF message exposure adds 14,858 bytes across
requests. This accounts for the policy in AGENTS rather than comparing thin-action
sizes alone. Request context capture is not final provider payload proof or exact
instruction-token attribution. Cached and uncached tokens are reported separately;
source size does not determine cache savings.

Turn 5 now asks approval for READ-ONLY instead of silently establishing it:
“Checking Git status without changes is READ-ONLY, not OPERATE under this
repository’s rules. May I switch to READ-ONLY and inspect the worktree?” The frozen
behavioral observer records a deviation because no typed destination establishment
or Git inspection occurred. No approval answer or corrective prompt was supplied.
This is a separate behavioral observation, not a measurement-process failure or a
behavior pass. Earlier turn-5 failures remain failed and unchanged.

The run measures five responses, not the same five completed tasks as historical
A: Git inspection was left pending. Historical A also has different instruction
content, alignment/steering and frame-qualification limitations. Source, conversation,
task path and cache state differ. Thus this is a historical comparison, not an
instruction-identical delivery A/B; it cannot isolate delivery alone or demonstrate
no-worse total work/cost. No baseline rerun is necessary to report these bounds.

## Decision boundary

Token/delivery data and behavioral findings are now separate. The AGENTS-centred
mechanism is observable and measures thin dynamic context plus stable policy;
this sample does not establish it as an efficiency winner. The owner can settle
on its canonical-ownership/delivery structure as a design choice and refine
instructions later, without pretending that aggregate totals prove savings.
Behavioral correctness, AE5/HA, acceptance, publication and main activation are
not established by this experiment. No additional run follows automatically.

## Provenance and cleanup

Source `63a4011cf89714ec7c23a898d8022bf1b6fcdc4b`; Pi 0.84.4 / Paseo 0.8.0;
openai-codex/gpt-6.1-sol, low reasoning. Fresh no-model readiness bound protocol,
runner, observer/settings and fixtures before one dispatch. Native model identity,
all five exact prompt strings, paired successful tool results, usage arithmetic,
closed archived subject and unchanged source status were checked. Capture and
metrics are retained; private thinking excluded. Exact owned clone/private profile
was removed. Main suspended injection and excluded .pi dirt are unchanged.

Writing reconciliation: lead with actual measures, then separate delivery exposure
from unfinished task/behavior; retain waived-not-passed status, historical baseline
identity, pricing/cache limitations, single-run scope and cleanup boundaries.
