# Evidence, present-state comparison, and feasibility brief

- **Prepared:** 12 September 2026
- **Attribution:** Owner-supplied external advisory packet.
- **Status:** Noncanonical source-backed observations and proposed tests. No harness probe, OpenSpec validation, Git mutation, installed-consumer test, or user-environment inspection had been performed by the external advisor.

## Repository evidence

Repository: `https://github.com/Domestic0641/openspec-governance-kit`. Main references are pinned to `99d7a8eb0a65c8ca216e3aa3f071a859024b3ed1`; transition references are pinned to `477af530e79efefa1b07f892e2811f8b0f2575db`.

- **R01:** Branch inventory and comparison show the transition branch three commits ahead and none behind the inspected main. Other release and improvement branches exist; no blanket merged-branch claim is warranted.
- **R02:** Main's then-active `roadmaps/deterministic-governance-action-packets/roadmap.md` records delivered preparation, Ready Item 8, Item 3's advisory-only result, and Items 5C and 7 acceptance limitations.
- **R03:** The transition-branch roadmap narrows and activates Item 8. Its remaining Ready-successor wording is a small inconsistency, not implementation evidence.
- **R04:** The checkpoint comparison includes balanced-preset documentation, roadmap correction, and planning work. Branch `AGENTS.md` records `balanced`.
- **R05:** The transition design uses one operation, JSON qualification input, an A-to-T committed record, no rule-body materialization, direct-entry fallback, and no claim that structure proves semantic authority.
- **R06:** Its proposal, tasks, metadata, and five delta owners record planning with unchecked delivery tasks and the planning-to-review-to-stop sequence.
- **R07:** Main Governance defines the rich frame, input and mode classifications, requalification, coarse candidacy versus exact admission, and declaration/footer rules. Stored evidence grants no authority.
- **R08:** The accepted governance-action-qualification specification, JSON definition source, generated catalog, and documentation provide stable fact/supplier identities and limitations. The production report is fresh-only and advisory.
- **R09:** The roadmap standard distinguishes completion from supersession and owns intact collection archive.
- **R10:** Roadmap Develop owns protected-meaning confirmation, authoring/review separation, source preservation, and a stable next-action stop.
- **R11:** Accepted Plan Review and execution specifications plus Change Initiate preserve context-sensitive input, confirmation, and review duties.
- **R12:** Operations owns external-advisory preservation, record ownership, checkpoints, and exact handoffs.
- **R13:** Architecture, change-boundary, testing, and project testing guidance require the smallest complete design and proportionate proof.
- **R14:** `improvements/features/durable-agent-session-provenance/` concerns external native-session archival and commit lookup, a different outcome from live continuity.
- **R15:** Relevant active packets include delta and thin-consumer false passes, workflow-generation compatibility, completed-glob files, roadmap transition guards, capture, lineage, variant upgrade, and model experiment work. Relevance does not adopt them.
- **R16:** Root `osgk`, its CLI implementation, distribution manifest, and installation guidance establish existing update/install boundaries and the need to distinguish source from installed-consumer proof.

A pinned file is re-inspectable at the repository URL joined with `/blob/<checkpoint>/<path>`. Later work should recheck only material drift.

## Primary-source integration leads

### E01 — Codex hooks

Official documentation: `https://learn.chatgpt.com/docs/hooks`.

Documented prompt, session, tool, compaction, interrupt, and stop hooks with session/turn metadata are candidate integration points. Prompt hooks can add context; large output may spill to disk; a Stop continuation may create a new prompt. This does not prove arbitrary session RAM, owner-client footer display, or availability through the installed provider. A hook-generated prompt is not owner authority.

### E02 — Codex app-server

Official documentation: `https://developers.openai.com/codex/app-server/` (redirecting to `https://learn.chatgpt.com/docs/app-server`).

Thread start/resume/fork and turn operations make host-owned state plausible. They do not establish a variable store for an ordinary shell child. Do not introduce a replacement client merely to satisfy a memory preference without comparing it with a small file.

### E03 — Pi extension API

Primary source: `https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/extensions.md`; inspected search-index checkpoint `71dca871bc80b6bc97be37f0ca3189399d651fff`.

Lifecycle subscriptions, custom tools, context injection, and `pi.appendEntry()` make native persistence credible. Live variables, persisted entries, and model context remain different things. Verify the installed version and CLI/extension bridge; do not substitute fork documentation.

### E04 — Paseo

Primary documentation: `https://paseo.sh/docs` and `https://github.com/getpaseo/paseo`.

Paseo hosts coding-agent sessions, but public documentation did not establish a portable OSGK session-state API through the owner's provider. Test it as the delivery surface rather than assuming Pi or Codex capabilities reach its UI.

These sources identify candidates, not local feasibility. Analogies to SCXML or agent-handoff systems are not proof of safe shared qualification.

## Item 1 feasibility decision

Resolve this question during planning:

> Can one small supported integration retain a structured confirmed frame across ordinary owner turns, supply it without footer parsing, accept the agent's updated result, distinguish current input from stale confirmation, adopt the latest applicable verified governed checkpoint at session entry, and display the desired output without disproportionate infrastructure?

Compare in preference order without preselecting the winner:

1. Host-owned live session memory.
2. Harness-native session persistence with explicit current-session and requalification behavior.
3. A small OSGK session-scoped runtime-file fallback.

Pure RAM may intentionally end with the process. Native persistence may be file-backed internally while avoiding another OSGK store. A runtime file can be simpler when native integration would require a service or client rewrite.

## Minimum synthetic probe

Use non-sensitive synthetic frame data and only the subset needed to decide the supported path:

- Identify exact Codex/Pi/Paseo versions, provider path, and launch method.
- Identify the process that owns session lifetime and what exposed IDs mean.
- Store a small frame, retrieve and update it on later user input, and keep a second session isolated.
- Distinguish user input from tool loops and synthetic hook continuation.
- Observe steering/interruption, compaction, same-session resume, new session, and fork where supported.
- Verify actual rule/data delivery to model context, including preview, truncation, duplication, and spill behavior.
- Demonstrate a real CLI/tool-to-session-state and semantic-result-return route; environment variables and short-lived process variables are insufficient.
- Show where the footer appears and how semantic disposition reaches its renderer.
- Check absent, malformed, stale, changed-Git, and dirty-work cases without resurrecting authority.
- Ensure non-authorizing conversation does not dirty the project merely to retain a frame.
- Separate live continuity from durable commit snapshots and test commit failure honestly.
- At initial session entry, distinguish current `HEAD` from the latest applicable verified governed checkpoint; inherited frame-file presence alone is insufficient.

This is a decision probe, not a permanent harness conformance suite.

## Required planning result

Record one short decision with exact versions and sources, supported and contradicted observations, remaining gaps, chosen path, state lifetime, current-input identity, semantic-result acceptance, initial checkpoint adoption, footer surface, costs, fallback, privacy and permissions, and a reconsideration trigger.

Stop when the evidence selects or rejects a bounded pilot. Do not build an SDK comparison product, daemon, remote state service, or transcript archive.

## Evidence limits

- Documentation establishes candidate interfaces, not installed behavior.
- Session IDs and hashes bind identity, not semantic authority or authenticated owner intent.
- Native persistence does not ensure the model receives or uses the state.
- A deterministic renderer does not ensure invocation or visibility.
- A small genuine observation may justify a bounded pilot but cannot prove universal token savings, compatibility, or agent compliance.
