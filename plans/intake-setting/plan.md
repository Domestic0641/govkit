# Plan: intake-setting

Items: this-repository-takes-requests-in-on-the-normal-architect
Risk: low: one settings line and half a sentence; a wrong value is refused by the settings reader and the project's check, and a revert undoes it
Openness: low: the owner named the line and its value; one obvious answer
Reach: low: one part, this repository's own settings; the kit's code is not touched

## Parts affected
- `govkit.yaml`: one new line, `intake: normal-architect` · used by: the kit's settings reader, at the start of planning and in the comparison of a session with the intake profile
- `AGENTS.md`: under "Project settings", the sentence names the intake profile among what the settings hold · used by: every session in this repository
- Evidence read: the finished plan `profiles` and its ledger (the finding on step 8.7 and the owner's choice to set the intake after the merge); the settings reader on main, which accepts the line (run on this repository's settings with the line added: it gives normal-architect).

## Actions that need a yes
- none: the work changes two files on the change's own branch; the merge and push go by the project's publishing setting.

## Tasks

### 1. The settings name the intake profile
Realizes: this-repository-takes-requests-in-on-the-normal-architect
Read: `govkit.yaml`, `AGENTS.md`, `govkit/bin/lib/config.mjs`, `govkit/docs/hand-over.md`
Actions: none
- 1.1 `govkit.yaml`: a top-level line `intake: normal-architect`, with one comment line saying it is the profile that takes in new requests
- 1.2 `AGENTS.md`: under "Project settings", the sentence on what `govkit.yaml` holds also names the profile that takes in new requests (`intake`: the normal architect); nothing inside the block of the kit's rules changes
Proof: `node -e "import('./govkit/bin/lib/config.mjs').then(m=>console.log(m.parseConfig(require('fs').readFileSync('govkit.yaml','utf8')).intake))"` prints `normal-architect`
Where: a worker
Profile: cheap-executor: two small mechanical edits whose proof a command runs
