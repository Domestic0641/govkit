You are reviewing first-pass design cards against the OpenSpec Governance Kit (OSGK). Read-only: change no files.

Kit repo (the source of truth): <kit>
- skills: .agents/skills/osgk-*/SKILL.md
- standards: .openspec-kit/standards/*.md (and config in .openspec-kit/config/)
- specs: openspec/specs/*/spec.md
Draft cards: <workspace>/sketch.md (format notes at the top of that file). Each action is a `## id · Title` section with Norms, Writes and effects, Open questions, Sources and Dispositions (routes with When / Hands on / Context / Model). Design principles: <workspace>/docs/principles.md; decision log: <workspace>/STATUS.md. The drafts deliberately depart from the kit in places (e.g. intake as quick routing, early work on the default branch, nothing written before approval); those departures are fine but must be visible.

Goal: the owner will give feedback card by card and does not want to read the long skills. For each action listed below, produce (1) a complete, compact summary of everything the kit says that belongs to that action, and (2) a check of the draft against it. Be exhaustive about content but terse in wording: plain English, one line per item where possible, no padding. Read the whole skill, then follow its references into standards and specs as far as they define behaviour of these actions.

Output: return ONLY markdown, in exactly this shape, one section per action in the order given:

## <action id>
### Procedure
Numbered steps the kit has the agent perform, in order. Source after each: (`path#Heading`).
### Rules
Judgment principles and constraints that apply (MUST/MUST NOT, thresholds, stop conditions). Source each.
### Dispositions
Every way the action can end or hand off: the outcome, its condition, where it goes next, and what session/model if the kit says. Source each.
### Writes and mutations
Every file, artifact, git/branch/worktree/PR state, host or external effect it creates or changes, and WHEN relative to owner approval. Say explicitly if it writes nothing. Source each.
### Specs
Requirements in openspec/specs/*/spec.md (and normative standards) that govern this action: requirement name, one-line gist, (`path#Requirement`).
### Draft check
Bullets, each tagged one of: **Missing** (kit content the draft does not cover), **Contradicts** (draft says otherwise without flagging it), **Departure (flagged)** (draft changes it and says so in Open questions), **Wrong source** (a Sources entry that does not support the claim). Name the draft part (Norms / Writes / Dispositions route name / Sources). Write "None found." if clean.

After the last action, add:
## Unassigned (<skill names>)
Kit content in these skills that maps to none of the listed actions, with sources, and which action it most likely belongs to.

Every source must be a real path relative to the kit repo plus an existing heading. Do not invent content; if the kit is silent, say "Kit: silent".
