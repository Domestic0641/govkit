# Design: the ledger layer (item C2)

Short names as in the proposal: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, and "the base" is
`main@001383614`. "The catalogue" is F's Information catalogue as
`K/bin/lib/framework.mjs` `load()` parses it. See `proposal.md` for why.

## Context

- The record formats are adopted: F's preamble topic `record-header`
  (~line 59), the Information items `idea`, `research`, `idea-ledger`,
  `change-ledger` and `follow-ups`, their templates under `K/templates/`
  and the worked examples under `K/templates/examples/`. Helpers
  `record-header`, `sequence-status` and `follow-up` and the facts
  `sequence.item-status` and `follow-ups.open` are in F's catalogues.
- `load()` already gives every catalogue entry its write mode, template
  path and declared properties, with declared values where F states them.
  The 17 entries with a kit template are listed in D2.
- B3 proved the checkout-less commit to `ideas`
  (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/spike/commit-entry.mjs`).
- P (`adopt-placement-decision`, not adopted) plans the placement this
  change builds to: drafts of ideas and follow-ups in ignored working-tree
  folders, commits to `ideas` by B3's method with the old-tip guard, retry
  on a moved tip and on a rejected push, and active changes read from
  their `change/*` branches (P's design D2 to D4).
- A scan at planning found that every header in the examples uses only
  fixed and declared keys, in the writer's order, except the three research
  reports, which carry `kind` twice. D4 removes that.
- Today's checks at the base: `node bin/check-framework.mjs` gives 41 `ok`
  lines and no failure; `node bin/check-server.mjs` prints `0 problems`.
- Node 22 and Git 2.43 on this host. K's scripts use Node built-ins only.

## Goals / Non-Goals

**Goals:** library modules that C3's commands can call, thin command-line
wrappers for the three named helpers, and one check script that proves the
roadmap's real-use proofs in temporary repositories.

**Non-Goals:** command wiring (`osgk <name>`), route commands and trailers,
the publication policy decision (callers decide when to publish), the
`active-changes` command, `.gitignore` writes, any edit to adopted text other
than the `basis` rename, and anything W1 defines (D10).

## Decisions

### D1. Modules and command-line wrappers

| File | What it holds |
|---|---|
| `K/bin/lib/records.mjs` | The record grammar: parse a record file into entries and write it back; the header key rules; validation against the catalogue; the writer (numbering, versions, pre-filled headings, new-file titles); sequence items; the `of:` reference parser. |
| `K/bin/lib/git-store.mjs` | Every Git call: read a file or list a folder at a ref, resolve the default branch, find `change/*` branches, the guarded commit, the publish with retry. |
| `K/bin/lib/state.mjs` | Derived idea state, change state and sequence item status (D6). |
| `K/bin/lib/view.mjs` | The grouped view (D8). |
| `K/bin/lib/follow-ups.mjs` | The five verbs of the follow-up helper (D9). |
| `K/bin/record.mjs` | CLI: `write`, `read`, `view`, `commit`, `publish`, `drafts` (round 3). |
| `K/bin/sequence-status.mjs` | CLI for helper `sequence-status`. |
| `K/bin/follow-up.mjs` | CLI for helper `follow-up`. |
| `K/bin/check-records.mjs` | The check (D12). |

Rules for all of them:

- ES modules, Node built-ins only, like the existing `K/bin` scripts. The
  catalogue is read with `load()` from `lib/framework.mjs`; the kit root is
  found with `lib/kit.mjs`, as `render.mjs` does.
- Git runs through `execFileSync('git', ['-C', repo, ...args])` with an
  argument array, never a shell string, and `GIT_TERMINAL_PROMPT=0`.
- Every CLI prints readable text by default and JSON with `--json`. Exit
  codes: 0 on success; 1 when a record or Git step is refused or fails,
  including a missing header field, with one line on stderr naming the
  cause; 2 for an unknown command or option.
- No value is guessed. A header field the caller did not give is refused,
  except the entry number or version (computed) and `date` (today, UTC,
  `yyyy-mm-dd`, unless given).

**Alternatives considered.** (i) One module for everything: harder for C3
to reuse one part. (ii) A wrapper per verb: more files for the same calls.
(iii) A third-party YAML or front-matter parser: the header is not YAML
(`kind: sequencing decision`, values with colons), and K uses Node
built-ins only.

### D2. The record grammar the reader accepts

A record file is one of two shapes:

- **A record with several entries** (ledgers, `idea.md`, `research.md`, the
  run examples): a title line, optional preamble lines (HTML comments,
  blank lines), then entries separated by a line that is exactly `---`
  with a blank line on each side.
- **A single entry** (a follow-up file, a template, a single example): the
  entry alone.

An entry is, in order:

1. A heading line, except in a kit template or a follow-up file, which have
   none:
   `# <n> · <kind> · <action> / <route>` for entries numbered by `entry`,
   or `# version <n> · <kind> · <action> / <route>` for artifact entries
   numbered by `version`.
2. Optional HTML comment lines and blank lines.
3. The header block: consecutive `key: value` lines (key `[a-z][a-z-]*`,
   then `: `), ended by a blank line or the end of the entry.
4. The body: every line after that, kept verbatim.

The parse is lossless: writing the parsed file again gives the same bytes.

**Which header keys are allowed.** The fixed keys, in this order:
`entry` or `version`, `kind`, `record`, `idea` or `change`, `action`,
`route`, `date`, `session`, `source`, `purpose`, `authority`, `base`,
`summary` (preamble `record-header`). Then the declared properties of the
entry that `record` and `kind` name in the catalogue (for example `record:
change-ledger`, `kind: review disposition`), in catalogue order. A declared
property that has the name of a fixed key (`change` and `summary` on the
origin entry, `summary` on the intent, `route` on a review disposition) is
that fixed line and is not written twice. Whether a record uses `entry` or
`version`, and `idea` or `change`, is read from its kit template.

**What the reader refuses**, each with an error that names the entry and
the key:

- a key that appears twice in one header;
- a key that is neither fixed nor declared for that entry;
- an unknown `record`, or a `kind` that record does not have;
- a missing fixed key (only `idea`/`change` may be absent, and only in a
  follow-up, "neither, outside GOVERNED");
- a value outside the declared values, where F declares them (today the
  report's `basis` and `outcome`), except when reading a template;
- a duplicate field name in one sequence item.

Declared properties may be absent: F says some are absent until set
(`execution-approved`) or apply to some entries only (`outcome`).

**Sequence items.** Under `## Items`, each `### <n>. <name>` heading opens
an item. Its `key: value` lines are its fields, with the keys the sequence
template names (`result`, `scope`, `real-use-scenario`, `depends-on`,
`key-research-findings`, `decisions`, `open-questions`, `dropped`). A
non-blank line that does not start with one of those keys continues the
previous field's value.

**Review lines.** Under `## Lines`, each `### <label> · <what>` heading opens
a line, and its first line is `of: <references>`. The reader returns the
lines with their `of:` values for the grouped view.

**The 17 entries with a kit template.** `idea`: intent, sequence.
`research`: plan, report. `idea-ledger`: review, review disposition,
blocker, sequencing decision, disposition. `change-ledger`: origin, review,
review disposition, evidence, blocker, acceptance, completion.
`follow-ups`: follow-up. The change artifacts (proposal, design, specs,
tasks, drafts) are OpenSpec's and carry no record header; they are out of
the round trip. `K/templates/change/tasks.md` is an overlay with no header
and is excluded for the same reason.

**Alternatives considered.** (i) Enforce the header order on read: the
check already proves the examples are in the writer's order (D12), and a
strict order on read would refuse hand-made files for no gain. (ii) Treat
the whole entry as front matter between `---` fences: the adopted examples
do not use fences, and `---` already separates entries.

### D3. The record writer

`writeEntry({root, path, record, kind, target, fields, props})` and the
`record.mjs write` command:

- **Number or version.** For a record numbered by `entry`, the next entry
  is one more than the highest `entry` in the file, or 1 in a new file. For
  a record numbered by `version` (`idea.md`), the next version is one more
  than the highest `version` in the file, whatever its kind; this matches
  `idea-run.md` (intent v1, sequence v2, intent v3). A follow-up is not
  numbered: its `entry` is its id (D9).
- **A new file** starts with the title the run examples use, then a blank
  line, `---` and a blank line:
  `# Idea ledger · idea <slug> · \`ideas/<slug>/ledger.md\``,
  `# Change ledger · change <name> · \`openspec/changes/<name>/ledger.md\``,
  `# Idea artifact · idea <slug> · \`ideas/<slug>/idea.md\`` and
  `# Research artifact · idea <slug> · \`ideas/<slug>/research.md\``.
  A follow-up file has no title.
- **Appending** to an existing file adds a blank line, `---`, a blank line
  and the entry.
- **The entry** is the heading line, a blank line, the header block in the
  order of D2, a blank line, then each `## ` heading of the entry's kit
  template followed by one blank line. The template's instruction lines,
  comments and `### ` placeholders are not copied: the agent writes the
  bodies, including sequence items and review lines.
- **Refusals:** a value with a line break, a missing fixed field, an
  undeclared property, or a declared value F does not allow.
- It writes the working-tree file only and commits nothing (helper
  `record-header`, Effects).

**Alternatives considered.** (i) Leave numbering to the agent: B1 named
duplicate numbers and keys as the hazard. (ii) Pre-fill the template's
instruction lines too: the agent would have to delete them, and C1's review
recommended headings only.

### D4. The research report's `kind` property becomes `basis`

The report's header has `kind: report`, and the report also declared a
property `kind (answered | supplied)`. The reader cannot accept both. The
owner chose the name `basis` (decision 3). The edits are exactly these:

| Place | Edit |
|---|---|
| F, research item, Entries, `report` › Properties | `kind (answered \| supplied)` becomes `basis (answered \| supplied)`. |
| F, research item, Kit source | Add one sentence: the property was renamed from `kind` to `basis` by change `build-ledger-layer` (owner, 2026-11-18, decision 3), because the header already has `kind`. |
| F, `idea.intent` › `record-evidence`, Mutates (line 288 at the base) | "a report entry of kind supplied" becomes "a report entry with basis supplied" (owner, Plan Review round 1, RF3). |
| F, `research.execute`, route `return`, Information (line 431 at the base) | "report entries of kind answered" becomes "report entries with basis answered" (owner, Plan Review round 1, RF3). |
| `K/templates/research/report.md` | Line 16 `kind: answered \| supplied` becomes `basis: answered \| supplied`; in the comment on line 1, "the `kind` and `outcome` properties" becomes "the `basis` and `outcome` properties" and "kind: answered (…) \| supplied (…)" becomes "basis: answered (…) \| supplied (…)", with "(renamed from `kind`, change build-ledger-layer, 2026-11-18)" added. |
| `K/templates/examples/research/report.md` | Line 18 `kind: supplied` becomes `basis: supplied`; in the comment on line 3, "`kind: answered`" becomes "`basis: answered`". |
| `K/templates/examples/research-run.md` | Lines 22 and 77: `kind: supplied` and `kind: answered` become `basis: …`; any comment naming the property is changed the same way. |
| `K/bin/check-framework.mjs`, "parser forms: property values" | Reads `basis` instead of `kind`; the expected property list is `["basis","outcome"]`. |
| `K/bin/lib/framework.mjs` line 43 | The comment's example `kind (answered \| supplied)` becomes `basis (answered \| supplied)`. |

The search `grep -rn "kind (answered\|kind: answered\|kind: supplied\|kind answered\|kind supplied"`
over K must then find nothing. The last two alternatives catch prose that
names the value as a `kind`, as the two phrases above did. The words "supplied report" and "answered
report" in prose stay: they name the report, not the property. Archived
changes are history and are not edited. If the search finds a property
reference anywhere else in K, the executor stops and returns it to the
planner, because it is outside the approved surfaces.

### D5. Git storage

**Reading without a checkout.** `readAt(repo, ref, path)` runs `git
cat-file -p <ref>:<path>` and returns `null` when the path does not exist.
`listAt(repo, ref, dir)` runs `git ls-tree -r --name-only <ref> -- <dir>`.
Nothing reads or changes the working tree, the index or `HEAD`.

**The default branch.** Taken from the caller (`--default <ref>`), else from
`refs/remotes/origin/HEAD`. If neither exists, the call fails with
"default branch unknown". No other guess is made.

**Change branches.** `changeBranches(repo, {remote = 'origin', defaultRef})`
lists `refs/heads/change/*` and `refs/remotes/<remote>/change/*` with
`git for-each-ref`, grouped by change name. For each name it returns the
local tip, the published tip, whether the two differ, and whether the
branch is merged (`git merge-base --is-ancestor <tip> <defaultRef>`).
`archive/` branches are not matched by these patterns (P's D5). Reading a
change's records uses `openspec/changes/<name>/` at the local tip, or at the
published tip when there is no local branch; when both exist and differ,
both are read and both are returned, each with its tip. Archived changes
are read from `openspec/changes/archive/<yyyy-mm-dd>-<name>/` at the
default ref. The function does not fetch: the caller decides when to fetch,
under the publication policy.

**Withdrawn changes** (owner, Plan Review round 3, A).
`archiveBranches(repo, {remote = 'origin'})` lists
`refs/heads/archive/change/*` and `refs/remotes/<remote>/archive/change/*`
by change name, each with its tip. D6 uses it only to derive `withdrawn`.
An archive branch is never read as an active change, and its records are
not read (D6).

**Drafts** (owner, Plan Review round 3, B; roadmap C2 at `42d0bb2cb`).
`listDrafts({repo, remote = 'origin'})` finds the drafts not yet committed:

1. It reads `git worktree list --porcelain`. That gives the primary
   checkout and every registered worktree, each with its branch or
   `detached`. A `bare` entry is skipped. An entry whose folder is missing
   or marked `prunable` is reported as not readable.
2. In each checkout's working tree it lists the files under `ideas/` (any
   depth) and the `*.md` files directly under `follow-ups/`. It reads them
   from disk, and runs no Git command that writes.
3. It compares each file with the same path at the `ideas` tip that
   "Which `ideas` tip is read" chooses. The result is `same`, `changed` or
   `new`. Only `changed` and `new` are uncommitted.
4. It returns `{kind: idea | follow-up, path, checkout, branch, committed}`
   for each draft, plus the checkouts it could not read. A file that
   disappears while it is read is reported as not readable, not as an
   error.

Only this host's registered worktrees are seen. A draft on another host,
or in a clone that is not a worktree of this repository, is not, and every
caller's output says so in one line. F's `follow-ups` rule says that the
next action reads the draft paths and reports what is uncommitted as a
finding. These callers do that: `record.mjs drafts`, `follow-up list` (D9)
and `sequence-status` (D7).

**Which `ideas` tip is read.** The local `ideas` branch, unless it does not
exist or is an ancestor of the published `<remote>/ideas`; then the
published one. When the two have diverged, both are read, the local file
wins, and each result read from a diverged pair is marked `diverged`. The
same rule applies to every reader of `ideas` (D7, D9).

**The guarded commit.** `commitFiles({repo, branch, paths, message, remote =
'origin', tries = 3, beforeUpdate})`, used for `ideas` and, in the check,
for scratch change branches. B3's method, as P's D4 states it:

0. Refuse a branch that is checked out in any worktree of the repository
   (`git worktree list --porcelain`, a `branch refs/heads/<branch>` line),
   with an error naming the worktree. Updating such a branch's ref would
   leave that worktree's index out of step. `ideas` is never checked out.
1. Choose `old` by the rule in "Which `ideas` tip is read":
   - the local tip, when the local branch exists and is not a strict
     ancestor of `<remote>/<branch>`;
   - the published tip `<remote>/<branch>`, when the local branch is
     missing or is a strict ancestor of it. Step 7 then creates the local
     branch (expected value all-zero) or moves it from the value read here;
   - no parent, only when neither the local nor the published branch
     exists.
   A commit therefore never starts a new root while a published history
   exists, as on a fresh clone or a second host.
2. Write each path's working-tree content with `git hash-object -w`.
3. Build a tree in a temporary index file under `os.tmpdir()`
   (`GIT_INDEX_FILE`), outside every working tree: `read-tree <old>` (or
   `read-tree --empty`), `update-index --add --cacheinfo
   100644,<blob>,<path>` for each path, `write-tree`.
4. If the tree equals `old`'s tree, stop: nothing to commit.
5. `commit-tree <tree> -p <old> -F -` (no parent only in step 1's last
   case), with the caller's message on stdin, unchanged.
6. Call `beforeUpdate` if given (the check uses it to move the tip once).
7. `update-ref refs/heads/<branch> <new> <expected>`, where `<expected>` is
   the local branch's value read in step 1, or the all-zero id when the
   local branch did not exist. Git refuses the update if the local branch
   moved or appeared: that is the old-tip guard.
8. If the guard refused, read the new tip. If any commit the new tip has
   and `old` lacks touched one of this call's paths (`git log --format=
   --name-only <old>..<new tip> -- <paths>` names one), stop with a
   conflict error naming the paths. When there was no `old`, every commit
   reachable from the new tip counts. Otherwise go back to step 3 on the
   new tip. After `tries` attempts, stop and report. This is P's adopted
   rule (S §7, "Where a commit lands"; `docs/infrastructure-requirements.md`
   §3): rebuild only when the new commits "touch none of the route's
   paths". A file changed and then changed back still counts as touched.
   The executor compared this rule with P at task 8.3, and the comparison
   at Plan Review round 3 replaced an earlier rule that compared blobs.

Every stop leaves the drafts in place and the branch as another session
left it: nothing is lost. A path missing from the working tree is refused;
no deletion is needed (follow-ups keep their file; ledgers are append-only).

**The publish.** `publishBranch({repo, remote, branch = 'ideas', tries =
3})`, the part of H14 that follow-ups need:

1. `git push --porcelain <remote> refs/heads/<branch>:refs/heads/<branch>`,
   with `LC_ALL=C` in the environment, never with `--force` or `+`. This is
   the stable machine output v1 already uses
   (`.openspec-kit/lib/integrate.mjs`).
2. The push counts as rejected only when its ref's status line has the flag
   `!`, the summary `[rejected]` and the reason `(fetch first)` or
   `(non-fast-forward)`. Then fetch the branch into
   `refs/remotes/<remote>/<branch>`. `[remote rejected]` (for example a
   hook's refusal) and every other failure stop at once and are reported,
   with no retry.
3. Rebuild the local commits the remote lacks (`git rev-list --reverse
   <remote>/<branch>..<branch>`) on the fetched tip, oldest first. Each is
   rebuilt from its own changed paths (`git diff-tree -r --no-commit-id
   --no-renames --root <commit>`) in a temporary index, with its message, author and author
   date kept (`GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_AUTHOR_DATE`). If
   any remote commit since the merge base touched a path it changes (`git
   log --format= --name-only <base>..<remote>/<branch> -- <path>`), stop
   with a conflict error naming it. Whether the blobs are equal does not
   matter: this is the same touched-paths rule as step 8 of the guarded
   commit. When the local and fetched tips have no merge base (two
   histories started apart, for example before step 1 of the guarded
   commit existed on one host), every local commit the remote lacks is
   rebuilt the same way. A path then conflicts when any commit reachable
   from the fetched tip touched it.
4. Move the local branch to the rebuilt tip with the old-tip guard, then
   push again. After `tries` attempts, stop and report. The local commits
   stay on the local branch until a rebuild succeeds.

The publish is a function and a CLI command (`record.mjs publish
--remote <name>`); the remote name is required. When to publish is the
caller's decision under the repository's publication policy, which C3's
route commands read.

**Alternatives considered.** (i) Check out `ideas` in a temporary worktree
and use ordinary `git commit` and `git pull --rebase`: it needs a worktree
per write, and P chose B3's method. (ii) A lock around `ideas`: P rejects
locks ("Coexistence without machinery"). (iii) Merge commits on a rejected
push instead of a rebuild: P's text says "rebuilds on the published tip".

### D6. Derived state

All derivations read committed records through D5 and take the commit or
commits they read as input; none writes a state. Each rule below cites the
adopted text it comes from. A case no cited text settles returns
`undetermined` with a gap id, and the gap is written in `design-gaps.md`
(D11).

**Sequence item status** (F fact `sequence.item-status`; rule on sequences
at F ~2301; the sequence template's `## Items` instruction):

| Status | When |
|---|---|
| dropped | The item has a `dropped:` line in the latest `sequence` version. |
| not started | No change's origin entry names the item. |
| underway | One change's origin entry names it, and that change has no completion entry. |
| delivered | That change has a completion entry. |

An origin entry names an item when its `idea` is the sequence's idea and
its `item` is the item's number or its heading text (`<n>. <name>`). The
adopted text does not fix the `item` value's form (gap G2). When more than
one change names an item and they disagree, the status is `undetermined`
(gap G6). A dropped item that a change also names is reported as dropped,
with the change named.

**Change state** (F Information `change` and `change-ledger`; F command
`session`, "a change counts from the commit that creates it until it is
archived or withdrawn"; P's D2):

| State | When |
|---|---|
| archived | A folder `openspec/changes/archive/<yyyy-mm-dd>-<name>/` exists at the default ref. |
| active | Not archived, and a `change/<name>` branch (local or published) is not merged into the default ref (F `active-changes`: "until completion its folder exists only on that branch"). |
| withdrawn | Not archived, not active, and a branch `archive/change/<name>` exists, local or published (F `active-changes` and `branch-cleanup`; owner, Plan Review round 3, A). |
| unknown | None of these. |

A change with both `change/<name>` and `archive/change/<name>` is active.
F says it "counts as active until `branch-cleanup` … has moved its tip to
`archive/change/<name>` and removed `change/<name>`". A change folder on
the default ref with no branch is not active. That was the placement before
P, and round 3 removed the rule (task 8.3).

Each result also says whether the change's ledger has a completion entry,
which item status needs. Item status and idea state read origin and
completion entries only from active and archived changes, as F's
`sequence.item-status` says ("The entries of active changes are read from
their branches …, those of archived changes from the default branch's
archive"). A withdrawn change is listed with its state, but its ledger is
not read. An item named only by a withdrawn change is therefore not
started.

**Idea state** (F Information `idea-ledger`, Definition; routing "What
closing is", F ~1381; S §7):

| State | When |
|---|---|
| closed (absorbed, withdrawn or superseded) | The idea ledger has a disposition entry with that outcome. |
| realized | The idea ledger has a disposition entry with outcome `realized`. |
| not started | The idea has an intent, no closing or realized disposition, and no change's origin entry names it. |
| started | The idea has an intent, and a change's origin entry names it. This is the converse of the adopted sentence "an idea with an intent and no change naming it is not started on". |

Each result lists the changes that name the idea, with their state, and the
`became` dispositions with their target. An idea with no intent entry
returns `undetermined` (gap G5).

**Alternatives considered.** (i) Fill gaps with the obvious answer: the
owner decided that gaps are written up, not invented. (ii) Store the state
as a property: S §7 and F forbid a written state.

### D7. `sequence-status`

`node bin/sequence-status.mjs --repo <path> [--idea <slug>] [--default
<ref>] [--remote <name>] [--json]`:

- Reads `ideas/<slug>/idea.md` at the `ideas` tip D5 chooses, and takes
  the latest `sequence` version. Without `--idea`, it reads every idea that has one.
- Reads the origin and completion entries of active changes from their
  branches and of archived changes from the default ref (D5).
- Prints, for each sequence: the idea, the sequence version, and the commit
  of `ideas` read; then one line per item: number, name, status, and the
  change behind it with its state and the commit its ledger was read at.
  With `--json`, the same as an object.
- After each sequence, it prints that idea's uncommitted drafts from
  `listDrafts` (D5) as finding lines: `uncommitted: <path> in <checkout>`.
  Statuses are derived from committed records only, so a draft never
  changes a status (owner, Plan Review round 3, B).
- Read-only. It needs no agent judgment (F, `sequence-status`).

### D8. The grouped view

`node bin/record.mjs view <file>... [--json]` reads one or more record files
and prints each entry with the entries and review lines that refer to it.

**The `of:` grammar.** An `of` value (an entry's property or a line's first
line) is split on `;` into segments. A segment is read as:

- `<record> › <list>`, where `<record>` is `change`, `idea` or `research`
  and each list item is `<entry-name> v<n>` (an artifact version, for
  example `change › tasks v1`) or `<entry-name> <n>` or `<entry-name>s <n>,
  <n>` (a numbered entry, for example `research › plan 2, report 3`,
  `research › reports 1, 3`). A list item with no name of its own takes the
  name before it (`plan 2, report 3`; `specs v1, tasks v1`). `against …`
  and other trailing words are kept as text.
- `[<ledger>] entry <n>` or `[<ledger>] entries <list>`, where `<list>` is
  numbers separated by commas, `to` or `–`, and `<ledger>` is
  `idea-ledger` or `change-ledger` (absent: the same ledger). A bracketed
  note after a number is kept as text.
- `review <n> line <m>`.
- Anything else (for example `the delivery at d8e4f21`) is kept as text and
  shown as an unresolved reference, not an error.

**Groups.** For each entry or artifact version, the view lists:

- the entries and review lines whose `of` names it;
- for a review entry, the review disposition entries whose `of` names it or
  one of its lines;
- supersessions: a research report's `## Supersedes` section when it names
  earlier reports, and, for an artifact entry, the later version of the same
  kind (an `update` entry: each version replaces the last; F, idea
  artifact);
- for the change ledger, evidence entries grouped by their `task` value,
  `none` included.

A reference to a file not given on the command line is listed as external,
by its text.

**Groups the check asserts** (from the examples at the base, after D4):

| File | Group |
|---|---|
| `change-ledger-run.md` | evidence by task: 1 → entry 4, 2 → entry 5, 3 → entry 6, none → entry 7 |
| `change-ledger-run.md` | entry 2 is cited by entry 3 |
| `change-ledger-run.md` | entries 4, 5 and 6 are each cited by entries 8 and 9 |
| `change-ledger-run.md` | entry 7 is cited by entry 8; entry 8 is cited by entry 9 |
| `change-ledger-run.md` | `change › tasks v1` is cited by entries 2, 3 and 8 |
| `idea-ledger-run.md` | `idea › intent v3` is cited by entries 4 and 6 |
| `idea-ledger-run.md` | `idea › sequence v2` is cited by entries 3 and 4 |
| `idea-run.md` | intent v3 supersedes intent v1 |

The executor confirms each row against the example text before writing it
into the check. A row the examples do not bear out is corrected to what the
examples say, and the correction is recorded in `evidence.md`.

### D9. The follow-up helper

`node bin/follow-up.mjs <verb> … [--repo <path>] [--json]`, run from the
checkout where the action runs. Drafts are the files under `follow-ups/` in
that checkout's working tree. Committed follow-ups are the files under
`follow-ups/` at the `ideas` tip D5 chooses.

- **`add`** takes `--for` (`idea <slug>`, `change <name>` or `new idea:
  <working name>`), `--slug`, `--summary`, the note as a file (`--note-file`,
  the body under the nine headings), optional `--owner "<words>"`, and the
  header fields the writer needs: `--idea` or `--change` (where it was
  noticed; neither outside GOVERNED), `--action`, `--route`, `--session`,
  `--source`, `--purpose`, `--base`. The id is `<yyyy-mm-dd>-<slug>`, with
  `-2`, `-3` and so on when the id is taken in the drafts or on `ideas`
  (local or published). `status` is `open` with `--owner` and `unconfirmed`
  without it; `authority` is the owner's words or `none yet`; `note` is
  empty. The body must have the nine headings of the template, in order;
  the helper refuses a note without them. It prints the id.
- **`list`** returns committed follow-ups and drafts together, the drafts
  from every checkout `listDrafts` reads (D5). A draft that differs from
  the committed file, or has none, is marked `uncommitted`, with the
  checkout it is in. When two checkouts hold different drafts of the same
  id, both are listed, each with its checkout. `point`, `done` and `drop`
  act on the current checkout's draft only.
  Filters (F, `follow-up`):
  - `--for <target>`: `status: open` and `for` equal to the target;
  - `--origin <target>`: the header's `idea` or `change` equals the target,
    any status;
  - `--new-idea`: `status: open` and `for` starting `new idea:`;
  - `--unconfirmed`: `status: unconfirmed`;
  - `--orphaned`: `status: open`, `for` not a new idea, and the destination
    is a closed idea (D6), an archived or withdrawn change (D6), or a name
    that matches no idea on `ideas` and no change (D6 `unknown`). F's
    "Orphaned follow-ups" makes a withdrawn change's open follow-ups
    orphaned once `change/<name>` is removed.
- **`point <id> <destination> --owner "<words>"`** sets `for` and
  `status: open`. When the follow-up was `unconfirmed`, it sets `authority`
  to the owner's words. When the destination differs from `for`, it adds
  the clause `pointed from <old> to <new> on <date>: "<words>"` to `note`.
- **`done <id> --by <target> --ref <entry or commit>`** sets `status: done`
  and adds `done: <target>, <ref>` to `note`.
- **`drop <id> --owner "<words>"`** sets `status: dropped` and adds
  `dropped: "<words>"` to `note`.

`point`, `done` and `drop` first copy the committed file into the drafts
when no draft exists, then change only the header lines named above. The
body and the other header lines are not touched. They commit nothing (F,
`follow-up`, Effects); the check commits through D5, as a route command
will.

**`note` is one header line.** F says `note` "gains one line each time the
follow-up is pointed at another target", but a second `note:` line would be
a duplicate key. Until the design settles it, each addition is a clause
appended to the one line, separated by ` · ` (gap G1).

**Alternatives considered.** (i) Write drafts under `.git/`: P's D3
rejects it. (ii) Read drafts from the primary checkout and the current
one only: it misses a follow-up for change X drafted in change Y's
worktree. The owner chose every registered worktree (Plan Review round 3,
B). F's `follow-ups` rule still says how the next action reads drafts "is
left open for roadmap item A1d". The roadmap now gives the question to C2
(`42d0bb2cb`), but this change does not edit that sentence (gap G13).

**The header of `add`.** F says `add` "writes the record header from the
session's label". Session labels do not exist until C3's `session-label`,
so `add` takes the header fields from the caller (gap G9).

### D10. The parts W1 defines

The ledger query (H9), the chain reader (H17) and the facts whose source is
a ledger or the follow-up list (W1's catalogue entries for FN10 to FN48)
stay in this change (decision 1). They are not planned in detail now: W1
defines them, and building them before that would build from text that is
not adopted.

Execution builds groups 1 to 8 of `tasks.md`, then reaches task 9.1. If W1
is not yet adopted (its change is not archived on the default branch), the
executor records a blocker in `evidence.md`, checkpoints, and returns to the
planner. When W1 is adopted, the planner runs a Change Update, and Plan
Review reviews it. That update:

- adds the tasks and evidence for these parts from W1's text;
- compares the parts already built with W1's adopted definitions: each
  helper W1 defines, merges or drops; mechanics moved out of rules into
  command definitions (`follow-ups` first); and steps gaining a `Ref` to a
  helper. The built parts are the writer of `record-header`,
  `sequence-status`, the `follow-up` verbs and filters, the derived state
  and `git-store`. Any difference is planned in that update;
- checks P's adopted text again only where it changed after the merge of
  task 10.1. The full comparison was made at task 8.3, and group 10
  corrects its differences (D11);
- reruns the full check set, including Automated Evidence 4 to 6, on a
  base that contains P and W1.

The change completes only after these parts are delivered. The two
facts already in F's catalogue, `sequence.item-status` and
`follow-ups.open`, are built now by `sequence-status` and `follow-up list
--for`.

### D11. Alignment with P, and the gaps

**P.** This change builds to P's design D2 to D4 as planned at
`change/adopt-placement-decision`. At task 8.3 the executor reads P's
status. If P is archived on the default branch, the executor compares P's
adopted text with these points: drafts in working-tree `ideas/` and
`follow-ups/`; commits to `ideas` by B3's method with the old-tip guard and
a rebuild on a moved tip; publish retried after a fetch and a rebuild,
never forced; active changes read from `change/*` branches, local and
published, without a checkout; `archive/` branches excluded. A difference
is a blocker: the planner makes a bounded Change Update. If P is not
adopted, the executor records that in `evidence.md`, and the comparison is
made by the Change Update after W1 (D10). C2 cannot complete before W1 is
adopted, and W1 depends on P, so that comparison always happens.

**Why this build order is allowed.** The roadmap's principle "Build only
from adopted text" (`roadmaps/action-framework/roadmap.md:127-133`) and
C2's sentences on building before P (`:551-552`, `:576-577`) place P's
reconciliation and the storage proofs in a bounded update. The owner's
decision 2 chose to build to P's planned option 3 now. No C2 code reaches
the default branch before P is adopted, and the storage proofs are rerun
after P in the Change Update of D10. That rerun is the bounded update the
roadmap names.

**What happened (Plan Review round 3).** P was archived before task 8.3.
The comparison found that points 1 and 5 matched. Point 2 differed, and
with it point 3: the rebuild rule compared blobs, where P says "touch none
of the route's paths". Point 4 differed too: a change folder on the default
branch counted as active. Group 10 makes the bounded update now:

- it merges `origin/main`, which contains P, into this branch (task 10.1);
- it corrects both rules (D5 step 8 and publish step 3; D6);
- it reruns the full check set on that base, including Automated Evidence
  4 to 6.

The update after W1 no longer needs to make the P comparison (D10).

**Gaps.** `design-gaps.md` in this folder lists each case the adopted text
does not settle. For each: an id, the passage, the case, what the tool does
now, and a suggested destination. The owner routes them at acceptance
(Human Acceptance 1). The return to the planner at task 8.3 names the gaps
that bear on P (at least G4), and the return at task 9.1 names those that
bear on W1 (at least G2 and G9), so the planner can raise them with the
owner then. Known at planning:

| Id | Gap | Interim behaviour |
|---|---|---|
| G1 | `note` "gains one line" per pointing, but the header allows one `note` line. | Clauses on one line, separated by ` · `. |
| G2 | The form of the origin entry's `item` value is not fixed. | Accept the item number or its heading text. |
| G3 | The follow-up header's `route` is "the route that committed it", but `add` runs before any route. | `add` requires `--route` from the caller. |
| G4 | A withdrawn change is not derivable until P is adopted. | Closed at round 3 (owner, A): `withdrawn` from `archive/change/<name>` (D6). |
| G5 | The state of an idea with no intent entry. | `undetermined`. |
| G6 | An item named by more than one change whose states disagree. | `undetermined`. |
| G7 | Whether a `realized` idea counts as closed for `--orphaned`. "What closing is" lists only absorbed, withdrawn and superseded. | Not closed, so not orphaned. |
| G8 | A concurrent update to the same follow-up between its draft and its commit is not detected, because the draft records no base. | The guard covers moves during the commit call only. |
| G9 | F `follow-up`, "What `add` fills in": the header comes "from the session's label", which does not exist until C3's `session-label`. | `add` takes the header fields from the caller. Suggested destination: C3. |
| G10 | F `follow-up`, Kit source: visibility of uncommitted follow-ups is left to A1d, which is done and built none of it; `K/docs/rule-mechanics.md` lists it as still to build. | Closed at round 3 (owner, B): `listDrafts` reads every registered worktree (D5). |
| G13 | F `follow-ups` rule, "In every action": how the next action reads drafts "is left open for roadmap item A1d", but the roadmap now gives it to C2 (`42d0bb2cb`), and this change builds it. | F is not edited (design text changes only for D4). Suggested destination: W1, or the next F edit, to point the sentence at C2's `listDrafts`. |

The executor adds any further gap found while building. G11 and G12 were
added at execution and are in `design-gaps.md`.

### D12. `check-records.mjs`

`node bin/check-records.mjs [--keep]`, run from K. It prints one line per
section, `ok   <name>` or `FAIL <name>: <problem>`, like
`check-framework.mjs`, then `<n> problems`, and exits 1 on any failure. All
Git work happens in a new folder from `fs.mkdtempSync(os.tmpdir() + …)`,
removed at the end unless `--keep`. Before any push, the check verifies
that the remote's URL is a path inside that folder, and fails otherwise:
no push can reach a real remote.

**Scratch clones.** One function makes every clone the check needs: it runs
`git clone` into the temporary folder and, before any other command,
removes the clone's `origin` or points it at a bare repository inside that
folder. The executor uses the same function, or the same two commands,
for any clone made while debugging (Effect envelope).

Sections:

1. **Templates round-trip.** For each of the 17 entries (D2), write an
   entry with sample values through the writer into a scratch file, read it
   back, and compare: the fields equal what was written, the headings equal
   the template's `## ` headings, and writing the parsed file again gives
   the same bytes. Also read each kit template in template mode: its header
   keys equal the writer's order for that entry.
2. **Examples round-trip.** Read every file under `K/templates/examples/`
   except `timeline.md` (a narrative, not a record). Every entry parses and
   validates; writing the file again gives the same bytes; and each entry's
   header block equals the block the writer builds from the parsed fields.
3. **Refusals.** A header with `kind` twice; an undeclared property; a
   report with the old `kind: supplied` property; a duplicate item field.
   Each is refused with an error naming the key.
4. **Numbering and versions.** Three ledger entries get 1, 2, 3; in a copy
   of `idea-run.md`, the next entry is version 4.
5. **Change branch read.** In a scratch repository with a default branch
   and a bare remote: a ledger on an unmerged local `change/x`, and one on
   `change/y` that exists only as `origin/change/y`. Both are read; a merged
   `change/z` is reported merged; `archive/change/w` is not listed as a
   change branch, and change `w` is `withdrawn`; a change `v` with both
   `change/v` and `archive/change/v` is active; a change `u` with only a
   folder `openspec/changes/u/` on the default branch is not active; `git
   status --porcelain`, the index and `HEAD` are the same before and after.
6. **Guarded commit.** `commitFiles` on `ideas` with a `beforeUpdate` that
   commits another file to `ideas` once. The first update is refused, the
   retry succeeds, the result's parent is the other commit, and both files
   are on `ideas`. A second case changes the same path in `beforeUpdate`:
   the call stops with a conflict, and the draft is unchanged. A third case
   commits in a clone that has only `origin/ideas`: the result's parent is
   the `origin/ideas` tip, and no new root exists. A fourth case commits to
   a branch checked out in a worktree: it is refused, naming the worktree,
   and no ref moves. A fifth case changes the same path in `beforeUpdate`
   and then changes it back in a second commit: the call stops with a
   conflict naming the path (round 3).
7. **Publish retry.** Clone A and clone B of a bare repository. B commits
   and publishes to `ideas`; A commits a different file and publishes. A's
   first push is rejected; the retry succeeds without force; the bare
   repository's `ideas` has both files, A's commit message and author are
   kept. A same-path case stops with a conflict. A fresh clone C, with only
   `origin/ideas`, commits and publishes: the push is a fast-forward. Two
   repositories whose `ideas` histories have no common commit: disjoint
   paths are rebuilt and published; the same path stops with a conflict.
   A remote that changed A's path and changed it back: the publish stops
   with a conflict (round 3).
8. **Sequence status replay.** Make a scratch clone of this repository
   (`git clone --no-local`), and at once point its `origin` at a new bare
   repository in the temporary folder (the rule in "Scratch clones" above).
   In it, run `git switch -C main 001383614`, then delete every other local
   branch (the clone's checked-out branch is now `main`) and every
   remote-tracking ref. Pass
   `--default main` to every call: the clone's own `origin/HEAD` would
   name this worktree's branch. Read `roadmaps/action-framework/roadmap.md`
   at `001383614` with `git show`. Then write, through the writer:
   - on `ideas`, through `commitFiles`: an intent and a sequence for idea
     `action-framework`, with one item per `### <id>. <title>` heading of
     the roadmap, in order, headed `### <n>. <id>. <title>`;
   - on `main`, with an ordinary commit in the clone: for each item whose
     status line is `Done; [<change>](<archive path>)`, an origin entry
     (`idea: action-framework`, `item: <n>`) and a completion entry in
     `<archive path>/ledger.md`;
   - an origin entry on a local branch `change/build-ledger-layer`, and one
     on `change/adopt-placement-decision`, which is pushed to the bare
     repository, fetched, and then deleted locally, so it exists only as
     `origin/change/adopt-placement-decision`. Both branches are created
     fresh at `main`, are never checked out, and are written with
     `commitFiles`.
   Run `sequence-status`. Expected: B1, B1b, B3 and C1 delivered; P and C2
   underway; the other eleven not started; each line names its change and
   the commits read. A second, synthetic sequence with a `dropped:` item
   reports it dropped.
9. **Grouped view.** The rows of D8's table.
10. **Follow-ups.** In a scratch repository with `main`, a bare remote and a
    worktree on `change/x`: `add` in the worktree (no owner words), commit
    with `commitFiles`; `list --unconfirmed` from the `main` checkout shows
    it; `point` with owner words makes it `open`; `add` a new-idea
    follow-up; `done` and `drop` others; publish; a second clone fetches and
    lists them. Each filter returns exactly the expected ids, including
    `--orphaned` for a follow-up whose destination is an archived change,
    one for a closed idea, one for a withdrawn change and one for a name
    that matches nothing. Each verb changes only the header lines D9 names,
    and never the body.
    **Drafts (round 3, Automated Evidence 10).** Write an idea draft under
    `ideas/` in the primary checkout and a follow-up draft in the
    `change/x` worktree. Then, from a worktree on `change/y`:
    - `record.mjs drafts` lists both, each with its checkout;
    - `follow-up list` lists the follow-up draft as `uncommitted`;
    - `sequence-status` prints the idea draft as a finding, and every
      status is unchanged.
    After both are committed with `commitFiles`, none is reported as
    uncommitted. A worktree whose folder was deleted is reported as not
    readable.
11. **Derived states.** Fixture ledgers for each row of D6's idea and change
    tables, including `withdrawn` and the both-branches case, and each gap
    case returning `undetermined` with its gap id. A sequence item named
    only by a withdrawn change is not started.

Sections 1 to 4 and 9 read K's files; the rest use only the temporary
folder. Section 8 also reads this repository (the clone source and the
roadmap at `001383614`), and writes nothing to it.

**Retention.** The check is the roadmap's required proof and the guard on
the record grammar that C3 will depend on, so it is kept. It runs in a few
seconds and needs no network. It is not added to v1's `tests/`.

## Risks / Trade-offs

- [P's adopted text differs from its plan] → it did (task 8.3). Group 10
  is the bounded Change Update (D11). The update after W1 checks only P
  text that changed after task 10.1 (D10).
- [W1 redefines a built helper] → the Change Update after W1 compares the
  built parts with W1's adopted text and plans the differences (D10).
- [W1 takes long] → the change stays open, as decision 1 accepted; built
  parts are checkpointed and wait.
- [Examples do not round-trip byte for byte] → D2's parse is lossless, so a
  failure means an example differs from the writer's order or format. The
  executor records it in `evidence.md` and `design-gaps.md` and stops for
  the planner; it does not edit examples beyond D4.
- [The replay depends on the roadmap at `001383614`] → pinned to that
  commit, so later roadmap edits do not change the check.
- [A rebuild on retry could hide another session's write] → D5 stops when
  another commit touched any of the paths, even if the content ends up the
  same (P's rule).
- [Another checkout's drafts change while they are read] → each file is
  read once; a file that disappears is reported as not readable, and the
  result says which checkouts were read.
- [The merge of `origin/main` conflicts] → `git merge-tree` showed it clean
  at round 3. A conflict at task 10.1 stops the work for the planner.
- [Git's output differs by locale or version] → the publish reads
  `--porcelain` status flags with `LC_ALL=C` and treats anything but a
  `[rejected]` fetch-first or non-fast-forward line as a non-retryable
  failure, which stops safely.
- [The `basis` rename conflicts with P or W1] → P's diff touches neither
  the research item, the two phrases of D4, nor the research templates. W1
  has not started.

## Migration Plan

None: new files, and one property renamed in non-normative design text.
Rollback is a revert of the change's commits.

## Specification impact

K is non-normative and outside the release payload. No accepted OpenSpec
requirement or scenario under `openspec/specs/` governs it, and none
changes. `.openspec.yaml` sets `skip_specs: true`.

## Documentation Plan

| Document | Treatment | Owner and readers | Proof |
|---|---|---|---|
| `K/README.md` | Add rows to the "What is here" table for `bin/record.mjs`, `bin/sequence-status.mjs`, `bin/follow-up.mjs` and `bin/check-records.mjs`, and one short section "Records" with the three commands and the check, in the style of "Render a card". Round 3 adds `record.mjs drafts` and one sentence on what drafts are found and the host limit. | Kit maintainers; C3's builders | Tasks 8.1 and 10.5; read at Change Review. |
| F, research item and the two phrases of D4, and the research templates and examples | The `basis` rename only (D4). | Design readers | Task 2.1; D4's search finds nothing. |
| `design-gaps.md` (this folder) | New support record (D11). Round 3 marks G4 and G10 closed and adds G13. | The owner, at acceptance | Tasks 8.2 and 10.5. |

No other document changes. `K/docs/rule-mechanics.md` still says how
follow-ups are committed "is not designed"; P's plan replaces that sentence,
so this change leaves it.

## Agent-behaviour surfaces

K is not read by any agent the kit runs today: no v1 skill, standard or
instruction file points to it. The one design-text edit renames a property
in a template and its catalogue entry. No behaviour change is expected, and
no live check is planned.

## Effect envelope

Beyond editing, building, testing and recording in the approved paths
(`openspec/changes/build-ledger-layer/**`; the new files under `K/bin/`
and `K/bin/lib/` of D1; the D4 edits to F's research item and the two
phrases in `idea.intent` and `research.execute`,
`K/bin/check-framework.mjs`, `K/bin/lib/framework.mjs` and the three
research template and example files; `K/README.md`), delivery needs these
effects:

- **One merge** of `origin/main` into `change/build-ledger-layer` (task
  10.1, Plan Review round 3), after `git fetch origin`, which updates only
  remote-tracking refs. It brings P and the roadmap's reconciliation into
  the branch, under the operations standard ("merge default history; do
  not rebase"). The merge adds no edit surface: the files it brings are
  not edited. A conflict stops the work for the planner.
- **Reading draft folders.** `listDrafts` reads, without writing, the
  `ideas/` and `follow-ups/` folders of this repository's registered
  worktrees when the executor runs the helpers here while debugging.

Throwaway Git repositories:

- **Host:** this Linux VPS only.
- **Kind:** throwaway Git repositories: scratch repositories, clones of
  this repository made with `git clone --no-local`, bare repositories
  used as remotes, and worktrees of those scratch repositories, all
  created by `check-records.mjs` or by the executor while debugging it.
- **Targets and purpose:** the proofs of D12.
- **Limits:** only under a fresh folder from `fs.mkdtempSync` in
  `os.tmpdir()`. A push goes only to a bare repository inside that folder,
  checked before each push (D12). Every scratch clone, including one the
  executor makes while debugging, has its `origin` removed or pointed at a
  bare repository inside the temporary folder immediately after `git
  clone`, before any other command; the check does this through one
  function. The executor never runs `record.mjs publish` in a clone whose
  remotes were not set this way. No network except the `git fetch origin`
  of task 10.1; no paid model calls; no change to this repository's refs,
  configuration, index or working tree except the commits and the merge on
  `change/build-ledger-layer` and the remote-tracking refs that fetch
  updates (the clone source is otherwise read only); and no change to Git
  configuration outside the scratch repositories.
- **Recovery terms:** each run starts from a new temporary folder and holds
  the repository's committed state fixed. A failed run may be rerun freely;
  leftover folders under `os.tmpdir()` whose names start with the check's
  prefix may be removed. No time limit beyond the executor's session.
- **Stop conditions:** any attempt to push outside the temporary folder;
  any change to this repository observed outside the approved paths; a
  check that cannot pass without editing a file outside the approved paths.

Commits are made on `change/build-ledger-layer` only. No push or
publication of this repository, no roadmap write, no v1 kit or payload
change, and no Windows host.
