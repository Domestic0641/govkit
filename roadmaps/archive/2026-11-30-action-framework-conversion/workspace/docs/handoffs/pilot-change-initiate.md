# Handoff prompt: Change Initiate conversion pilot

Start a new session with the working directory `~/Dev/osgk-design` and paste
the prompt below.

---

You are converting existing OpenSpec Governance Kit instructions into a new
action-card design. This is semantic translation and condensing of the kit's
accepted text, not new writing. Earlier draft cards and rules in this
workspace are unreliable; don't read them or start from them.

Working directory: `~/Dev/osgk-design`, a non-normative design workspace that
is its own git repository. Write only inside it. The kit repository at
`<kit>` (commit `791b4317`, `main`) is read-only
source material: never modify it, and don't run its `./osgk` governance
commands. This workspace is outside the kit's governance.

Read `docs/conversion-brief.md` in full and follow it exactly.

Your assignment:

- Workflow: **Change Initiate**. Source set: `conversion/change-initiate/sources.txt`.
- Card to write: **`change-initiate.frame-objective`** only.
- Inventory the whole source set into `conversion/change-initiate/ledger.md`,
  classifying statements for the other Change Initiate actions too.
- Do the brief's passes 1 to 5. Pass 6 (independent audit) is not yours.

When finished, both checks must pass:

```
node bin/check-ledger.mjs change-initiate change-initiate.frame-objective
node bin/render.mjs
```

Then commit only your outputs with the message
"Convert change-initiate.frame-objective from kit sources (pilot)" and reply
with:

- the checker's row counts;
- the conflicts list;
- anything in the brief that was unclear or that you had to assume.
