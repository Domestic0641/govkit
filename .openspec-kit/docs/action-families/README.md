<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action-family review documentation

Review the framework and each supported family here; runtime configuration and procedures remain in their source folders.

- [governance.confirm-frame](governance.confirm-frame/README.md): command, routing, actions, instruction journey and schema relationships.
- [Available facts](facts.review.md) and [write effects](effects.review.md): shared catalogs.

## Keeping the pages current

The agent regenerates these pages after source edits with `node .openspec-kit/bin/generate-agent-action-catalog.mjs`. Run the same command with `--check` to report missing/stale outputs without writing. The existing fact-catalog tests exercise this check. No background watcher updates files. Generated pages are not edited manually; they are derived from command/action/procedure/rule/catalog sources.

The machine catalog reads sources on demand with `./osgk actions catalog --json`. Candidate-specific captured output remains in its change evidence folder and retains its source checkpoint; it is not automatically updated into new live proof.
