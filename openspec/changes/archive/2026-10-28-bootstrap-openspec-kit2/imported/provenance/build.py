import json, sys, re
from collections import OrderedDict, defaultdict

"""Generate provenance/rules-ledger.md and docs/rule-catalogue-draft.md from one mapping.

Usage (from the repository root):
  python3 provenance/build.py ../openspec-governance-kit
The kit checkout must be at KIT. Draft by the agent, 2026-10-21.
"""
import glob, os, subprocess

KIT = '25154c6b'
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
kit = sys.argv[1]
head = subprocess.run(['git', '-C', kit, 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip()
if head != KIT:
    sys.exit('kit is at %s, expected %s' % (head, KIT))
heads = []
base = os.path.join(kit, '.openspec-kit')
for f in sorted(glob.glob(os.path.join(base, 'standards/*.md'))) + [os.path.join(base, 'templates/agents-block.md')]:
    rel = os.path.relpath(f, base)
    heads.append([rel, '(opening)', 1])
    for l in open(f).read().split('\n'):
        mm = re.match(r'^(#{2,5}) (.*)', l)
        if mm:
            heads.append([rel, mm.group(2).strip(), len(mm.group(1))])
# skill references, computed for the first catalogue draft
refs_old = {r['id']: r for r in json.load(open(os.path.join(HERE, 'kit-references.json')))}

DISP = {'K': 'kept as rule', 'M': 'merged into rule', 'A': 'moved to action',
        'T': 'moved to template or record', 'X': 'mechanized', 'S': 'superseded',
        'D': 'dropped', 'P': 'pending', 'J': 'left to project'}
DEC = {'O': 'owner 2026-10-21', 'O22': 'owner 2026-10-22', 'O20': 'owner 2026-10-20', 'P': 'proposed',
       'B7': 'conversion-brief D7', '-': '—'}

# ---------------------------------------------------------------- catalogue
# id: (topic, brief, now, extracted, status, old ids for references)
R = OrderedDict()
def rule(i, brief, now='—', ext='—', status='O', old=()):
    R[i] = dict(brief=brief, now=now, ext=ext, status=status, old=old)

rule('routing.working-mode', 'Recommend GOVERNED for project-changing work unless the owner explicitly asks for DIRECT; never infer DIRECT from urgency or small scope; clarify when the intended mode is unclear; pause DIRECT work that grows and recommend GOVERNED.',
     '`governance-routing` (part)', '`rule.authority` (part)', old=('targets.routing',))
rule('routing.target', 'Identify the target, and the repository it belongs to, from the owner\'s direction; branch state can help read a reference but never establishes intent. Strategy work goes to a roadmap, not into a change.',
     '`governance-routing` (part)', '—', old=('targets.routing', 'roadmap.develop-separately'))
rule('routing.entry-action', 'Enter the latest admitted action of the target\'s workflow; enter another admitted action only when the owner asks. Feedback grants no correction authority, and repository state alone never starts work.',
     '`governance-routing` (part)', '—', old=('targets.routing',))
rule('planning.protected-meaning', 'Confirm the meaning the owner relies on before any durable write, and make it understandable to them.',
     '`protected-meaning`', 'candidates: confirm-before-durable-write, explain-protected-meaning', old=('planning.protected-meaning',))
rule('planning.minimum-sufficiency', 'Choose the smallest complete result, in design as well as scope: add an abstraction, feature, configuration or extension point only for a current requirement, demonstrated reuse or a stable boundary; prefer the least disruptive path, with refactoring proportional to its benefit; explore a refactor or redesign with a demonstrable maintainability, efficiency, performance, reliability or scalability gain, and propose it as its own idea when it does not serve this objective.',
     '`minimum-sufficiency`', '`rule.minimum-sufficiency`', old=('planning.minimum-sufficiency',), status='O22')
rule('planning.outcome-fidelity', 'Every outcome, and all supporting work and proof, serves the confirmed objective; the confirmed outcome survives delivery, so finish necessary work or route the discovery, and treat unexpected real-use problems as evidence.',
     '`alignment`', 'candidates: supporting-work-tied-to-objective, preserve-confirmed-outcome', old=('planning.alignment', 'planning.preserve-outcome'))
rule('planning.change-boundaries', 'A change is one sufficient outcome: combine work that is too small, split work that is too large; a sequence of outcomes with durable strategy is a roadmap.',
     '`change-boundaries`', 'candidates: sufficient-change, change-versus-roadmap', old=('planning.change-boundaries', 'planning.change-or-roadmap'))
rule('planning.unique-meaning', 'Express each meaning once: compare the request with existing ideas, changes and roadmaps, recommend the existing target that fits, or modify, expand or split targets so nothing is duplicated. The inventory and the creation check are mechanical; the overlap judgment is this rule.',
     '`unique-meaning`', '`rule.duplication-and-overlap`; candidates: check-duplication, resolve-overlap, inspect-packets-and-roadmaps', old=('targets.unique-meaning', 'targets.inspect-proposals'))
rule('planning.compose-existing', 'Compose an existing upstream tool, library, module or project component rather than recreating it; keep each shared behavior in one place and move it to a shared home only when more than one place actually needs it; prefer the more succinct, maintainable design; duplicating needs an evidenced gap and owner approval.',
     '—', '—', status='O22')
rule('roadmap.relationship', 'Record how work relates to a roadmap; an item starts a change only when its dependencies are met; planning never writes the roadmap, and Complete reconciles it once.',
     '`roadmap-relationship`', '`rule.roadmap-items`; candidate: roadmap-item-to-change', old=('roadmap.item-to-change',))
rule('roadmap.sequencing', 'Roadmap items are bounded, each delivering present value, and sequenced only by real dependencies; the owner approves the whole conditional journey.',
     '—', '`rule.roadmap-items`', old=('roadmap.bounded-items',))
rule('research.sources-and-depth', 'Start from the decision question and choose the smallest research course that can resolve it, preferring the sources most likely to prove or disprove the leading approaches quickly; set a budget, and stop when the decision is resolved or the budget is spent; zero research is valid.',
     '`proportionality`; `evidence`', '`rule.research`', old=('research.proportional', 'research.project-evidence', 'research.stop-when-resolved'))
rule('research.credible-choices', 'Develop credible alternatives from evidence, scaled to the consequence, uncertainty and reversibility of the decision, before recommending one.',
     '—', 'candidate: develop-credible-alternatives', old=('research.credible-choices',))
rule('evidence.validate-relative-to-claim', 'Validate evidence against the claim it supports: provenance, date or version, fit, corroboration and counterevidence; keep observed and inferred apart.',
     '`evidence` (part)', '`rule.research`', old=('research.validate-evidence',))
rule('evidence.exploratory-vs-confirmatory', 'Say which observations generated a claim; freeze the claim, prediction and criteria before results are known before calling later work confirmatory.',
     '—', '`rule.research`', old=('research.validate-evidence',))
rule('evidence.least-elaborate-method', 'Use the least elaborate method that can answer the claim faithfully; reassess when proof work stops producing decision-bearing evidence.',
     '—', '`rule.evidence`', old=('evidence.by-risk',))
rule('evidence.reuse-truthfully', 'Reuse earlier governed evidence only for what it actually showed, under its own conditions.',
     '—', '`rule.evidence`', old=('evidence.reuse-truthfully',))
rule('evidence.experiments', 'A worthwhile experiment is controlled: readiness first, then a setup checked against answers defined in advance, frozen before one generation is run.',
     '—', '`rule.experiments`', old=('evidence.experiments',))
rule('verification.by-risk', 'Prove delivered work from the claim and the failure risk that could make it false; add an automated check only when it demonstrably reduces that risk.',
     '`evidence` (part)', '`rule.evidence`', old=('evidence.by-risk',))
rule('verification.proportionate-tests', 'Keep tests, fixtures and broader checks only while they earn their cost; run broad checks only for a named shared risk; a test of a source-and-reference link protects the link and needed context, never copied text.',
     '—', '`rule.evidence`', old=('evidence.proportionate-tests',), status='O22')
rule('verification.observable-completion', 'Completion is shown by observable evidence, including the user\'s or operator\'s real workflow when it matters.',
     '—', '`rule.evidence`', old=('evidence.observable-completion',))
rule('review.rigor', 'Calibrate a review\'s scope, coverage and rigor to the change: scope, risk, uncertainty, reversibility and invalidated claims; repeat earlier proof only where a changed surface affects it.',
     '—', '`rule.review-placement`', old=('review.placement',))
rule('review.correction-routing', 'Stage 2 accepts, narrows or rejects each finding with a reason, and routes each accepted correction to the earliest step it changes: delivery, plan, meaning, research or objective; objective or meaning changes need owner approval.',
     '—', '`rule.correction-routing`', old=('review.correction-routing',))
rule('recovery.bounded', 'Correct while correction is working: each retry rests on a known cause and a new reason, preserves the approved result and what the run holds fixed, uses the fastest faithful check, and stops and escalates when correction stops working; real-cost runs get at most 2 extra attempts. Review rounds are limited by the review actions\' parameter (3 rounds).',
     '`bounded.recovery`', '`rule.recovery`', old=('recovery.bounded', 'review.limit-repetition'))
rule('owner.authority', 'Authority comes only from the owner; facts, records and tool results are not authority. Apply the owner\'s exact overrides and record "waived", never "passed".',
     '—', '`rule.authority`', old=('owner.authority',))
rule('owner.requests', 'Ask the owner only for what is theirs, once, completely: group every decision that can be made at the same point.',
     '`minimize-owner-interaction`', '`rule.owner-requests`', old=('owner.requests',))
rule('owner.continue-or-stop', 'Continue authorized work until it is complete, stopped by the owner, missing authority or genuinely blocked; a checkpoint is not a stop.',
     '—', '`rule.continue-or-stop`', old=('owner.continue-or-stop',))
rule('owner.clear-communication', 'Write plainly and directly for the reader, in what agents say to the owner and others in conversation; durable documents follow `docs.quality`.',
     '—', '`rule.writing`', old=('owner.clear-communication',), status='O')
rule('work.delegation', 'Delegate bounded, independent work to fresh workers; keep dependent or small work.',
     '`strategic-delegation`', '`rule.delegation`', old=('work.delegation',))
rule('docs.one-owner', 'Plan documentation as a family of affected documents, each with an audience and task; one maintained source per reusable piece of content, referred to with thin references that keep any condition the reader needs before acting; restructure rather than append; planning drafts settled wording and execution applies it.',
     '—', '`rule.documentation`', old=('docs.one-owner',), status='O22')
rule('docs.quality', 'Durable documents are written for their reader and task: plain, complete, accurate and current, essentials first; no agent process narration in user or operator documents.',
     '—', '`rule.documentation`', status='O22')
rule('docs.agent-instructions', 'Kit maintenance only: agent instructions put content where the harness loads it, state each condition at the step that uses it, are written around decisions, do not script judgment, and do not restate what a helper enforces.',
     '—', '—', old=('docs.agent-instructions',), status='O22')
rule('build.coding', 'Make the smallest focused change that delivers the approved behavior, following the project\'s patterns; every changed line supports the outcome.',
     '—', '—', status='O22')

TOPICS = OrderedDict([
    ('routing', 'routing: mode, target and entry'), ('planning', 'planning: what to build and how much'),
    ('roadmap', 'roadmap: strategy and items'), ('research', 'research: informs decisions'),
    ('evidence', 'evidence: shared method and quality'), ('verification', 'verification: proves delivered work'),
    ('review', 'review'), ('recovery', 'recovery'), ('owner', 'owner: authority and interaction'),
    ('work', 'work'), ('docs', 'documentation'), ('build', 'build: code')])

# ---------------------------------------------------------------- ledger map
# key: (file, heading) -> (disp, destination, reason, decided)
L = {}
def m(f, h, d, dest, why, dec):
    assert (f, h) not in L, (f, h)
    L[(f, h)] = (d, dest, why, dec)
S_ = 'standards/'
def s(f, h, *a): m(S_ + f, h, *a)
OPEN = 'Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed'

# architecture-and-design
s('architecture-and-design.md', '(opening)', 'M', '`planning.minimum-sufficiency`', 'Minimum sufficiency applied to design', 'O22')
s('architecture-and-design.md', 'Compose upstream behavior', 'K', '`planning.compose-existing`', 'Generalized from upstream workflows to any existing tool, library or module', 'O22')
# change-boundaries
cb = 'change-boundaries.md'
s(cb, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(cb, 'Choose the minimum sufficient result', 'K', '`planning.minimum-sufficiency`', 'Core planning judgment', 'O')
s(cb, 'Apply the rule where each decision is made', 'M', '`planning.minimum-sufficiency`', 'Where the procedure applies; the decisions that cite the rule now say this', 'O')
s(cb, 'Keep supporting work tied to the objective that needs it', 'M', '`planning.outcome-fidelity`', 'Merged with alignment and preserve-outcome', 'O')
s(cb, 'Keep proof tied to the decision it supports', 'M', '`planning.outcome-fidelity`', 'Merged with alignment and preserve-outcome', 'O')
s(cb, 'A sufficient change', 'K', '`planning.change-boundaries`', 'Core boundary judgment', 'O')
s(cb, 'Combine work that is too small', 'M', '`planning.change-boundaries`', '', 'O')
s(cb, 'Split work that is too large', 'M', '`planning.change-boundaries`', '', 'O')
s(cb, 'Decide whether a correction stays in this change', 'M', '`review.correction-routing`', '', 'O')
s(cb, 'Decide when a correction needs a new decision', 'M', '`review.correction-routing`', '', 'O')
s(cb, 'Change versus roadmap', 'M', '`planning.change-boundaries`', 'change-or-roadmap merged into change-boundaries', 'O')
# coding
s('coding.md', '(opening)', 'K', '`build.coding`', 'Shared coding judgment; missing from the first catalogue draft', 'O22')
# documentation-map
dm = 'documentation-map.md'
REF = 'Reference table, not a judgment: link it from `docs.one-owner`, or leave locations to each project?'
s(dm, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(dm, 'Project-owned documentation', 'J', '—', 'Reference table; locations are left to each project', 'O22')
s(dm, 'Choose a useful location under `docs/`', 'J', '—', 'Reference table; locations are left to each project', 'O22')
s(dm, 'OpenSpec and roadmap records', 'S', 'Information catalogue: Location of each artifact and record', 'The framework names where each record lives', 'O22')
s(dm, 'When a project needs its own map', 'J', 'project documentation', 'Project choice', 'P')
s(dm, 'Installed kit reference', 'J', '—', 'Reference table; locations are left to each project', 'O22')
# documentation
do = 'documentation.md'
D8 = 'Manage Documentation is out of scope for now (conversion-brief D8); no action designed yet'
s(do, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(do, 'Decide documentation responsibility', 'M', '`docs.one-owner`', '', 'O')
for h in ['Decide what knowledge needs durable documentation', 'Identify the audience and purpose',
          'Choose the documentation owner and location', 'Decide how affected consumers must change']:
    s(do, h, 'M', '`docs.one-owner`', 'Part of the responsibility decision', 'O')
s(do, 'Documentation requirements', 'K', '`docs.quality`', 'Writing quality, kept separate from `docs.one-owner` (organization and thin references)', 'O22')
for h in ['Keep documentation complete, accurate, and current', 'Make documentation effective for its reader',
          'Organize documentation and relationships']:
    s(do, h, 'M', '`docs.quality`', '', 'O22')
s(do, 'Keep reusable knowledge with one owner', 'K', '`docs.one-owner`', '', 'O')
s(do, 'Write procedures so they can be followed', 'M', '`docs.agent-instructions`', '', 'O')
s(do, 'Write agent instructions around decisions', 'K', '`docs.agent-instructions`', 'Also the shape of this framework\'s action cards', 'O')
s(do, 'Draft procedural and technical documents from the execution path', 'A', '`change.write` documentation decision; execution (planned)', 'No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal)', 'O22')
s(do, 'Preserve substantial drafts through delivery', 'A', '`change.write` Purpose', 'Documentation changes in the plan are fully drafted, so the executor does not write them', 'O20')
s(do, 'Plan, produce, and rewrite documentation', 'A', '`change.write` documentation decision; execution (planned)', 'No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal)', 'O22')
s(do, 'Record the Documentation Plan', 'T', 'change design template (Documentation Plan); presence checked by helper H2', 'Fixed section of the plan', 'O')
for h in ['Inspect the related-document set', 'Produce and rewrite the documentation', 'Verify and disposition the final result']:
    s(do, h, 'A', '`change.write` documentation decision; execution (planned)', 'No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal)', 'O22')
# external-advisory: all dropped
ea = 'external-advisory.md'
for f, h, lv in heads:
    if f == S_ + ea:
        s(ea, h, 'D', '—', 'External Advisory is dropped', 'B7')
# governed-routing
gr = 'governed-routing.md'
s(gr, 'Frame Decision Rules', 'S', 'see `templates/agents-block.md` rows', 'Pointer only', '-')
s(gr, 'Working mode guidance', 'S', 'see `templates/agents-block.md` rows', 'Pointer only', '-')
s(gr, 'Native and workflow ownership', 'X', '`osgk targets show` (admission facts); "facts never supply authority" merged into `owner.authority`', 'Target existence and entry compatibility become computed admission facts', 'P')
s(gr, 'Check duplication before creating a target', 'M', '`routing.target`; the scan itself is kit helper `target-creation-check`', 'Moved from planning.unique-meaning: it chooses the target', 'O22')
# harness-workspaces
hw = 'harness-workspaces.md'
s(hw, '(opening)', 'X', 'kit helper `paseo-workspace`', 'Placement checks are mechanical', 'O')
s(hw, 'Classify target placement', 'X', 'kit helper `paseo-workspace`; transition command (planned)', '', 'O')
s(hw, 'Isolated roadmap workspace', 'X', 'kit helper `paseo-workspace`; "strategy goes to a roadmap" is in `routing.target`', '', 'O')
s(hw, 'Paseo workspace provisioning', 'X', 'kit helper `paseo-workspace`', '', 'O')
s(hw, 'One project, one change workspace', 'X', 'kit helper `paseo-workspace`', '', 'O')
s(hw, 'Model roles', 'S', 'Profiles catalogue (Model)', 'model-profiles replaced by Profiles and routes', 'O')
s(hw, 'Configure and resolve a role', 'S', 'Profiles catalogue; kit helper `session-handoff profile` reads it', 'model-profiles replaced by Profiles and routes', 'O')
s(hw, 'Confirm the launch', 'X', 'kit helper `session-handoff` (`launch-approval` setting in config)', '', 'O')
s(hw, 'Bounded launch recovery', 'X', 'kit helper `session-handoff`', '', 'O')
s(hw, 'Owner-approved session launch', 'X', 'kit helper `session-handoff`', '', 'O')
s(hw, 'Work transitions inside a stage', 'K', '`work.delegation`; launch by kit helper `session-handoff start --work`', 'Delegation judgment; launch is mechanical', 'O')
s(hw, 'Workspace naming and duplicate primary records', 'X', 'kit helper `paseo-workspace`', '', 'O')
s(hw, 'Completion and retained workspaces', 'X', 'kit helpers `paseo-workspace`, `branch-cleanup`', '', 'O')
s(hw, 'Supported observations and limits', 'X', 'kit helper compatibility notes', 'Tool compatibility, not a rule', 'P')
# improvement-proposals
ip = 'improvement-proposals.md'
IDEAS = 'Ideas replace improvement packets (infrastructure requirements 3.2)'
s(ip, '(opening)', 'S', 'ideas workflow', IDEAS, 'O')
s(ip, 'Classify the proposal and likely owner', 'S', 'idea intent (kind proposed at meaning); repository choice merged into `routing.target`', IDEAS + '; feature/bug classes are not used', 'O22')
s(ip, 'Choose the repository before capture', 'M', '`routing.target`', 'Which repository owns the work is target judgment', 'P')
s(ip, 'Manual external capture handoff', 'D', '—', 'External Advisory is dropped', 'B7')
s(ip, 'Gather evidence and research proportionally', 'S', '`idea.research`; `research.sources-and-depth`', IDEAS, 'O')
s(ip, 'Use one active identity and topology', 'S', 'planning-record Location (`ideas/<slug>/`); kit helper `target-creation-check`', IDEAS, 'O')
s(ip, 'Protect sensitive information and keep packets proportional', 'D', '—', 'Not needed: the owner\'s repositories are all private', 'O22')
s(ip, 'Inspect relevant proposals and roadmaps', 'M', '`planning.unique-meaning`; the scan is `osgk targets list` (was H4)', 'Inventory mechanical, overlap judgment kept', 'O')
s(ip, 'Reconcile an enhanced or partly used packet', 'S', 'planning-record update entries (Current rewritten, History appended)', IDEAS, 'O22')
s(ip, 'Preserve advisory state and non-promotion', 'S', 'planning-record Definition ("provenance, not authority")', IDEAS, 'O22')
s(ip, 'Confirm and checkpoint a capture', 'S', '`idea.intent` Owner stop; transition command (planned)', IDEAS, 'O22')
s(ip, 'Verify fidelity and contain external effects', 'X', 'transition command (planned)', 'Reviewed-to-written comparison is mechanical', 'P')
for h in ['Adopt or disposition a packet intact', 'Disposition packets used in planning', 'Archive an intact packet', 'Close and verify the exact active source']:
    s(ip, h, 'T', 'planning-record disposition entry (became, absorbed); drift check by helper H5', IDEAS + '; nothing is moved or archived', 'O')
s(ip, 'Validate the result', 'X', 'transition command (planned)', '', 'P')
s(ip, 'Consumer responsibilities', 'S', 'action cards', 'Each action states its own responsibilities', 'O22')
# isolated-agent-profiles
ia = 'isolated-agent-profiles.md'
s(ia, '(opening)', 'S', 'Profiles catalogue', 'model-profiles replaced by Profiles and routes', 'O')
s(ia, 'Required semantic profiles', 'S', 'Profiles catalogue', 'model-profiles replaced by Profiles and routes', 'O')
s(ia, 'Select an isolated lifecycle reviewer', 'A', '`plan.review.stage1` decision (isolated or integrated)', 'Isolated vs integrated is an action decision', 'O')
s(ia, 'Optional complete-plan choice', 'A', '`plan.review.stage1` decision input', 'Owner\'s reviewer choice feeds that decision', 'P')
s(ia, 'Review configuration', 'A', '`plan.review.stage1` decision input', 'Owner\'s reviewer choice feeds that decision', 'P')
s(ia, 'Local reviewer profile', 'X', 'kit helper `session-handoff` (`pi-reviewer`)', '', 'O')
s(ia, 'Validate and record runtime truth', 'T', 'change-ledger plan-review entry (Reviewer)', '', 'O')
s(ia, 'Keep role-specific behavior with its owner', 'S', 'action cards', 'Each action owns its own behavior', 'O22')
# operations-and-handoffs
oh = 'operations-and-handoffs.md'
s(oh, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(oh, 'Keep durable records in their owning location', 'S', 'Information catalogue (Location, Write rules)', 'owning-location replaced by record Location and Write rules', 'O')
s(oh, 'Resolve overlap proportionally', 'K', '`planning.unique-meaning`; write-set comparison by helper H3', '', 'O')
s(oh, 'Check duplication before creating a target', 'M', '`routing.target`; the scan is kit helper `target-creation-check`', 'The creation check is mechanical; the overlap judgment stays', 'O')
s(oh, 'Qualified checkout route', 'X', 'kit helper `target-creation-check`', '', 'O')
s(oh, 'GitHub-only Improvement Capture route', 'D', '—', 'External Advisory is dropped', 'B7')
s(oh, 'Keep one governed Git lineage', 'X', 'kit helper `paseo-workspace`', 'owning-location going away', 'O')
s(oh, 'Preserve relied-upon checkpoints and correct with successors', 'X', 'transition command (planned: only adds commits); otherwise helper H15', '', 'O')
s(oh, 'Compose two changes without moving either lineage', 'M', '`planning.unique-meaning` (sequence or test together); the combined test is an option of helper H3', 'Follows the overlap check (L104)', 'O22')
s(oh, 'Publish, integrate, and close deliberately', 'X', 'kit helpers `github-repository-policy`, `integrate`, `branch-cleanup`', 'publish-deliberately mechanized', 'O')
s(oh, 'Select a repository publication policy', 'J', 'project config (publication policy setting)', 'The setting moves from AGENTS.md prose to config', 'O')
for h in ['Resolve one publishing destination', 'Integrate approved work directly', 'Publish reviewed roadmap-only work',
          'Integrate accepted change checkpoints', 'Clean integrated local state']:
    s(oh, h, 'X', 'kit helper `integrate`', '', 'O')
s(oh, 'Assess and clean integrated residue', 'X', 'kit helper `branch-cleanup`', '', 'O')
s(oh, 'Protect historical roadmap content in change integration', 'X', 'helper H16', '', 'O')
s(oh, 'Retain and report recovery state', 'X', 'kit helpers `integrate`, `branch-cleanup`; automatic status (planned)', '', 'O')
s(oh, 'Maintain historical containers explicitly', 'X', 'kit helper `branch-cleanup` (maintenance)', 'Separately invoked maintenance, not a lifecycle rule', 'P')
for h in ['External advisory work', 'Return an external advisory packet through an Issue', 'Read a complete advisory return Issue']:
    s(oh, h, 'D', '—', 'External Advisory is dropped', 'B7')
s(oh, 'Apply bounded completion whitespace checks', 'X', 'completion procedure (whitespace check)', 'Listed under "Left out on purpose"', 'O')
s(oh, 'Use structured OpenSpec diagnostics', 'X', 'kit helper `openspec-preflight`', '', 'O')
s(oh, 'Verify delta archive applicability', 'X', 'kit helper `openspec-archive-rehearsal`; helper H2', 'The reverse check stays judgment in review', 'O')
for h in ['Checkpoint one governed workflow run', 'Choose the checkpoint action',
          'Establish current publication evidence before amendment', 'Use the ordinary, inspectable Git procedure']:
    s(oh, h, 'X', 'transition command (planned)', 'Git checkpoint procedure', 'O')
s(oh, 'Hand off exact state between agents or environments', 'S', 'framework design: routes pass context through records (route Information)', 'context-from-repository survives only as a route design rule', 'O')
s(oh, 'Choose how the receiving agent can access the state', 'X', 'kit helpers `session-handoff`, `paseo-workspace`', '', 'O')
s(oh, 'Make a committed checkpoint remotely inspectable', 'X', 'helper H14', '', 'O')
s(oh, 'Receive an exact published checkpoint', 'X', 'helper H14', '', 'O')
s(oh, 'Report the handoff', 'S', 'route Information; automatic status (planned)', '', 'O')
# planning-and-exploration
pe = 'planning-and-exploration.md'
s(pe, '(opening)', 'S', 'action Informed by; OpenSpec skill composed', OPEN, 'O22')
s(pe, 'Apply research, evidence, and decision rules throughout Explore', 'S', '"OpenSpec skill composed" field; `research.*` and `evidence.*` rules', 'explore-stance dropped', 'O')
s(pe, 'Use upstream OpenSpec Explore', 'S', '"OpenSpec skill composed" field', 'explore-stance dropped', 'O')
s(pe, 'Compose read-only Explore for Deep and Adversarial review', 'A', '`plan.review.stage1`', 'Review method goes to the action cards', 'O')
s(pe, 'Confirm meaning before a durable write', 'K', '`planning.protected-meaning`', '', 'O')
s(pe, 'Add requirements for protected planning meaning', 'M', '`planning.protected-meaning`', '', 'O')
s(pe, 'Make planning artifacts understandable to their owner', 'M', '`planning.protected-meaning`', '', 'O')
s(pe, 'Complete a governed plan', 'X', 'helper H2 (plan readiness check); kit helper `openspec-preflight`', 'complete-plan becomes H2 plus the tasks template', 'O')
s(pe, 'Structure delivery tasks', 'T', 'change tasks template', 'complete-plan becomes H2 plus the tasks template', 'O')
s(pe, 'Preserve settled realization in delivery tasks', 'T', 'change tasks template; `change.write` D1', 'complete-plan becomes H2 plus the tasks template', 'O')
s(pe, 'Preserve the confirmed outcome through delivery', 'K', '`planning.outcome-fidelity`', 'Merged with alignment', 'O')
for h in ['Preserve the outcome of every change', 'When the user\'s workflow or burden matters',
          'Finish necessary work or route the discovery', 'Treat unexpected real-use problems as evidence']:
    s(pe, h, 'M', '`planning.outcome-fidelity`', '', 'O')
# recovery
rc = 'recovery.md'
s(rc, '(opening)', 'M', '`recovery.bounded`', 'States the rule\'s principle', 'O')
s(rc, 'Correct when the result is unchanged', 'M', '`recovery.bounded`', 'Not cited by the first draft; same rule', 'P')
s(rc, 'Give each retry a new reason', 'K', '`recovery.bounded`', '', 'O')
s(rc, 'Prefer fast loops', 'M', '`recovery.bounded`', 'Not cited by the first draft; same rule', 'P')
s(rc, 'Stop when correction stops working', 'M', '`recovery.bounded`', '', 'O')
s(rc, 'Limit retries where cost, time or effects are real', 'M', '`recovery.bounded`', 'A counter (H13) only if paid runs become common', 'O')
s(rc, 'Escalate anything else', 'M', '`recovery.bounded`', '', 'O')
s(rc, 'Plan recovery permissively', 'M', '`recovery.bounded`', 'Not cited by the first draft; same rule, applied when planning', 'P')
# research-and-decisions
rd = 'research-and-decisions.md'
s(rd, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(rd, 'Research proportionally', 'K', '`research.sources-and-depth`', 'Merged with project evidence', 'O')
s(rd, 'Develop credible choices from evidence', 'K', '`research.credible-choices`', '', 'O')
s(rd, 'Validate evidence relative to its claim', 'K', '`evidence.validate-relative-to-claim`', 'Shared evidence quality', 'O')
s(rd, 'Preserve exploratory and confirmatory meaning', 'K', '`evidence.exploratory-vs-confirmatory`', 'Shared evidence method', 'O')
s(rd, 'Stop evidence when the decision is resolved', 'M', '`research.sources-and-depth`', 'The owner\'s budget and stop condition already cover it', 'O22')
s(rd, 'Move a worthwhile experiment into readiness', 'K', '`evidence.experiments`', 'Experiments are controlled, not observational', 'O')
s(rd, 'Preserve research and evidence in the owning record', 'S', 'Information catalogue (research-record, planning-record)', 'The destination table is replaced by the records each route writes', 'O22')
s(rd, 'Consult project evidence when it can change the decision', 'M', '`research.sources-and-depth`', 'Which sources are authorized is project-owned', 'O')
# review-and-response
rr = 'review-and-response.md'
s(rr, '(opening)', 'A', 'plan.review actions; review entry merged into `routing.entry-action`', 'Review method goes to the action cards', 'P')
s(rr, 'Compose owner-operated external Stage 1 work', 'D', '—', 'External Advisory is dropped', 'B7')
s(rr, 'Key terms', 'A', 'plan.review actions', 'Review method goes to the action cards', 'O')
s(rr, 'Enter the owning review', 'M', '`routing.entry-action`; review admission evidence (routing table)', 'Owner feedback on a roadmap, plan or delivery enters Review Stage 2, as in the kit (owner, 2026-10-21)', 'O')
s(rr, 'Preflight — scope the review', 'A', '`plan.review.stage1`; facts by helper H12', 'Review method goes to the action cards', 'O')
s(rr, 'Classify the review scope and choose Stage 1', 'K', '`review.rigor`', 'Absorbs the placement assessment', 'O')
s(rr, 'Calibrate Roadmap and Plan Review rigor', 'M', '`review.rigor`', '', 'O')
s(rr, 'Freeze a contained packet', 'X', 'kit helper `session-handoff start --kind plan` or `change`', '', 'O')
s(rr, 'Stage 1 — inspect and challenge', 'A', '`plan.review.stage1`', 'Review method goes to the action cards', 'O')
s(rr, 'Apply Documentation according to the review target', 'A', '`plan.review.stage1`', 'Review method goes to the action cards', 'P')
s(rr, 'Preserve lifecycle review inputs and routes', 'A', '`plan.review.stage1`', 'Review method goes to the action cards', 'O')
s(rr, 'Stage 2 — assess, decide, and route', 'A', '`plan.review.stage2`', 'Review method goes to the action cards', 'O')
s(rr, 'Decide authority and route corrections', 'K', '`review.correction-routing`', '', 'O')
s(rr, 'Scope proof and acceptance to the target', 'M', '`review.rigor`', 'Coverage of earlier proof is part of review scope', 'P')
s(rr, 'Preserve workflow history', 'T', 'change-ledger (append-only)', 'review.record-items becomes change-ledger entries', 'O')
s(rr, 'Record review items and decisions', 'T', 'change-ledger finding and plan-review templates', 'review.record-items becomes change-ledger entries', 'O')
s(rr, 'Reconstruct an evidence trace without creating another record format', 'X', 'helper H9 (ledger query)', 'One ledger makes the trace a query', 'P')
s(rr, 'Limit repeated correction and review', 'A', 'review actions parameter: 3 rounds, counted across sessions (under `recovery.bounded`)', '', 'O')
# roadmaps
rm = 'roadmaps.md'
s(rm, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(rm, 'Approve the complete conditional journey', 'M', '`roadmap.sequencing`; residue inventory by kit helper `branch-cleanup`', '', 'O')
s(rm, 'Choose a roadmap', 'M', '`planning.change-boundaries`', 'Same judgment as change versus roadmap', 'P')
s(rm, 'Define bounded items', 'K', '`roadmap.sequencing`', 'bounded-items renamed sequencing', 'O')
s(rm, 'Sequence real dependencies', 'M', '`roadmap.sequencing`', '', 'O')
s(rm, 'Preserve important reasoning', 'A', '`roadmap.write` (support brief decision)', 'A decision of the roadmap action', 'P')
s(rm, 'Read current published strategy', 'X', '`osgk targets` (was H7); commit recorded in the intent entry', 'Reading at the verified remote default is mechanical', 'P')
s(rm, 'Own and preserve roadmap files', 'T', 'roadmap artifact (Location, Write rules)', '', 'P')
s(rm, 'Archive one roadmap collection intact', 'X', 'roadmap archive procedure (helper not yet listed)', '', 'P')
s(rm, 'Move from an item to a change', 'K', '`roadmap.relationship`', '', 'O')
s(rm, 'When a roadmap item may start and what happens to the next item', 'M', '`roadmap.relationship`', '', 'O')
s(rm, 'Develop strategy separately', 'M', '`routing.target`', 'develop-separately folded into routing.target', 'O')
s(rm, 'Reconcile completion once', 'M', '`roadmap.relationship`', 'Already a source of the framework rule', 'O')
s(rm, 'Decide whether a review response changes the roadmap', 'M', '`routing.target`', 'develop-separately folded into routing.target', 'O')
# testing-and-evidence
te = 'testing-and-evidence.md'
s(te, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(te, 'Choose evidence by risk', 'K', '`verification.by-risk`', '', 'O')
s(te, 'Select the least elaborate faithful method', 'K', '`evidence.least-elaborate-method`', 'Shared evidence method', 'O')
s(te, 'Reset proof work when it stops advancing the parent decision', 'M', '`evidence.least-elaborate-method`', 'Same method decision, revisited', 'P')
s(te, 'Keep tests and verification proportionate over time', 'K', '`verification.proportionate-tests`', '', 'O')
for h in ['Choose verification that earns its cost', 'Keep expensive groups of tests only when justified',
          'Run broader checks only when needed', 'Keep fixtures and exact-text checks focused']:
    s(te, h, 'M', '`verification.proportionate-tests`', '', 'O')
s(te, 'Maintain useful project testing guidance', 'J', 'project testing guidance (`docs/testing.md`)', '', 'O')
s(te, 'Automated checks', 'M', '`verification.by-risk`', 'Not cited by the first draft', 'P')
s(te, 'Fixtures', 'M', '`verification.proportionate-tests`', 'Not cited by the first draft', 'P')
s(te, 'Prepare a worthwhile experiment', 'M', '`evidence.experiments`', '', 'O')
s(te, '1. Decide what must be checked', 'M', '`evidence.experiments`', '', 'O')
s(te, '2. Check the setup with answers defined in advance', 'M', '`evidence.experiments`', '', 'O')
s(te, '3. Freeze the setup, then run one generation', 'X', 'helper H11 (experiment run record); freezing judgment in `evidence.experiments`', '', 'O')
s(te, '4. Keep diagnostics useful and safe', 'X', 'helper H11', '', 'P')
s(te, '5. Recover only within approved limits', 'M', '`recovery.bounded`', 'Experiment recovery follows the recovery rule', 'O')
s(te, 'Reuse earlier governed evidence truthfully', 'K', '`evidence.reuse-truthfully`; lookup by helper H9', '', 'O')
s(te, 'Observable evidence and completion', 'K', '`verification.observable-completion`', '', 'O')
# workflow-rules
wr = 'workflow-rules.md'
s(wr, '(opening)', 'S', 'action Informed by', OPEN, 'O22')
s(wr, 'Declare the complete state before mutation', 'S', 'automatic status (planned); kit helper `paseo-workspace --verify-session`', 'declare-state replaced by automatic status', 'O')
s(wr, 'Continuation reminder', 'M', '`owner.continue-or-stop`', '', 'O')
s(wr, 'Continue or stop', 'K', '`owner.continue-or-stop`; part merged into `owner.requests`', '', 'O')
s(wr, 'Recover proportionately', 'M', '`recovery.bounded`', 'Summary of the recovery standard', 'O')
s(wr, 'Handoff and final footer', 'S', 'automatic status (planned)', 'declare-state replaced by automatic status', 'O')
s(wr, 'Apply exact owner overrides', 'K', '`owner.authority`', '', 'O')
s(wr, 'Clear communication', 'K', '`owner.clear-communication`', '', 'O')
s(wr, 'Use shared standards', 'S', 'action Informed by', 'Actions name the rules they use', 'O22')
# agents-block template
ab = 'templates/agents-block.md'
m(ab, 'OpenSpec Governance Kit', 'S', 'a short generated AGENTS.md section for the rules that must always be loaded (e.g. `owner.authority`, `owner.continue-or-stop`); automatic status (planned); kit helper `session-handoff`', 'A link does not load its content, so always-needed rules stay in a short section loaded every session', 'O22')
m(ab, 'Control return and footer', 'S', 'automatic status (planned)', 'declare-state replaced by automatic status', 'O')
m(ab, 'Frame Decision Rules', 'S', 'see its subsections', 'Heading only', '-')
m(ab, 'Working mode', 'K', '`routing.working-mode`', '', 'O')
m(ab, 'GOVERNED frame', 'S', 'see its subsections', 'Heading and one sentence', '-')
m(ab, 'Target', 'K', '`routing.target`', '', 'O')
m(ab, 'Authorized entry', 'K', '`routing.entry-action`', '', 'O')
m(ab, 'Entry routes', 'S', 'Admission field on each action (`docs/routing-table-draft.md`)', 'Owner: route by the repository evidence that admits each action; enter the latest admitted', 'O')
m(ab, 'Authority provenance', 'M', '`owner.authority`; approval in each entry header', 'Facts are not authority; the approval an entry rests on is in its header', 'P')
m(ab, 'Submission', 'X', 'kit helper `governance-confirm-frame`', 'Pending the frame\'s future once actions carry admission', 'P')
m(ab, 'Working mode guidance', 'M', '`routing.working-mode`', '', 'O')
m(ab, 'GOVERNED working mode', 'M', '`routing.entry-action`', '"Resume the actual workflow" is the latest admitted action', 'P')
for h in ['OPERATE working mode', 'DIRECT working mode', 'READ-ONLY working mode']:
    m(ab, h, 'M', '`routing.working-mode`', '', 'O')

# level-4 subsections
for h in ['Resolve project membership', 'Select the provisioning route', 'Run and verify the transition', 'Return a manual continuation']:
    s(hw, h, 'X', 'kit helper `paseo-workspace`', 'Part of workspace provisioning', 'O')
for h in ['Supported same-environment or session transfer', 'Shared local repository or workspace']:
    s(oh, h, 'X', 'kit helpers `session-handoff`, `paseo-workspace`', '', 'O')
s(oh, 'Different machine or environment without access', 'X', 'helper H14', '', 'O')
for h in ['For a planning target', 'For a delivered target', 'Keep lifecycle review in its role']:
    s(rr, h, 'A', '`plan.review.stage1` (and the change review action)', 'Review method goes to the action cards', 'P')
for h in ['Connect the owning records', 'Choose the proportional form']:
    s(rr, h, 'X', 'helper H9 (ledger query)', 'One ledger makes the trace a query', 'P')
s(rr, 'Bound causal interpretation', 'M', '`evidence.validate-relative-to-claim`', 'A plausible cause is not evidence; same evidence-quality judgment', 'P')

# ---------------------------------------------------------------- checks
rows = []
missing = []
for f, h, lv in heads:
    if (f, h) in L:
        rows.append((f, h, lv) + L[(f, h)])
    else:
        missing.append((f, h))
extra = [k for k in L if k not in {(f, h) for f, h, _ in heads}]
# opening rows with empty preamble are allowed to be missing
allowed = {('standards/governed-routing.md', '(opening)'), ('templates/agents-block.md', '(opening)')}
missing = [x for x in missing if x not in allowed]
if missing or extra:
    print('MISSING', missing); print('EXTRA', extra); sys.exit(1)

# every rule must have a K row and only reference catalogue ids
sources = defaultdict(list); kept = defaultdict(int)
for f, h, lv, d, dest, why, dec in rows:
    for rid in re.findall(r'`([a-z]+\.[a-z-]+)`', dest):
        if rid.split('.')[0] in TOPICS and rid in R and d in 'KM':
            sources[rid].append((f, h)); kept[rid] += d == 'K'
        elif rid.split('.')[0] in TOPICS and d in 'KM' and rid not in R:
            print('UNKNOWN RULE', rid, f, h); sys.exit(1)
bad = [i for i in R if kept[i] != 1]
if bad:
    print('RULES WITHOUT EXACTLY ONE KEPT ROW', [(i, kept[i]) for i in bad]); sys.exit(1)

def link(f, h):
    base = f.split('/')[-1]
    s = base if h == '(opening)' else '%s#%s' % (base, h)
    return '`` %s ``' % s if '`' in s else '`%s`' % s

# ---------------------------------------------------------------- ledger out
out = ['# Rules ledger: kit sections → framework', '',
       'Kit `%s`, read at commit `%s`: every section of `.openspec-kit/standards/` (18 files) and of'
       ' `.openspec-kit/templates/agents-block.md`, in file order. See `README.md` for the columns and'
       ' the disposition values. Generated from one mapping with the revised rule catalogue'
       ' (`docs/rule-catalogue-draft.md`), so the two cannot disagree.' % ('openspec-governance-kit', KIT), '']
counts = defaultdict(int); decs = defaultdict(int)
cur = None; n = 0
for f, h, lv, d, dest, why, dec in rows:
    if f != cur:
        cur = f
        out += ['', '## `%s`' % f, '', '| Row | Source | Disposition | Destination | Reason | Decided |', '|---|---|---|---|---|---|']
    n += 1; counts[DISP[d]] += 1; decs[DEC[dec]] += 1
    ind = '' if lv <= 2 else '↳ ' * (lv - 2)
    out.append('| L%d | %s%s | %s | %s | %s | %s |' % (n, ind, link(f, h), DISP[d], dest, why or '', DEC[dec]))
summary = ['## Counts', '', '| Disposition | Rows |', '|---|---|']
summary += ['| %s | %d |' % (k, counts[k]) for k in DISP.values() if counts[k]]
summary += ['| **total** | **%d** |' % n, '', '| Decided | Rows |', '|---|---|']
summary += ['| %s | %d |' % (k, v) for k, v in sorted(decs.items(), key=lambda x: -x[1])]
# mapping of earlier names
fw = [('protected-meaning', 'planning.protected-meaning'), ('minimum-sufficiency', 'planning.minimum-sufficiency'),
      ('proportionality', 'research.sources-and-depth'), ('evidence', 'research.sources-and-depth, research.credible-choices, evidence.validate-relative-to-claim, verification.by-risk'),
      ('strategic-delegation', 'work.delegation'), ('alignment', 'planning.outcome-fidelity'),
      ('change-boundaries', 'planning.change-boundaries'), ('unique-meaning', 'planning.unique-meaning'),
      ('governance-routing', 'routing.working-mode, routing.target, routing.entry-action'), ('bounded.recovery', 'recovery.bounded'),
      ('roadmap-relationship', 'roadmap.relationship'), ('minimize-owner-interaction', 'owner.requests')]
cand = [('explore-stance', 'dropped: "OpenSpec skill composed" field'), ('confirm-before-durable-write', 'planning.protected-meaning'),
        ('explain-protected-meaning', 'planning.protected-meaning'), ('minimum-sufficiency', 'planning.minimum-sufficiency'),
        ('sufficient-change', 'planning.change-boundaries'), ('supporting-work-tied-to-objective', 'planning.outcome-fidelity'),
        ('change-versus-roadmap', 'planning.change-boundaries'), ('read-current-strategy', 'mechanized: `osgk targets` (was H7, mechanics candidate R273)'),
        ('roadmap-item-to-change', 'roadmap.relationship'), ('inspect-packets-and-roadmaps', 'planning.unique-meaning + `osgk targets list`'),
        ('packets-are-advisory', 'superseded: planning-record is provenance, not authority'), ('disposition-used-packets', 'planning-record disposition entry'),
        ('check-duplication', 'planning.unique-meaning + kit helper `target-creation-check`'), ('resolve-overlap', 'planning.unique-meaning + helper H3'),
        ('develop-credible-alternatives', 'research.credible-choices'), ('preserve-confirmed-outcome', 'planning.outcome-fidelity')]
ext = [('rule.authority', 'owner.authority; routing.working-mode (part)'), ('rule.context-handoff', 'superseded: route design rule'),
       ('rule.continue-or-stop', 'owner.continue-or-stop'), ('rule.correction-routing', 'review.correction-routing'),
       ('rule.delegation', 'work.delegation'), ('rule.documentation', 'docs.one-owner, docs.quality'),
       ('rule.duplication-and-overlap', 'planning.unique-meaning'), ('rule.evidence', 'evidence.least-elaborate-method, evidence.reuse-truthfully, verification.*'),
       ('rule.experiments', 'evidence.experiments'), ('rule.git-lineage', 'mechanized: kit helper `paseo-workspace`, transition command'),
       ('rule.intake-and-tracking', 'superseded: every governed target starts as an idea'), ('rule.integration-publication', 'mechanized: kit helpers; policy in project config'),
       ('rule.minimum-sufficiency', 'planning.minimum-sufficiency'), ('rule.model-profiles-and-escalation', 'superseded: Profiles catalogue and routes'),
       ('rule.owner-requests', 'owner.requests'), ('rule.recovery', 'recovery.bounded'), ('rule.research', 'research.*, evidence.validate-relative-to-claim, evidence.exploratory-vs-confirmatory'),
       ('rule.review-method', 'moved to action: plan.review cards; round limit to the review parameter'), ('rule.review-placement', 'review.rigor'),
       ('rule.roadmap-items', 'roadmap.relationship, roadmap.sequencing'), ('rule.state-declaration', 'superseded: automatic status'), ('rule.writing', 'owner.clear-communication')]
names = ['', '## Earlier names', '',
         'Where each earlier rule name went. The kit-section rows above are the authority; these tables only translate names.', '',
         '### `framework.md` Rules (current)', '', '| Current id | Becomes |', '|---|---|']
names += ['| `%s` | %s |' % a for a in fw]
names += ['', '### Change Initiate rule candidates (`conversion/change-initiate/rule-candidates.md`)', '', '| Candidate | Becomes |', '|---|---|']
names += ['| `rule.%s` | %s |' % a for a in cand]
names += ['', '### Extracted rules (`rules/`, kit `03251620`)', '', '| File | Becomes |', '|---|---|']
names += ['| `rules/%s.md` | %s |' % a for a in ext]
# ---------------------------------------------------------------- later sources
LATER = [
    ('One set of principles, plus an agent overlay', 'merged into rule', '`docs.one-owner`, `docs.quality`, `docs.agent-instructions` (kit maintenance only)', ''),
    ('Plan the affected documents as a family', 'merged into rule', '`docs.one-owner`; `change.write` documentation decision (upcoming D1)', 'Plan only the affected documents'),
    ('Planning drafts settled wording', 'merged into rule', '`docs.one-owner`; `change.write` decision and tasks-template Documentation section (upcoming D1, D2)', 'Threshold: policy, user promise, multi-step procedure, major restructuring'),
    ('Placement: no narration in user documents; instructions where loaded', 'merged into rule', '`docs.quality`, `docs.agent-instructions`', ''),
    ('Enforcement in delivery, tests and review', 'moved to action', '`verification.proportionate-tests`; Execute and Review criteria (upcoming D5)', 'Tests protect links and needed context, never copied text'),
    ("Clean up the kit's own shared instructions", 'superseded', 'skill generator (upcoming E5)', 'Instructions are generated from the framework; research lessons go to the generator'),
    ('Retire the standalone documentation skill', 'superseded', 'no documentation action', 'Owner decision 2026-10-22'),
]
out += ['', '## Later sources', '',
        'Proposals newer than the kit baseline. `improvements/features/documentation-family-authoring-in-planning/improvement.md` (kit, 2026-10-15/16; advisory, left unchanged in the kit).', '',
        '| Row | Part | Disposition | Destination | Reason | Decided |', '|---|---|---|---|---|---|']
for i, (h, d, dest, why) in enumerate(LATER, 1):
    out.append('| P' + str(i) + ' | ' + ' | '.join([h, d, dest, why, 'owner 2026-10-22']) + ' |')
open(os.path.join(HERE, 'rules-ledger.md'), 'w').write('\n'.join(out[:3] + [''] + summary + out[3:] + names) + '\n')

# ---------------------------------------------------------------- catalogue out
def refs(old):
    d, w, v = set(), set(), set()
    for o in old:
        r = refs_old[o]
        d |= set(r['direct']); w |= set(r['whole']); v |= set(r['via'])
    w -= d
    short = lambda x: sorted(re.sub(r'^osgk-(change-)?', '', s).replace('roadmap-develop', 'roadmap').replace('improvement-capture', 'capture').replace('manage-documentation', 'docs').replace('same-context-rewrite', 'rewrite') for s in x)
    f = lambda x: ', '.join(short(x)) or '—'
    return f(d), f(w), ', '.join(sorted(v)) or '—'

c = ['# Rule catalogue, revised (for the owner\'s review)', '',
     'Draft by the agent, 2026-10-21; revised the same day with the merges and renames the owner agreed.'
     ' Imported into `framework.md` on 2026-10-21 and revised 2026-10-22.', '',
     'Built only from existing shared rules (kit standards at `%s`). Briefs summarize the linked sections;'
     ' they are not new rules. Every kit section is accounted for in `provenance/rules-ledger.md`; the'
     ' kit sources below are the ledger rows marked "kept as rule" (listed first) or "merged into rule".' % KIT, '',
     '**Status**: `owner 2026-10-21` means the rule is in the draft or the recommendations the owner agreed;'
     ' `proposed` means it is new in this revision and needs the owner\'s yes.', '',
     'Ids are `topic.name`. **Now** is the current `framework.md` rule it replaces. **Extracted** is the earlier `rules/` file or Change Initiate candidate.', '',
     '%d rules in %d topics.' % (len(R), len(TOPICS))]
for t, title in TOPICS.items():
    ids = [i for i in R if i.startswith(t + '.')]
    if not ids: continue
    c += ['', '## %s' % title, '', '| Id | Brief | Kit source | Now | Extracted | Status |', '|---|---|---|---|---|---|']
    for i in ids:
        r = R[i]
        src = sorted(sources[i], key=lambda k: L[k][0] != 'K')
        c.append('| `%s` | %s | %s | %s | %s | %s |' % (i, r['brief'], ' · '.join(link(*k) for k in src), r['now'], r['ext'], DEC[r['status']]))
c += ['', '## What no longer is a rule', '',
      'Each of these has a ledger row naming where it went.', '',
      '| Earlier draft id | Where it went |', '|---|---|',
      '| `planning.change-or-roadmap` | merged into `planning.change-boundaries` |',
      '| `planning.explore-stance` | the action\'s "OpenSpec skill composed" field |',
      '| `planning.complete-plan` | helper H2 (plan readiness check) and the tasks template |',
      '| `planning.alignment`, `planning.preserve-outcome` | merged into `planning.outcome-fidelity` |',
      '| `targets.inspect-proposals` | `osgk targets list` (was H4); the judgment is in `planning.unique-meaning` |',
      '| `targets.routing` | split into `routing.working-mode`, `routing.target`, `routing.entry-action` |',
      '| `roadmap.read-current-strategy` | mechanized: `osgk targets` (was H7) |',
      '| `roadmap.develop-separately` | merged into `routing.target` |',
      '| `research.owning-record` | the Information catalogue: the records each route writes |',
      '| `review.method` | the plan review action cards |',
      '| `review.record-items` | change-ledger entry templates |',
      '| `review.limit-repetition` | a review action parameter (3 rounds) under `recovery.bounded` |',
      '| `work.model-profiles` | the Profiles catalogue and routes |',
      '| `work.declare-state` | automatic status (planned) |',
      '| `work.context-from-repository` | a route design rule: routes pass context through records |',
      '| `work.owning-location` | record Location and Write rules |',
      '| `work.publish-deliberately` | kit helpers; the policy setting moves to project config |',
      '| `work.tracked-intake` | every governed target starts as an idea |']
c += ['', '## Who references each rule today', '',
      'From the kit at `%s`: links in each `osgk-*` skill and the `AGENTS.md` block, computed for the'
      ' first draft and combined here for merged rules, so read it as approximate. "Whole standard" means'
      ' the skill links the standard file without a section. Not computed for the rules new in this revision.' % KIT, '',
      '| Id | Skills linking the section | Skills linking only the whole standard | Other standards citing it |', '|---|---|---|---|']
for i, r in R.items():
    if r['old']:
        c.append('| `%s` | %s | %s | %s |' % ((i,) + refs(r['old'])))
c += ['', '## Questions for the owner', '',
      '1. **Pending ledger row**: composing two changes (drop as a rule, or a future helper?).']
open(os.path.join(ROOT, 'docs', 'rule-catalogue-draft.md'), 'w').write('\n'.join(c) + '\n')
print('rows', n, dict(counts)); print('decided', dict(decs)); print('rules', len(R))
