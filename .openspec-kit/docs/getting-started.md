# Upgrade this installed Governance Kit

From the repository root, run the platform-native launcher:

```sh
./osgk upgrade
```

```powershell
.\osgk.cmd upgrade
```

Add `--prepare` to guarantee no remote effect. The updater verifies current
OSGK-managed bytes, creates an isolated branch and worktree, validates and
commits the deterministic upgrade, then asks once before pushing and opening a
pull request. It does not require a clean active checkout unless uncommitted
work changes an OSGK-managed path or the managed `AGENTS.md` block.

Managed drift is reported by exact path and is never silently repaired.
Project-owned files and the content around the marked `AGENTS.md` block remain
owned by the project. Rewritten Git history does not invalidate matching
current state.

If this launcher is missing or unusable, follow the canonical
[install/recovery route](https://github.com/Domestic0641/openspec-governance-kit/blob/main/docs/getting-started.md).

## Use the installed project with Pi

Codex uses the repository-local workflows installed under `.agents/skills/`.
Pi additionally requires the user-level OSGK Pi extension; project install and
upgrade never change that package automatically. From the repository root,
check the exact compatible version and follow the command printed when action
is required:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

Before review, trust the project in Pi and authenticate the `openai-codex`
provider. The [Pi package guide](../pi/package/README.md) explains the
extension's tools, installation boundary, and removal command.
