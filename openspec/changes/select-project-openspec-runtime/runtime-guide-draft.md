# Runtime operator sections — supporting draft

These sections are prospective, not instructions to activate this unfinished capability. Deliver them to the canonical targets identified in design.md's Documentation Plan; do not publish this file as another permanent operator guide.

## Canonical runtime journey

The project selects its exact OpenSpec version in .openspec-kit/config/openspec-compatibility.json. Its qualified descriptor also identifies the frozen dependency generation. Packages are stored once in your private user store and reused across checkouts and worktrees; they are not application dependencies.

1. Inspect the project's required version and preparation guidance. Do not substitute a globally available version or change the pin to silence an error.
2. For an installed new-kit project, separately authorize the disclosed runtime preparation, including package downloads/cache writes. Run ./osgk runtime prepare (osgk.cmd runtime prepare on Windows). It stages and qualifies the pinned generation before making it usable. Package-manager success alone is not admission.
3. Run the applicable OSGK preflight and require its complete successful report with actual package and generation identity. A blank report or version string alone is insufficient.
4. Use unchanged generated commands in the qualified native Pi Bash boundary. The installed extension arranges selection automatically; no manual per-task prelude is needed. Changing into another qualified project changes selection. Other maintenance callers use ./osgk runtime exec -- <OpenSpec argv>; do not assume custom tools or PowerShell/CMD functions are intercepted.
5. If state is unavailable or inconsistent, stop. Follow the exact preparation/recovery guidance; ordinary status/preflight never downloads or repairs. Retain working generations and the global 1.8.0 installation. On interruption, verify the writer is gone before separately approved recovery touches its exact incomplete staging. Do not delete another project's complete generation.

Linux storage is XDG_DATA_HOME/osgk/rt, default ~/.local/share/osgk/rt; Windows storage is LOCALAPPDATA/osgk/rt. These locations must be user-private. Windows requires usable Windows PowerShell for fixed ACL inspection and, during separately approved preparation only, initialization of a newly created owned store. No profiles or policy bypass are used. Missing/unusable PowerShell or unsafe existing permissions stop; ordinary invocation never repairs permissions. OpenSpec itself is never launched through PowerShell. Version plus qualified manifest/lock identity distinguishes generations; Windows LF treatment is declared, and different qualified host locks need not share a hash. This is not protection from a malicious process running as the same user.

Automatic selection covers the documented native Bash route, not every shell tool. Guard absence and inherited shadowing refuse or are neutralized before running; arbitrary shell rewrites/environment resets are outside this promise. Keep existing trust, Governance and cancellation semantics. Retained Codex generated bare commands retain legacy/global 1.8.0 admission, not shared-generation binding or automatic cross-version safety. Use runtime exec for explicit package-bound maintenance outside Pi Bash. Older kits retain their accepted global 1.8.0 route; a malformed new contract never falls back to legacy mode.

## Installer entry

For a blank target or older installed kit, use the executable preparation entry supplied by the verified incoming bundle, not a nonexistent or old target runtime command. Separately approve its disclosed store/cache/download effects. It reads verified incoming metadata and never changes target/global state. Missing generation stops; after approved preparation, retry updater qualification and the admission sequence below. Installed new-kit projects may use their project runtime prepare entry.

Before target preparation, the updater selects OpenSpec from the verified incoming bundle's contract and generation, while installed managed state is recognized separately. Missing runtime state reports a separate approved preparation action and stops; the installer does not run npm automatically. For a genuinely blank OpenSpec target only, separately authorized public init --tools none may establish root structure/configuration in the owned inactive installer worktree after incoming source/package qualification. It must create no tool workflows or change. Ambiguous, partial, pointer-backed or existing unhealthy roots stop rather than use this exception. Complete package-aware bootstrap preflight against that actual root must pass before selected-tool generation; final successful admission is required before installed-state success or a preparation commit. Existing roots require complete incoming-package admission before public update/generation. Failures retain the exact isolated residue; Doctor failures are never relabeled healthy. Ordinary change bootstrap/existing-change modes are unchanged.

Generation uses the actual tracked custom skills-only workflow profile and isolated configuration. The global installation, active checkout, project-owned instructions and unrelated work remain protected by the ordinary install/upgrade safeguards.

## Orientation

Start with the canonical OpenSpec integration guide for shared runtime preparation, automatic Pi Bash use, explicit maintenance invocation and recovery. Runtime package trees live outside the payload; only managed source and qualified metadata ship with the kit. Real projects retain their accepted 1.8.0 pin in this change. Installing a newer runtime in a disposable fixture does not accept it for your project or authorize a host extension change.
