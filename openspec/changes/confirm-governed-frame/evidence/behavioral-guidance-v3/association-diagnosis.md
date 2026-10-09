# Read-only association diagnosis after terminal capture

Installed Paseo 0.8.0 client `CreateAgentRequestOptions` explicitly supports
`workspaceId`. Its CLI `resolveRunWorkspace` documents bare creation as minting a
new local workspace, while `--workspace <id>` selects an existing one. The runner
omitted `workspaceId` on subsequent `createAgent` requests and wrongly assumed cwd
alone reused the first venue. This is a runner error, not a demonstrated Paseo bug.
No further service-internal theory is needed for the observed assignment failure.

Exact proposed repair: select one owned workspace, pass its verified ID explicitly
on every agent-creation request, retain cwd/ID/freshness checks, and qualify two
sequential idle sessions in that venue without model calls before live scheduling.
Do not expand apparatus or change cases/limits. Two G1 observations can be retained;
remaining 41 cases need another separately approved run. No repair or new session
was performed during this read-only diagnosis.

Sources: installed CLI client `dist/daemon-client.d.ts` CreateAgentRequestOptions;
installed CLI `dist/commands/agent/run.js` resolveExistingRunWorkspace and
resolveRunWorkspace. Paths are local installed-package evidence, not public web proof.
