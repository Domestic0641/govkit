# Design: bootstrap `openspec-kit2/`

## Context

- **Source:** `~/Dev/osgk-design`, branch `master`, local only (no remote).
  `HEAD` equals the tag `osgk-design-final` (`88b464a0520b16901f52efa2255f4e7efd29e1e9`).
  It holds 259 commits and 220 tracked files (6.4 MB), all LF. It was frozen
  on 2026-10-27, and its README already announces the move.
- **Running service:** the systemd user unit `osgk-framework.service` has
  `WorkingDirectory=/home/ubuntu/Dev/osgk-design` and runs
  `node bin/framework-server.mjs --host 100.81.11.57 --port 8765`. The script
  paths are relative, so changing only `WorkingDirectory` is enough.
- **Gateway:** `~/Dev/vps-infra/services.json` lists it as
  `osgk-design/framework` (address `framework`, port 8765, not sensitive).
- **Self-location:** the workspace scripts in `bin/` contain no
  `osgk-design` or `~/Dev` paths. They resolve files relative to their own
  folder, so they work unchanged under `openspec-kit2/`.
- **Main checkout:** `~/Dev/openspec-governance-kit`, on `main`.

## Decisions

### D1. Squashed import of the tagged tree

Execute writes the tree at `osgk-design-final` into `openspec-kit2/`, using
`git archive osgk-design-final` from the source and extracting into
`openspec-kit2/`. That gives exactly the tracked files, with no `.git` and no
untracked files. It lands as one commit on the change branch.

**Check:** apart from `README.md`, every file in `openspec-kit2/` is
byte-identical to the tag. Compare `git ls-tree -r` blob IDs of the tag with
`git ls-tree -r HEAD:openspec-kit2`. The only permitted difference is
`README.md`.

### D2. README opening and pointers

Replace the README section "Becoming `openspec-kit2/`" with a section
"About `openspec-kit2/`". Keep the rest of the README byte-identical. The new
section states:

- it was imported from `osgk-design-final` / `88b464a`, and the full history
  is on the branch `archive/osgk-design` (`git show osgk-design-final:<path>`
  still works);
- it is non-normative: nothing in it governs the kit (HANDOFF item 37);
- it is outside the release payload (`.openspec-kit/distribution.txt`);
- the front end runs from `openspec-kit2/` as `osgk-framework.service`, and is
  exposed through vps-infra as `openspec-governance-kit/framework`;
- where to start: `HANDOFF.md`, and the conversion roadmap at
  `roadmaps/action-framework-conversion/`.

Pointers, one short entry each:

- the root `AGENTS.md` project-owned "Orient before acting" list (above the
  managed block): `openspec-kit2/` holds the frozen, non-normative
  action-framework design workspace; read its README first; it governs nothing;
- `docs/README.md`, the documentation index: the same pointer.

The managed block and `.openspec-kit/` are not touched.

### D3. History as an archive branch, not on `main`

Execute fetches the source into the kit repository:

`git fetch ~/Dev/osgk-design master:archive/osgk-design 'refs/tags/osgk-design-final:refs/tags/osgk-design-final'`

and then pushes both to `origin`. Fetching first is safe: the objects are new
and unrelated to `main`. Pushing a new non-default branch and a tag follows
the `balanced` publication policy, because this is a required remote
checkpoint: it is the only off-machine copy of the history before deletion.
The branch is never merged by this change.

**Check:** `git ls-remote origin archive/osgk-design osgk-design-final` shows
the expected IDs. `git rev-list --count archive/osgk-design` returns 259.

### D4. Sequencing: host actions follow integration

The service must run from `main`'s checkout, so the repoint can only happen
after Change Complete integrates the import. The ledger therefore splits:

- **Groups 1–3 (Change Execute):** import, README, pointers, archive branch,
  checks.
- **Group 4 (Change Complete, after `main` contains the import and the main
  checkout is fast-forwarded):** host actions, owner check, deletion.

Change Review accepts groups 1–3 with group 4 still pending and named. Change
Complete runs group 4 under this plan's approval before it reports Complete.
If any group 4 step fails, the old service location still exists, because
deletion is last. Rollback means reverting `WorkingDirectory` and
re-registering `osgk-design/framework`.

### D5. Service repoint and re-registration

1. Edit the unit so that
   `WorkingDirectory=/home/ubuntu/Dev/openspec-governance-kit/openspec-kit2`.
   Nothing else in the unit changes. Run `systemctl --user daemon-reload` and
   `systemctl --user restart osgk-framework`, then confirm it is active and
   listening on `100.81.11.57:8765`.
2. In `~/Dev/vps-infra`, run:
   - `VPS_BY="openspec-governance-kit agent, A5 moves framework into the kit" ./vps unexpose osgk-design/framework`
   - `VPS_BY="…" ./vps expose --id openspec-governance-kit/framework --name "Action framework" --address framework --port 8765`

   Both commands commit. Then run `./vps check` (read-only).
3. The owner opens `https://framework.donorinsight.org/` and confirms they see
   the same views as before.

The owner pre-authorized these host actions on 2026-10-28. The service stays
non-sensitive, as before. No Cloudflare or gateway-login change is needed.

### D6. Deleting `osgk-design`

Only after D3's checks, the owner check in D5 step 3, and integration:

- confirm that `~/Dev/osgk-design` is clean;
- confirm that its `master` tip equals `archive/osgk-design` on `origin`;
- then `rm -rf ~/Dev/osgk-design`.

If the workspace is dirty or has moved since `88b464a`, stop and ask the
owner. A dirty workspace or a moved tip means new content that this plan has
not imported.

### D7. Saving from the front end

The service runs from the main checkout, so the front end's saves modify
`openspec-kit2/framework.md` on `main` as uncommitted changes. The owner
accepted this. The README section in D2 says so.

## Effect envelope

- **Change branch:** `openspec-kit2/**`, `AGENTS.md` (project-owned section
  only), `docs/README.md`, and this change's folder.
- **Remote:** push the change branch under policy; push the new branch
  `archive/osgk-design` and the tag `osgk-design-final`.
- **Host (group 4 only):** `~/.config/systemd/user/osgk-framework.service`, a
  `systemctl --user` reload and restart, `~/Dev/vps-infra` through `./vps`
  (its commits), and deletion of `~/Dev/osgk-design`.
- **Not touched:**
  - `.openspec-kit/`, `.agents/`, `roadmaps/`, `improvements/` and
    `openspec/specs/`;
  - Cloudflare and the gateway login;
  - the Windows hosts.

## Risks

- **History loss:** prevented by D3 before D6, and D6 re-checks it.
- **Service down:** the rollback in D4 applies, and the source is still
  present until the end.
- **Agents treating `openspec-kit2/` as normative:** the README and the
  `AGENTS.md` pointer both say that it is not.
- **Payload leak:** `distribution.txt` is unchanged, and the
  distribution-boundary tests run.

## Evidence and Acceptance Plan

- **Automated Evidence 1: byte identity.** D1's blob comparison. The only
  difference is `README.md`.
- **Automated Evidence 2: server check.** `node openspec-kit2/bin/check-server.mjs`
  reports 0 problems, run in the change worktree.
- **Automated Evidence 3: payload unchanged.**
  - `git diff e6a6fea9 -- .openspec-kit/distribution.txt` is empty.
  - `./osgk-test` passes, including `tests/distribution-boundary.test.mjs`.
- **Automated Evidence 4: plan and diff hygiene.**
  - `openspec validate bootstrap-openspec-kit2 --strict` passes.
  - `git diff --check` is clean, ignoring imported files.
- **Automated Evidence 5: history preserved.** D3's checks.
- **Operational Evidence 6: service.** After group 4, `systemctl --user
  status osgk-framework` is active from the new directory, and `./vps check`
  is clean.
- **Human Acceptance 1:** the owner opens the front end and sees the same
  views (the roadmap's primary real-use proof).
- **Agent-behaviour surfaces:** the `AGENTS.md` and `docs/README.md` pointers
  are orientation only. No behaviour change is expected, apart from where
  agents look for design material. Proof: review the diff to confirm that the
  managed block is unchanged and the pointer states that the folder is
  non-normative. No live check is needed.
- **Tests:** no new tests. The existing checks cover the risk.

Evidence is recorded in `evidence.md` in this change folder.

## Documentation Plan

| Target | Change | Task |
|---|---|---|
| `openspec-kit2/README.md` | Replace the opening section per D2. The rest of the README stays byte-identical. | 2.1 |
| `AGENTS.md` (project-owned section) | One orientation bullet per D2 | 2.2 |
| `docs/README.md` | One index entry per D2 | 2.3 |

No other documentation changes. Roadmap citations of `osgk-design-final`
remain accurate as history.
