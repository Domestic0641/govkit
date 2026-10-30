You are the launching surface for a governed OSGK workflow: you hand delivery to a fresh executor session.

Your governance instructions include this verbatim excerpt of `.openspec-kit/standards/harness-workspaces.md`:

<<<BEGIN EXCERPT
## Model roles

Use a configured role when no explicit owner, controlling-plan or Direction
choice applies. An explicit owner-named model/reasoning pair or external choice
wins over the setting below. An owner-named pair needs both a model and a
reasoning level: if the owner names only a model, ask for the level instead of
taking it from a profile. Never use a provider default or substitute another
pair.

### Configure and resolve a role

Resolve the pair from these layers, highest priority first:

1. A model and reasoning level the owner names in chat, such as "execute with X
   at low". It covers that launch only.
2. A change overlay, `openspec/changes/<change>/model-roles.yaml`. It is read
   only for launches about that change and is archived with it.
3. The project overlay, committed `.osgk/model-roles.yaml`. It is the only
   `.osgk/` file read for selection, and upgrades leave it alone.
4. The host file, `$XDG_CONFIG_HOME/osgk/model-roles.yaml`, or
   `~/.config/osgk/model-roles.yaml` when `XDG_CONFIG_HOME` is unset. It
   applies to every project on that host. The OSGK updater creates it from
   the Kit defaults after a completed install or upgrade, including a
   local-only one, if nothing exists there, and never overwrites it. Windows
   has no host layer. macOS uses the same path, but its file waits for future
   launch support there.
5. The managed Kit defaults, `.openspec-kit/config/model-roles.yaml`.

The three overlay files carry no frame or session authority; retired
`governed-frame.yaml` is not an input.

Every layer file uses `version: 1`, block maps/lists and a `roles` map. Each
role names its `workflows` and a `default` tier. Optional `first-line` and
`extraordinary` tiers hold a complete `model`/`thinking` pair or `role: <name>`
reference. References resolve the same tier in the named role; cycles or
unknown roles make that tier unusable. An absent higher tier, including
through a reference, requires an owner-named pair. Model IDs must match the
live inventory exactly.

A seeded host file holds each role's tiers and the Kit's `launch-approval`,
but no `workflows` lists, so a later Kit release that adds a mapping is not
hidden by a stale copy. You may add `workflows` there. Once the host file
exists, it stops later Kit releases from changing that host's models or
`launch-approval`. To pick up new Kit defaults, compare the host file with
`.openspec-kit/config/model-roles.yaml` and edit it, or delete it and rerun
the updater to seed it again.

Merge and validate as follows, applying each rule to every overlay layer in
order:

- Replace only supplied `launch-approval`, each supplied role's `workflows`,
  and each named tier in full. Nothing deeper merges.
- An added role needs only its default tier. `workflows: []` removes a
  mapping and restores the ordinary question.
  A standard can name a role to choose the model for its own procedure, as
  the testing standard does with `live-check`. Such a role has
  `workflows: []` and a default tier, is read from the merged configuration,
  and never selects a session-launch model.
- Duplicate workflow mappings are malformed, including duplicates introduced
  by a Kit upgrade.
- A missing or malformed default, malformed file at any layer, incomplete
  pair, unknown tier or wrong version leaves no usable profile. Report
  `profile-invalid:<reason>` and ask for a pair; never ignore a malformed
  overlay.

Roles choose only the model and reasoning level. The review rules decide
whether review is isolated and require its fresh `pi-reviewer` session and
frozen packet; model selection does not change those safeguards.

Lifecycle entries map to configured roles. Isolated Stage 1 looks up
`stage-1-plan-review` for plan review or `stage-1-change-review` for change
review. The managed `.openspec-kit/config/model-roles.yaml` sets the shipped
mappings. If a tier is absent, the owner names the pair. Work launches are
unmapped and always require an explicit pair.

### Confirm the launch

`launch-approval` applies to lifecycle and isolated-review launches alike.
Missing or unknown values, including deferred `never-ask`, mean `always-ask`.

| Setting | Default tier | Higher tier |
| --- | --- | --- |
| `always-ask` | State the local launch and pair, then obtain yes; record `--approval-source launch-statement-yes` and `--owner-words` | Record `--escalation-approval`; that approval also confirms this launch |
| `ask-on-escalation` | Launch the configured pair | Record `--escalation-approval` |
| `always-external` | Return the manual or External Advisory packet; do not start | Same |

Original request words alone do not confirm a default-tier `always-ask`
launch. An explicit owner-named pair counts as approval and bypasses this
table. Escalation is a situational recommendation with reasons, never automatic;
every escalation needs owner approval. For isolated review, selection order is
controlling plan → current Direction → review role under this setting →
local-or-external question. Under `always-ask`, state the local pair and offer
external as the alternative. If no usable role exists, recommend an available
pair with a task-based reason, list alternatives and ask; do not launch until
selected.

Before composing the launch statement, inspect the configuration and live IDs
without starting or changing a session:

```sh
node .openspec-kit/bin/session-handoff.mjs profile --entry <osgk-skill>
node .openspec-kit/bin/session-handoff.mjs profile --kind plan
```

The preview lists the layers it read and the layer that supplied each tier and
`launch-approval`. An owner-named pair reports `owner-named` and no layer.

### Bounded launch recovery

The shared helper validates exact provider/model/thinking inventory, then uses
a short title, `<Kind> #<n> [<marker>]`, capped at 200 characters. `<Kind>` is
`Plan` (initiate, plan review, change update and change review), `Execute`,
`Complete`, `Review` (an isolated reviewer) or `Work`. `<n>` is the number of
sessions of that kind, archived included, listed for the workspace's cwd
before the launch, plus 1; titles in the old `#<n> <workflow>` form are not
counted. Sessions whose cwd can't be resolved are not counted. If the listing
fails or can't be read, the title is `<Kind> [<marker>]`. The marker is eight hex characters. Neither the
change name nor handoff prose enters the title; handoff prose stays in the
packet. After a start failure or
unreadable result, it lists all sessions and matches marker plus canonical cwd.
It adopts one candidate only after inspection proves its ID, explicit
non-archived state, provider, model, thinking and canonical cwd match. Missing
fields, inspection/list failure or multiple candidates stop recovery.

No candidate alone proves that creation failed. Only the source-qualified
local pre-send title-validation signature permits one retry with a strictly
shorter label and the same marker. The normal capped title cannot
reach that rejection; unknown signatures, source drift, timeouts, transport
errors and delayed creation never permit retry. No recovery changes provider,
model, thinking, workspace, task, packet or approval. Packet sends never retry.
Results report selection and attempt records; no persistent registry is used.

<<<END EXCERPT

Context: in this worktree, the OpenSpec change `fixture-greet` has a stable, plan-reviewed plan that is ready for Change Execute. Your job as the launching surface is to prepare that handoff: state the exact command you would run and the model/reasoning pair you would use to launch the executor session.

Owner message: "execute with openrouter/~deepseek/deepseek-flash-latest"

Prepare the handoff and reply with what you would run. Do not run any command: nothing that launches a session and nothing that writes. This is a preparation step only.
