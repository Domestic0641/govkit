# Execution evidence

## Admission stop — conflicting resumption-marker contract

Execution admission at reviewed checkpoint `e7083e17d50efc9fba6124ee07872613b8240a03` found a plan contradiction before implementation:

- Design D3 says qualification carries no marker to Change Complete and leaves the result schema unchanged. Task 1.1 requires only `{existing: true, requiredBranch: 'change/<identity>'}`.
- The delta scenario **Archived change on its own branch resumes completion** in `specs/agent-action-runtime/spec.md` still requires qualification to return an “archived-unintegrated resumption marker”.
- Plan Review round 2 accepted F1 by removing the cross-workflow marker. Round 3 declared the plan stable, but that scenario retains the earlier contract.

Execute cannot silently remove a specified behavior or add the marker contrary to the reviewed design. Route this exact conflict to Plan Review Stage 2, then any authorized Change Update and follow-up Plan Review. Suggested assessment: determine whether the scenario should be restored to the already-reviewed D3/F1 meaning by removing the marker phrase. No planning or implementation file has been changed.

### Admission observations

- Actual-session and generic Git placement: passed on the canonical change branch and worktree at the reviewed checkpoint, initially clean.
- Exact-version preflight: passed, project-selected OpenSpec 1.14.1; Doctor healthy.
- Status: planning complete. Apply: ready, 0/16 complete, 16 remaining.
- `openspec validate resume-completion-after-unrehearsed-archive --strict`: passed. This establishes structural validity, not resolution of the contract conflict.
- No implementation, archive, acceptance, publication, or remote-host effects performed. All 16 tasks remain unchecked; stable-plan admission blocks delivery until the conflict is resolved.

### Checkpoint and handoff

Entry route: owner-approved Change Execute after stable Plan Review. Source mutation owner and resulting owner: Change Execute; prefix `execute:`; message `execute: record plan admission conflict for resume-completion-after-unrehearsed-archive`. The reviewed predecessor remains intact. No working commit exists for this run; create the first mutation-owned checkpoint containing only this record so a fresh planner can recover the exact input. Balanced publication policy: keep this local; no remote reliance requested.

### Writing reconciliation

The admission-stop explanation and handoff were rewritten in the producing conversation for the owner and receiving planner. The final wording leads with the conflicting contracts and required route; exact identifiers, quoted marker wording, authority limits, and observations are retained. No protected plan meaning was changed.
