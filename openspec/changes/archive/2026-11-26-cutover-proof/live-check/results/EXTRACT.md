# Reduced extracts of `run.json` and `messages.jsonl`

`u/` and `u-v1/` hold the run's `measure.json`, `verify.json`, `state.json` and `scan-dispositions.json` in full, and **reduced extracts** of `run.json` and `messages.jsonl`. The full files stay in `R` (`~/.cache/osgk-work/c7a-live/<run>/`), where the comparison's locators read them (Change Review round 1, finding 10).

- **`run.json` keeps:** the run name, side, brief, slug, stop mode, change name, start and end times, the stop commit, `stoppedBy` and `stopCause`, `driverStarted`, the planner session, the sessions open at the end (id, name, status) and the run limit. It drops the Paseo listings (`seen`, `closedAtEnd`, `kept`, `openAfterClose`), the snapshots, the scan and ceremony records, the pass-off table and the host paths.
- **`messages.jsonl` keeps:** per owner message its time, key, session, `ok`, the reason for the key (`why`) and the text sent. It drops the harness output (`out`, `err`).
- **What the extracts cannot show:** the dropped parts. Anything the Results cite from them (the owner-message count, times and keys, the stop commit and time, `driverStarted`, `openAtEnd`) is in the extract; anything else is read in `R`.
