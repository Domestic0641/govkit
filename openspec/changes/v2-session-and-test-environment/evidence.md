# Evidence: v2-session-and-test-environment

Delivery evidence recorded by Execute. Labels follow the proposal.
Independent review and Human Acceptance are pending.

## Start state (task 1.1)

- Branch `change/v2-session-and-test-environment`, HEAD
  `0c56606235ae359383ed69b44ba750243384e359`; `git status --short
  openspec-kit2` empty.
- `check-framework`: 64 `ok` lines, no other line apart from the
  `references:` continuation line of the adapters check.
- `check-records`: `0 problems` (15 groups; it takes about 5.5 minutes on
  this host). `check-server`: `0 problems`.
- sha256 `~/.pi/agent/settings.json`
  `18f1d8257c123158ae98ceb7a377c1af0893dbd6bb211785d24f53df97eebcdc`;
  `~/.pi/agent/trust.json`
  `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.
- P: `git status --short` empty; HEAD
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b` (equals the plan's commit).
- `pi --version` 1.5.2; `paseo --version` 0.11.2.
- W2's P-once session file exists:
  `~/.cache/osgk-work/w2-live/run-1/sessions/2026-11-18T19-13-01-169Z_18994250-d521-4e82-94ca-1fb6f3e6282b.jsonl`.
- T and `~/Dev/c3a-spike` do not exist.

## Harness spike (task 1.2)

One session (1 of the 10 of the envelope): agent
`a417a0e7-41a3-4e2e-985a-12d2ed815edb`, `pi` provider,
`claude-bridge/claude-opus-5-5` at `low`, in workspace
`wks_b29404aafc155363` made for `~/Dev/c3a-spike`. The probe extension
`.pi/extensions/probe.js` was one line re-exporting `../../lib/probe.js`.
Observations, for the adapter table (task 6.3):

- S1 `PI_SESSION_ID` and `PI_SESSION_FILE` set in the shell, with
  `PASEO_AGENT_ID`, `PASEO_AGENT_CWD`, `PASEO_HOME`, `PI_CODING_AGENT`,
  `PI_MODEL`, `PI_PROVIDER`, `PI_REASONING_LEVEL` and five `PI_OTEL_*`.
- S2 The extension loaded with no change to `~/.pi/agent/` (both sha256
  as in 1.1); the re-exporting `.js` file loaded.
- S3 The extension saw `PASEO_AGENT_ID` in its own process. Paseo also
  started one Pi process without it first (a `session_start` with
  `PASEO_AGENT_ID` unset and a different Pi session id, which left no
  session file). The extension must therefore treat a missing
  `PASEO_AGENT_ID` as "not under Paseo" only for that process, and must
  not write a `ready` file for a session that never takes a turn: no
  harm, since that process left nothing.
- S4 On the `tool_result` of the request-writing command, the session
  file gained, in order, `custom osgk.probe`, `session_info` with the
  requested name, then the `toolResult` message. At the next command
  `grep -c` found the entry (count 1). *Corrected:* the entry is not the
  file's **last** line at the next command; the next assistant message
  follows it. What D5 relies on, that the entry is on disk before the
  agent sees the command's output and before the next command runs,
  holds.
- S5 The extension's added line `probe: request applied` was in the tool
  result the session saw (the agent quoted it).
- S6 `paseo agent update "$PASEO_AGENT_ID" --name …` worked from the
  agent's own shell; from outside, `--name` and `--label` worked, and
  `paseo ls --all --json --label osgk-target=spike` found the agent.
  `ls --json` rows carry no labels; `inspect --json` carries
  `ParentAgentId` and no labels or workspace.
- S7 Paseo printed `Using workspace wks_b29404aafc155363`; the agent's
  `Cwd` was the folder. Paseo added the label
  `paseo.parent-agent-id=<the executor's agent>` by itself.
- Cleanup: agent and workspace archived; folder and request folder
  deleted. **Left:** `paseo workspace create` without `--project` made a
  Paseo project `prj_4b1b0215eb3db172` (`c3a-spike`) by itself. Deleting
  it needs `paseo project delete`, which the envelope does not list, so
  it is left and reported.
