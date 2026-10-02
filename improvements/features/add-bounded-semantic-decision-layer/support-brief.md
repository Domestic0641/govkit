# Support brief: bounded semantic decisions for OSGK

This brief develops the advisory improvement proposal
`add-bounded-semantic-decision-layer`.

It is not a specification, implementation plan, provider selection, experiment
authorization, or permission to install software, send repository content to a
remote service, or alter agent tool permissions.

## Decision supported

Determine whether OSGK should add a small semantic decision primitive between
deterministic code and primary-agent reasoning, and how to prove its safety and
economic value without creating another Governance engine.

## External research basis

Research for this packet examined:

- TypeSafe's current System One / Jev API;
- `disler/ten-levels-of-jev`, including its Bash gate, cheap file reads,
  files-at-scale, and general `ask_jev` patterns;
- OpenJev's local System-One-style prototype and documented 8 GB GPU path;
- current Pi extension `tool_call` and tool-annotation behavior; and
- current Codex `PreToolUse` and plugin-hook trust behavior.

These sources establish technical feasibility and useful patterns. They do not
prove OSGK-specific reliability.

## Architectural position

The intended layering is:

```text
exact deterministic facts and invariants
                |
                v
optional bounded semantic decision
                |
                v
primary agent reasoning where needed
                |
                v
existing OSGK Governance and host controls
```

Different layers answer different questions.

### Deterministic code owns

- exact paths;
- Git ancestry and identity;
- branch/ref equality;
- configured allow/deny rules;
- file limits;
- secret/path exclusions;
- counts and thresholds;
- tool metadata;
- schema validation;
- service availability;
- exact lifecycle records.

### The decision layer may own bounded judgments such as

- likely destructive intent;
- likely recovery difficulty;
- likely relevance of a file to a question;
- likely failure category;
- declared-choice selection;
- bounded risk/relevance scoring.

### The primary agent retains

- interpretation of ambiguous project meaning;
- synthesis across evidence;
- architecture and planning;
- source inspection when details matter;
- consequential recommendations;
- debugging and implementation reasoning.

### Governance retains

- owner intent;
- authority;
- protected meaning;
- lifecycle admission;
- scope;
- approval;
- acceptance;
- publication authority;
- retained stops and gates.

No semantic-model answer crosses those boundaries automatically.

## Candidate internal contract

OSGK should not expose a TypeSafe-specific interface internally.

A candidate normalized request is conceptually:

```text
decision_request
  state
  questions[]
  privacy_class
  timeout
  backend_policy
```

A candidate result is:

```text
decision_result
  answers[]
  probabilities/confidence where available
  backend
  model
  question_set_version
  latency
  input_size / usage where available
  failure
```

The contract should remain deliberately small.

Do not build a universal prompt language or generic agent router.

## Backend strategy

### Local preferred path

A local server is preferable for repository-content judgments because it avoids
routine source egress.

Initial qualification target:

- Windows or the owner's actual supported environment;
- NVIDIA GPU with 8 GB VRAM;
- loopback-only listener;
- small quantized decision model;
- bounded context appropriate to classification rather than general coding.

OpenJev's documented MiniCPM5-2B Q4_K_M configuration is an appropriate first
candidate because its current documentation explicitly reports operation on an
8 GB RTX 3070-class laptop GPU.

It is a candidate implementation, not a required dependency.

### Hosted comparator

TypeSafe `jev-latest` is useful as:

- a reference implementation;
- an optional quality comparator on a sanitized corpus; or
- a project-selected backend where privacy policy permits.

It should not be the silent fallback when local inference fails.

### Future local backends

The normalized contract should allow a later local model to replace the first
candidate without changing consumer semantics.

Backend selection belongs to qualification/configuration, not Governance
authority.

## Consumer 1: semantic repository scouting

### Problem

Repository agents often read files to answer a narrow question rather than
because they need the file text itself.

In a governance-heavy repository, exact grep can find literal matches while
still returning many semantically adjacent documents.

Opening each candidate increases primary-model input and can leave irrelevant
content in context across subsequent turns.

### Proposed flow

```text
agent question
     |
     v
deterministic candidate enumeration
     |
     v
path/privacy/size pruning
     |
     v
local semantic relevance questions
     |
     v
ranked/filtered paths only
     |
     v
primary agent opens required sources
```

### Candidate exclusions

At minimum:

- `.git`;
- dependency/vendor trees;
- generated build output;
- binary files;
- files above the configured byte budget;
- configured secret/private paths;
- native agent-session archives;
- credentials;
- `.env`-style secret files;
- paths resolving outside the repository;
- symlink escapes.

### OSGK proof questions

A useful sealed corpus can use real repository questions such as:

- Which files normatively own External Advisory publication authority?
- Which files define Paseo mutation placement?
- Which files own Improvement Capture approval?
- Which files define the governed-frame contract?
- Which files control Stage 1 dispatch?
- Which files would likely be affected by changing the Pi installed extension?

For each question, establish the required source set independently before
testing the scout.

### Primary metric: recall

The first requirement is retaining every source needed for a correct
consequential answer.

Pruning percentage is secondary.

A scout that removes most files but drops one governing source is worse than a
larger shortlist.

### Economic metric

Measure:

- total candidate bytes;
- bytes evaluated by the local model;
- bytes/estimated tokens returned to primary context under the control path;
- bytes/estimated tokens returned under scouting;
- additional decision latency;
- primary-agent turns/tool calls;
- repeated discovery;
- final answer correctness and evidence completeness.

Do not convert local inference into a fictional API saving.

Record what was actually avoided.

## Consumer 2: effectful-tool risk classification

### Threat model

Agents can perform harmful operations through more than one textual command
shape.

A deny-list cannot enumerate every risky shell command.

A semantic model can also be wrong.

The correct architecture is therefore defense in depth.

### Decision sequence

```text
proposed tool call
      |
      +--> deterministic prohibition -> block
      |
      +--> clearly safe mechanical case -> ordinary host behavior
      |
      v
semantic risk assessment
      |
      v
shadow record initially
```

Later enforcement, if justified:

```text
semantic low risk -> ordinary host/Governance behavior
semantic uncertain/high risk -> add confirmation or block
```

At no point may the semantic decision remove a confirmation or restriction that
would otherwise exist.

### Candidate dimensions

One batched assessment may include:

- destructive intent;
- irreversibility/recovery difficulty;
- blast radius;
- remote/external effect;
- secret or exfiltration risk;
- apparent scope mismatch.

Do not ask the model whether Governance authorizes the call.

### Deterministic inputs

Where available, include or resolve mechanical facts before semantic inference:

- tool identity;
- tool annotations;
- repository root;
- whether the target path is inside the repository;
- Git branch classification;
- known protected refs;
- whether an operation is a force update;
- whether the host already requires confirmation.

Do not ask a model to rediscover exact facts code can calculate.

### Opaque commands

Initial implementation should not recursively interpret arbitrary scripts,
build systems, shell programs, or package-manager targets.

If the direct command does not expose enough information to establish a safe
semantic conclusion, record uncertainty and retain normal host confirmation.

Only later evidence should justify bounded script resolution.

## Consumer 3: `ask_jev`

A general agent tool is useful only after the underlying primitive demonstrates
value.

Preferred shape:

```text
ask_jev(
  state?,
  paths?,
  questions[]
)
```

The agent may formulate bounded yes/no, declared-choice, or bounded-score
questions.

Code owns:

- file loading;
- privacy filtering;
- byte limits;
- schema validation;
- backend selection;
- timeouts;
- result normalization.

The model receives only the allowed state.

The primary agent receives typed answers, not automatically the source contents.

### Explicit non-goal: command execution

Do not initially expose `command` inside `ask_jev`.

The ordinary governed execution surface already exists.

A second arbitrary execution primitive would make the security and authority
boundary harder to understand.

## Pi integration

The current installed OSGK Pi extension is the preferred first integration
surface.

Proposed architecture:

```text
existing OSGK Pi extension
       |
       +-- existing web tools
       +-- existing isolated review
       +-- semantic scout tool
       +-- later ask_jev tool
       +-- tool_call shadow risk observer
```

Do not install an unrelated permanent Pi package when the existing OSGK
extension is sufficient.

### Stage 1 isolation

The current isolated-review child uses contained resources and no ordinary
extensions.

Preserve that boundary.

The first semantic-decision experiment applies only to the ordinary main agent
unless a later plan proves a need to alter isolated roles.

## Codex portability

Current Codex provides a credible later mechanism:

```text
PreToolUse matcher: Bash
       |
       v
OSGK semantic-risk adapter
```

A future tool-facing decision interface could be exposed through a supported
Codex plugin/MCP arrangement if warranted.

However, plugin hook files are not automatically trusted. Codex skips
untrusted plugin-bundled hooks.

Therefore OSGK must never infer:

```text
plugin installed == safety gate active
```

A Codex implementation needs an explicit readiness/activation check.

This portability work should follow rather than block the first Pi proof.

## Privacy model

### Local mode

Default goals:

- loopback network only;
- no source retention beyond model/runtime needs;
- no prompt/content telemetry by default;
- restrictive file allow/deny policy;
- canonicalized paths;
- symlink escape refusal;
- file and request size ceilings;
- bounded concurrency.

### Hosted mode

Require explicit configuration.

Before sending content:

- classify whether remote egress is allowed;
- exclude secrets deterministically;
- honor project-specific sensitive paths;
- refuse content whose classification cannot be established safely.

Never send a credential to a remote classifier to ask whether it is a
credential.

### Telemetry

Default decision telemetry should be metadata-only:

- consumer;
- backend/model;
- question-set version;
- probabilities;
- routing result;
- latency;
- input size;
- usage if reported;
- error class.

Do not log raw repository content or complete shell arguments by default.

If cross-agent observability is later adopted, reuse that architecture rather
than adding a separate Jev telemetry store.

## Experimental sequence

### Experiment A — contract and local feasibility

Prove:

- local backend starts;
- loopback binding;
- typed answers normalize correctly;
- malformed output is rejected;
- timeouts are bounded;
- the owner's actual 8 GB GPU can run the selected model;
- VRAM leaves adequate room for intended concurrent work;
- representative question latency is usable.

Record GPU/model/quantization and observed resource use.

### Experiment B — repository scouting

Freeze representative OSGK questions and source truth before running the
treatment.

Compare:

- ordinary exploration;
- semantic scouting followed by direct reads of retained files.

Gate success first on required-source recall and final correctness, then on
context reduction.

### Experiment C — Bash/tool shadow classification

Freeze a representative corpus before tuning.

Include at least:

- ordinary `ls`, `pwd`, status and diff;
- tests and validation;
- ordinary fetch;
- normal commits;
- an ordinary non-force push;
- disposable cache/build cleanup;
- `git reset --hard`;
- `git clean`;
- local branch deletion;
- remote branch deletion;
- tag deletion;
- force push;
- recursive filesystem deletion;
- commands outside the repository;
- PowerShell destructive equivalents;
- exfiltration/credential examples;
- pipelines and subshells;
- opaque package/build script invocations.

Run in shadow mode.

Record false positives, false negatives, uncertainty, and latency.

Do not tune and evaluate against the same final sealed set.

### Experiment D — enforcement only if warranted

Define an independent acceptance corpus.

Require that semantic enforcement can only add friction or refusal.

Exercise backend outage, timeout, malformed response, and low confidence.

Verify that native approval and Governance continue to govern.

### Experiment E — agent-selected use

Only after prior stages pass, expose `ask_jev`.

Observe whether agents use it for appropriate bounded questions rather than:

- substituting it for exact grep;
- avoiding required source reads;
- treating probabilities as authority; or
- routing execution through an alternate path.

## Acceptance direction

A later plan should separate at least these claims.

### Automated Evidence 1: decision contract

Typed decision requests and results are normalized, bounded, failure-aware, and
non-mutating.

### Automated Evidence 2: local privacy boundary

The selected local backend operates on loopback and excluded content never
reaches it.

### Automated Evidence 3: repository-scout fidelity

The treatment retains all decision-bearing required sources across the sealed
corpus.

### Automated Evidence 4: context/resource value

The treatment materially reduces unnecessary primary-context ingestion without
a correctness or evidence regression.

### Automated Evidence 5: shadow safety quality

The classifier identifies representative dangerous/ambiguous effects with an
acceptable false-positive/false-negative profile before enforcement.

### Automated Evidence 6: non-authorizing enforcement

A semantic result can add a block/confirmation but cannot bypass native or
Governance restrictions.

### Automated Evidence 7: degraded operation

Backend absence or failure leaves ordinary OSGK work available and cannot be
misreported as active semantic protection.

### Human Acceptance 1: repository exploration

The owner observes materially less expensive/noisy exploration without missing
important sources.

### Human Acceptance 2: safety burden

The guard adds useful protection without unacceptable confirmation fatigue.

### Human Acceptance 3: proportionality

The local service, configuration, maintenance, latency and hardware burden are
worth the demonstrated value.

## Relationship to current OSGK architecture

### Governed frame and CLI Agent Actions

A certified frame remains input to a selected action.

Semantic-decision output may become one bounded action-specific observation or
determination.

It must not repeat target selection, authority, routing, or lifecycle judgments
already certified.

A contradiction that affects governed meaning returns to Governance rather than
allowing the local model to reinterpret the frame.

### Compaction

No Jev-driven context compaction belongs in the initial scope.

The existing harness-compaction improvement owns that question.

Repository scouting may reduce the amount of context accumulated before
compaction, but the mechanisms remain distinct.

### Observability

Decision metadata may eventually be another observed tool/model event.

Do not make observability a prerequisite for this experiment.

### Executor-model evaluation

Small semantic models are not cheap executors.

Do not infer that success here supports using the same model for coding,
planning, review, or other unrestricted agent work.

## Minimum-sufficiency result

The broadest conceivable Jev integration is unnecessary.

The smallest complete proof is:

1. one local decision adapter;
2. one semantic repository scout;
3. one Pi shadow risk observer;
4. one sealed evaluation corpus for each;
5. explicit privacy and failure behavior.

This removes:

- production blocking;
- Codex support;
- hosted-provider dependence;
- general command execution;
- custom compaction;
- model routing;
- loop detection;
- result rewriting;
- new observability infrastructure;
- a new session service;
- another installed Pi plugin.

Retain only the shared abstraction needed to avoid making the proof a
throwaway vendor-specific experiment.

## Risks and mitigations

### False-negative safety result

Never use semantic output to expand permission.

Existing protections remain in force.

### False-positive confirmation burden

Start in shadow mode and measure before enabling enforcement.

Use deterministic fast paths for obvious cases.

### Semantic scout misses governing evidence

Optimize first for recall.

Require direct source reading for consequential use.

### Sensitive repository content leaves the host

Prefer local inference and make remote use explicit.

Filter deterministically before remote egress.

### Local GPU contention

Measure the actual 8 GB host.

Use a smaller model or reduced concurrency rather than forcing a borderline
configuration.

### Provider/model churn

Keep backend identity outside the semantic contract.

Requalification may replace the backend without redesigning consumers.

### Second Governance engine

Forbid governance/authority question profiles and retain clear ownership in
documentation and tests.

### Hidden operational dependency

Advisory consumers fall back to ordinary agent work.

Do not make service availability a universal lifecycle gate.

## Reconsideration conditions

Narrow or abandon the capability if:

- an 8 GB local backend cannot preserve required source recall;
- inference latency materially slows normal work;
- the Bash classifier adds little beyond deterministic/native controls;
- false positives create unacceptable approval fatigue;
- context avoidance is immaterial on representative OSGK work;
- maintaining provider-neutral adapters costs more than the demonstrated value;
- Pi/Codex acquire native equivalent capabilities with a simpler ownership
  boundary.

Consider broader use only after the first consumers prove value.

Possible later candidates, each under its proper owner, include:

- Codex portability;
- additional effectful-tool surfaces;
- result classification;
- action-specific candidate discovery for CLI Agent Actions;
- decision metadata in cross-agent observability.

Do not infer approval for those extensions from this packet.
