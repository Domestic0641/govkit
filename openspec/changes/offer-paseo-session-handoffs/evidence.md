# Execution evidence

## Entry authority and limits

The owner requested execution, then approved the entry effect set and selected
GPT-6.1 Sol for local sessions. The approved seven-launch cap, staging-only
Windows checks, settings/probe writes, project-create-once limit and recovery
terms remain those in design.md. No launch has occurred. No Windows tool is
available in this session; neither host has been contacted.

## Task 0.1 — reviewed base remains current

- Reviewed plan: `955f32b2`, Plan Review Round 6; integrated base `a7e9eb33`.
- `git ls-remote origin refs/heads/main`: `a7e9eb339708972f0c269aefb6ea8715168d8f6b`.
- `git log --oneline a7e9eb33..origin/main`: empty.
- `git diff a7e9eb33 origin/main -- openspec/specs/<twelve targeted capabilities>`: empty.
- `./osgk runtime exec -- validate offer-paseo-session-handoffs --strict`: passed.
- OpenSpec preflight: 1.14.1, healthy; generic and actual-session placement passed.
- Limitation: these observations establish this base check, not delivery.

## Task 1.1 — model inventory conflicts with H10

- Installed Paseo: 0.11.2; `npm view @getpaseo/cli version`: 0.11.2.
  No upgrade or restart was needed. Public run/send/wait/inspect/logs/stop/archive,
  project/workspace and detach help was inspected.
- Installed the exact reviewed `pi-reviewer` snippet in the host Paseo config,
  using the same Pi binary as `pi`, no env override and Paseo tools disabled.
  `paseo reload --json` applied agents.providers without restart.
- `paseo provider diagnostic pi-reviewer --json`: Pi 1.2.0, configured flags
  match the snippet, ready. This is preparation, not containment proof.
- `paseo provider models pi --json`: 25 models, including Claude bridge.
- `paseo provider models pi-reviewer --json`: 11 models, no Claude bridge.
  Both include `openai-codex/gpt-6.1-sol`.
- The installed `pi-claude-bridge@0.9.2` registers its provider through
  `src/index.ts` using `pi.registerProvider`; disabling extension discovery
  removes that provider from the reviewer inventory.
- H10 is contradicted on this host. H9 was not launched and no probe record
  was written. Task 1.1 remains incomplete. No containment claim is made.
- Change workspace uniquely resolves to `wks_af8c994c45773d59` in project
  `prj_dab0df66682f507d`. Two primary-checkout workspace records exist and
  remain untouched; no project or workspace was created.

## Execution pause and review transfer

The fixed no-extension profile and H10 same-models/Claude obligation cannot
both be met with the observed host setup. This is plan-changing input for
Plan Review Stage 2, not permission to weaken containment or omit H10.
The review owns the correction decision before implementation resumes.

## Writing reconciliation

The entry, base-check, inventory and pause passages were rewritten from a
chronological account into result-first evidence sections. Commands, authority,
limits, failure and unobserved checks are retained; no claim was broadened.
