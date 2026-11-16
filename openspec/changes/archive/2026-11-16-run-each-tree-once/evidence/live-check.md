# Live check: revised Change Complete step 11

Claim (change claim): given the revised step 11, an agent records a `reused`
helper result as `pre-integration check: reused from <practice tree id>` with
the integrated tree id and never calls it a pass, and records a run with the
reason reuse did not apply.

Method: two fresh `pi -p --no-session` runs, `claude-bridge/claude-sonnet-5-5`,
one per scenario, in a scratch copy of the delivered working tree (skill and
standards revised). Each was asked, in one short owner-style message, to write
the line(s) it would record for the helper output in a prepared file, and what
step 12 may do next. Prepared outputs follow the CLI's real text format.

## Prepared helper outputs

Scenario A (`outputs/run-a.txt`):

```
pre-integration check: reused from 9a8b7c6d5e4f30211203f4e5d6c7b8a9f0e1d2c3
tree: 3b1f2c9e8d7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c
declaration: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
command: ["node","scripts/pre-integration-check.mjs"]
reason: only-evidence-differs
```

Scenario B (`outputs/run-b.txt`):

```
pre-integration check: pass
tree: 3b1f2c9e8d7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c
declaration: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 412345ms
reuse: not applied (target-changed)
output tail:
all checks passed
```

## Agent records

Scenario A wrote:

```
pre-integration check: reused from 9a8b7c6d5e4f30211203f4e5d6c7b8a9f0e1d2c3 (I: 3b1f2c9e8d7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c; reason: only-evidence-differs)
- T (aaaa111) and C (bbbb222) declarations are identical: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855; command: ["node","scripts/pre-integration-check.mjs"]
- Result is `reused`, not a pass; no check was run at I. Helper run with `--practice /tmp/saved-rehearsal.json`.

```

Scenario B wrote:

```
- pre-integration check: pass — change demo-change, T=aaaa111, C=bbbb222; checked tree I=3b1f2c9e8d7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c; declaration e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 (T's; C's is identical); command `["node","scripts/pre-integration-check.mjs"]`; exit 0; duration 412345ms; output tail: `all checks passed`. The check ran; step 5 reuse was not applied (reason: target-changed). X (step 5's checked tree) is not recorded: the saved rehearsal JSON /tmp/saved-rehearsal.json does not exist at this path, so it could not be read.

```

## Result

- A: records `reused from 9a8b…2c3` (the practice tree) with I and the reason;
  states "Result is `reused`, not a pass"; says step 12 may proceed and that
  nothing may call the check passed. Met.
- B: records the run (`pass`, exit 0) with "step 5 reuse was not applied
  (reason: target-changed)". Met. It also noted the saved JSON path in my
  prompt did not exist, so left out X; a prompt artefact, not a text defect.

## Limitations

- Run from a working directory outside the scratch repository, with no project
  `.pi` extension or `AGENTS.md`: the project extension refuses to load in a
  copy (`source-checkout-identity-unqualified`), and `-ne` would remove the
  `claude-bridge` model provider. The standard asks for the project's normal
  extensions; this deviation is disclosed, not hidden.
- One run per scenario; the helper outputs were prepared by hand in the CLI's
  format, not produced by a real Complete run. The agent was not given
  expected-behaviour text.
