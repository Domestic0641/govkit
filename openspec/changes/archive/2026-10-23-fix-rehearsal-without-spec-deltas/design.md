# Design

## Context

`openspec-archive-rehearsal.mjs` runs a comparison archive in a combined
temporary tree, then lists the change's spec delta files to compare each
touched accepted spec with the merged result:

```js
const touched = (await files(join(repo, 'openspec/changes', change, 'specs')))
  .map(path => `openspec/specs/${path}`);
```

`files()` calls `readdir`, which throws `ENOENT` when the folder is absent.

## Goals / Non-Goals

Goal: a valid no-spec change rehearses to `passed`. Non-goals are in the
proposal.

## Decisions

### D1: Guard only the `touched` call site

Replace the assignment with:

```js
const changeSpecs = join(repo, 'openspec/changes', change, 'specs');
const touched = existsSync(changeSpecs)
  ? (await files(changeSpecs)).map(path => `openspec/specs/${path}`)
  : [];
```

Add `existsSync` to the existing `node:fs` import. With an empty `touched`,
the comparison loop does nothing and the result is unchanged from a change
whose deltas match. The guard does not check `skip_specs`: the comparison
archive has already succeeded, and OpenSpec itself rejects an invalid
no-delta change before this point.

Alternative rejected: making `files()` return `[]` on `ENOENT`. `compareSynced`
uses it, and there a missing `openspec/specs` must remain an error.

## Evidence design

Reuse the file's `fixture` and `rehearse` helpers. After building the
fixture, remove the change's `specs/` folder, write `skip_specs: true` to its
`.openspec.yaml`, and commit, so the rehearsal reads committed state. If the
fixture's change has no other artifact that validates without deltas, add
the minimum the existing no-spec archive path needs; record any such addition
in `evidence.md`.

## Risks / Trade-offs

- A change whose `specs/` folder was deleted by mistake, without
  `skip_specs`, would also skip comparison. OpenSpec validation and the
  comparison archive reject that change earlier, so this path is not reached.

## Migration Plan

None. The tool ships in the kit payload; installs pick it up on upgrade.
