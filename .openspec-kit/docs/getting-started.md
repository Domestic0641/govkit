# Install or upgrade the Governance Kit

This installed copy governs the current project; it is not a source for
installation or mutation decisions. To upgrade or confirm this exact
repository, run its target-bound launcher from the repository root:

```sh
node .openspec-kit/bin/osgk-upgrade.mjs
```

The launcher only binds the containing Git root and obtains a verified incoming
stable release. The incoming installer retains target classification,
disclosure, approval, mutation, validation, checkpoint, and failure ownership.
The latest clean commit remains upgradeable after an ordinary linear rebase of
the Kit checkpoint when all recorded managed content is unchanged. Ambiguous,
merge-based, or managed-content rewrites still stop unsupported.
If structural root binding fails, start from the [canonical Governance Kit
setup instructions on GitHub](https://github.com/Domestic0641/openspec-governance-kit/blob/main/docs/getting-started.md).

Use that canonical guide to install elsewhere or troubleshoot authentication,
immutable release selection, bounded acquisition, refusal, recovery, and
temporary cleanup. Its platform-specific download steps preserve response bytes
and verify each downloaded Git blob before execution. Do not edit installed kit
files to perform setup or repair.

For qualified Pi support, install the required Pi runtime separately and
authenticate the `openai-codex` provider. Run
`node .openspec-kit/bin/pi-compatibility-preflight.mjs` in the project. Its
normal output says whether to install, upgrade, or take no action and prints an
exact command when needed. Use `--json` for structured output. The repository
upgrade launcher runs this same read-only check after `upgrade` and
`already-current`; it does not install Pi packages, authenticate providers,
grant trust, or change global Pi settings.
