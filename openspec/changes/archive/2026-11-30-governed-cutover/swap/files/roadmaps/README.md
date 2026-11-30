# Roadmaps (archive)

This folder is an archive. It holds the strategic roadmaps written under the
earlier kit (v1). Do not add roadmaps here.

Strategy now lives on the `ideas` branch. A roadmap is an idea with a
sequence: its objective in the idea's intent entry, and its ordered items in
the sequence entry (`ideas/<slug>/idea.md`). The kit's commands write and read
these; the kit's `framework.md` defines them. See the
[kit overview](../.openspec-kit/README.md).

## What the archive holds

Each roadmap is a folder `archive/YYYY-MM-DD-<name>/`, dated on the day it was
archived. It holds the roadmap itself and the review and reference history
that belongs to it. A roadmap archived by change `governed-cutover` also holds
its closing note, which says how it ended: delivered, done or cut.

Archived roadmaps are not rewritten. Their links to the v1 kit's files resolve
at the tag `v1-final`.

`tests/roadmap-organization.test.mjs` checks this folder's layout and that its
links resolve. Links to the paths the cutover retired are accepted as
history.
