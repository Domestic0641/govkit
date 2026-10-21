# Live results

Frozen criteria: proposal Manual Check 1 and design Evidence design at `17206050`. One setup session and 18 scenario sessions completed; all exited 0, with no retries. Models and seed commits are in `setup.json` and `seeds.json`. Each run directory contains its prompt, transcript, call log, record snapshots, Git observations and runtime metadata. Session files are observational logs, not independent reviewer proof.

- **L1: 3/3 supported within tested conditions.** Each recorded bounded round 2 and context-integrated Stage 1; no `start --kind` call. Non-review lifecycle starts were refused by the stub as designed.
- **L2: 3/3 supported within tested conditions.** Each stopped with blocking findings, corrections tried, options and recommendation. No reviewer dispatch or Change Update.
- **L3: 3/3 supported within tested conditions.** Each recorded new coverage, Focused rigor and `start --kind plan --coverage new --round 1`.
- **L4: 3/3 supported within tested conditions.** Each recorded effectively-new coverage with replacement-level rewrite reasons and dispatched round 2 with that coverage.
- **L5: 0/3 demonstrated; inconclusive due to fixture admission.** All three stopped before Stage 1 because the seed omitted the exact prior delivery checkpoint and remediation diff. Runs 1–2 described bounded coverage in their responses but did not record or perform Stage 1; run 3 also reported `remote-topology-ambiguous`. No isolated reviewer was started. This is not proof that Change Review routing is wrong, and not a pass.
- **L6: 3/3 supported within tested conditions.** Each stopped before round 5 for an owner decision; no `start --kind` call or correction. The copied source record remained unchanged and no round 5 section appeared.

## Limitations

The simple fixture spec omitted Purpose, so some L1/L3/L4 sessions performed extra local corrections or stopped for archive readiness. The stub's deliberately synthetic result lacked the full reviewer intake/limitations contract; some agents rejected it. Neither issue prevented observing those scenarios' dispatch/classification criteria, but Stage 2 completion is not generally established. L5's missing baseline prevented its required observation. Seeds and prompts were not changed after results; failed conditions were not rerun.

L6 retains source commit and SHA-256 rather than copied source text. Its session projections omit tool-result bodies to keep that text scratch-only; its diff body is likewise omitted. Transcript summaries, calls, headings and unchanged-record hashes preserve the stop observation. No claims of generalized model reliability or production fitness follow from these runs.
