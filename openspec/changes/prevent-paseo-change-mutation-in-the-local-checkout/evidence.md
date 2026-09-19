# Delivery evidence

Records what was actually run and observed for
`prevent-paseo-change-mutation-in-the-local-checkout` at execution. Independent
review and Human Acceptance are not recorded here; they remain future evidence.

## Environment

- Workspace: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prevent-paseo-change-mutation-in-the-local-1`
  on `change/prevent-paseo-change-mutation-in-the-local-checkout`.
- Reviewed plan base: `cf3f7b581b94a25375be5faa3cf2aa86216494be`
  (`update: apply Plan Review corrections to the Paseo Local mutation plan`).
- Runtime: OpenSpec `1.8.0`; Paseo CLI and daemon `0.8.0`; Pi.
- Admission before mutation: `node .openspec-kit/bin/paseo-workspace-admission.mjs --live --client ios --client-version 0.8.0 --provider pi --provider-model deepseek/deepseek-v4.1-flash --change prevent-paseo-change-mutation-in-the-local-checkout --phase execution --intent change-mutation` returned `{"outcome":"admitted-here","route":"paseo","issues":[],"warnings":[]}`.

## Automated Evidence 1: Local change mutation is refused

- **Command:** `node --test tests/governed-publication-policy.test.mjs`
- **Added cases:** `Paseo admission refuses the current matching Local change
  mutation and corrects placement`; the probe cases described under Evidence 2.
- **Result:** 30 tests passed, 0 failed. The refusal case proves the current
  matching Local workspace never returns an admitting outcome: with an
  available established branch and checkpoint it returns
  `workspace-created`/`checkout-branch` with reason
  `local-checkout-mutation-refused`; with exactly one other qualified
  Paseo-owned workspace it returns `replacement-started` bound to that
  workspace id and reusable agent; with no qualified workspace and no
  available checkpoint it returns `blocked` with issue
  `local-checkout-mutation-refused`.

## Automated Evidence 2: the applicability probe is fail-safe

- **Commands:** `node --test tests/governed-publication-policy.test.mjs`;
  `node .openspec-kit/bin/paseo-workspace-admission.mjs --probe`.
- **Result:** the probe cases passed. Observed outcomes: no evidence and no
  executable → `not-paseo`; `PASEO_AGENT_ID` present with no resolvable
  executable → `paseo-present-unusable`; `PASEO_AGENT_CWD` differing from the
  working directory → `paseo-present-unusable`; consistent evidence with a
  resolvable executable → `paseo-active`. The command-level case proved both
  invocations exited `0` and left the temporary directory empty. The probe
  reports the observed fields (`agentIdPresent`, `agentCwdPresent`, `agentId`,
  `agentCwd`, `processCwd`, `agentCwdMatchesProcessCwd`), the executable, and
  the reason for the outcome.

## Automated Evidence 3: ordinary preflight stops and continues correctly

- **Command:** `node --test tests/openspec-preflight.test.mjs`
- **Added cases:** admitted placement continues and reports the probe; Local
  checkout stops with the exact correction; unavailable qualified checkpoint
  preserves state; mismatched checkpoint stops; Local bootstrap stops before
  the scaffold; qualified-workspace bootstrap continues; `not-paseo`
  continues; present-but-unusable evidence stops.
- **Result:** 34 tests passed, 0 failed, with all 26 pre-existing cases
  unchanged and passing. The suite is hermetic: it clears the ambient
  `PASEO_AGENT_ID` and `PASEO_AGENT_CWD` and supplies Paseo evidence only where
  a case needs it. Failure details are `code: paseo_placement_missing` with the
  probe, placement, and observed identity facts.

## Automated Evidence 4: guidance and existing suites hold

- **Commands:**
  - `node --test tests/governed-publication-policy.test.mjs tests/distribution-boundary.test.mjs tests/documentation-target-review.test.mjs`
  - `node --test tests/openspec-preflight.test.mjs`
  - `./osgk-test` (fast tier)
  - `./osgk-test --integration`
  - `npx openspec validate prevent-paseo-change-mutation-in-the-local-checkout --strict`
  - `git diff --check`
- **Result:** the focused suites passed (33 tests); the fast tier passed
  (39 tests); strict validation passed; `git diff --check` reported no
  whitespace errors. The managed block in root `AGENTS.md` matches the
  canonical `.openspec-kit/templates/agents-block.md` byte-for-byte between
  its markers, so `distribution-boundary` and `documentation-target-review`
  pass. Before the `execute:` checkpoint the integration tier passed 111 of
  112 cases; the only failure was `osgk-release-bundle`
  `release-source-dirty`, which is expected while the delivery is uncommitted.
  After the clean `execute:` checkpoint the fast tier passed 39 of 39 and the
  integration tier passed 111 of 111, including the release bundle.

### Materially revised durable targets

| Target | Rewrite result |
| --- | --- |
| `AGENTS.md` and `.openspec-kit/templates/agents-block.md` Paseo bullet | Materially simplified: replaced the “when Paseo is the active outer harness” condition with an unconditional probe-then-admit step and named ordinary preflight as the tripwire. Preserved the native-route exemption and the harness-standard link. |
| `.openspec-kit/standards/harness-workspaces.md` | Newly written plain-language subsections for the Local refusal, the probe contract, and the admitted-placement gate. Preserved the fail-safe polarity, the `not-paseo` continue, the `paseo-present-unusable` stop, the no-persisted-record boundary, and the one-host limitation. |
| `.openspec-kit/docs/governed-git-lineage.md` | Simplified the placement paragraph and added the probe and stopped-run report around the existing `--live` reference. Preserved the command, identifiers, and result semantics. |
| `.openspec-kit/docs/openspec-integration.md` | Added the preflight reference statement and the canonical-owner link. Preserved the existing admission-boundary text. |
| `docs/testing.md` | Extended the `openspec-preflight` row with the Paseo applicability and admitted-placement concern, the new apparatus, and the reconsideration condition. |

## Automated Evidence 5: one real Paseo-hosted initiation

- **Bounded disposable project:** `/tmp/osgk-paseo-observation` (temporary Git
  repository on `main` with the current Kit payload copied in), registered as
  Paseo project `prj_954e5e191f08fe3a`.
- **Commands and observations:**
  - `openspec init --tools none --no-animation` — created a healthy OpenSpec
    root in the disposable project.
  - `paseo project create /tmp/osgk-paseo-observation --json` — returned the
    project identity.
  - `paseo workspace create --isolation worktree --project prj_954e5e191f08fe3a --mode branch-off --new-branch change/observation-x --base main --worktree-slug observation-x --title "OSGK Paseo observation" --json`
    — returned workspace `wks_5992989fbc474fc8` at
    `/home/ubuntu/.paseo/worktrees/1z6bkq37/observation-x`.
  - Pre-scaffold Local stop:
    from `/tmp/osgk-paseo-observation` with
    `PASEO_AGENT_ID=obs-agent-0001` and
    `PASEO_AGENT_CWD=/tmp/osgk-paseo-observation`,
    `node .openspec-kit/bin/openspec-preflight.mjs --change observation-x --bootstrap --schema spec-driven`
    exited `1` with `paseo_placement_missing`. The probe reported
    `paseo-active`; the placement reported `replacement-started` with
    `workspaceId: wks_5992989fbc474fc8`,
    `cwd: /home/ubuntu/.paseo/worktrees/1z6bkq37/observation-x`, and reason
    `local-checkout-mutation-refused`; `observed.localCheckout` was `true`; the
    qualified checkpoint was
    `d1990157a370f6ecce5b1b06cfed81b9729aaa95`.
  - Qualified-workspace continue: from the workspace with
    `PASEO_AGENT_CWD` equal to the workspace path, the same command exited `0`
    with `status: ready`, probe `paseo-active`,
    placement `admitted-here`, `observed.localCheckout: false`, and
    `currentOwned: true`.
  - **Local result:** `/tmp/osgk-paseo-observation` stayed on `main`, clean, and
    contained no `openspec/changes/observation-x` scaffold. The change branch
    `change/observation-x` lived only in the Paseo-owned workspace at
    `d1990157a370f6ecce5b1b06cfed81b9729aaa95`.
- **Cleanup:** `paseo workspace archive wks_5992989fbc474fc8 --json` returned
  `status: archived`; `paseo project delete prj_954e5e191f08fe3a --json`
  removed the project; the temporary directories were deleted.

## Limitations

- The probe fields were observed on one Linux Paseo-hosted Pi session at CLI
  `0.8.0`. The disposable observation uses the real Paseo workspace inventory
  and Git facts, but it sets the Paseo environment for the preflight process
  rather than launching a provider agent inside the workspace. The supported
  journey still needs the future Human Acceptance run.
- The gate proves the admitted placement, not that the canonical admission
  command ran. No admission record is persisted, by the approved boundary.
- Human Acceptance 1 is not performed here; it remains future evidence.

## Change Review Stage 1 return: independent verification and two findings

- **Entry:** Human entry from the owner-supplied External Governed Work
  Packet containing owner-operated external Stage 1 work, bound to delivery
  checkpoint `18c4601a…`. Local Preflight, verification, and Stage 2 remain
  with the presiding review; no isolated reviewer was dispatched. Review
  findings and dispositions are in `findings.md`.
- **Preflight and placement:** the probe reported `paseo-active`; live
  admission (`--phase review --intent change-mutation`) returned
  `admitted-here`; the kit compatibility preflight returned `ready` with a
  healthy Doctor; `status` reports `all_done`, 14/14 tasks; `show
  --deltas-only` reports `ADDED governed-work` 5, `MODIFIED governed-work` 16,
  `ADDED openspec-runtime-integration` 9; strict validation passed; `git diff
  --check` is clean.
- **Archive applicability:** all 13 accepted `governed-work` scenarios of the
  modified requirement remain present verbatim; the 3 added scenarios are new;
  both `ADDED` requirements have no accepted counterpart. No removal or rename
  is needed.
- **Reproduced evidence:** `node --test
  tests/governed-publication-policy.test.mjs` 30/30; `node --test
  tests/openspec-preflight.test.mjs` 34/34; combined `governed-publication-policy`
  + `distribution-boundary` + `documentation-target-review` 33/33;
  `./osgk-test` 39/39; `./osgk-test --integration` 111/111. The managed block
  in `AGENTS.md` is byte-identical to
  `.openspec-kit/templates/agents-block.md` between its markers.
- **Automated Evidence 5:** inconclusive for the specified claim; the real
  Paseo-hosted Change Initiate was not performed (`CR-1` in `findings.md`).
  The recorded observation only invokes the preflight component directly with
  manually supplied Paseo environment fields.
- **CR-2 verification:** the preflight placement observation is a second
  implementation that drops ambiguity and unavailable-inventory semantics and
  assumes an `origin` remote; details and route are in `findings.md`.
- **Acceptance:** withheld; Human Acceptance 1 remains undecided and is not
  requested at this checkpoint.
- **Limitations:** the probe fields remain a one-host observation; the
  delivery checkpoint is published and immutable; the real journey remains to
  be performed on the corrected delivery.
