import { execFileSync } from 'node:child_process';
import { existsSync, realpathSync } from 'node:fs';
import { realpath } from 'node:fs/promises';
import { mkdtemp, writeFile, rm, readFile as readText } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { inspectGitCheckout, inspectRegisteredWorktrees, parseProjectInventory, parseWorkspaceInventory,
  resolveProjectWorkspace, resolvePaseoLauncher } from '../governed-workspace.mjs';
import { handoffResult } from './index.mjs';

import { checkAdmission, reportsAdmission } from './admission.mjs';
import { launchSession, kindForEntry } from './launch.mjs';
import { loadProfiles, rolePair, selectPair } from './profiles.mjs';

const ENTRIES = new Set(['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-update', 'osgk-change-execute', 'osgk-change-review',
  'osgk-change-complete']);
/** Entries that govern a roadmap or improvement target, not a change; each launches into the default workspace. */
const NON_CHANGE_ENTRIES = { 'osgk-improvement-capture': 'improvement', 'osgk-roadmap-develop': 'roadmap' };
const TARGET_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FRESH_PLANNER = new Set(['owner-request', 'effectively-new']);
/** Reasons a start may be rerun with: the return's own fallback reasons, then those of a queued return's waiter. */
const RETURN_FALLBACK_REASONS = new Set(['planner-not-found', 'planner-ambiguous', 'planner-busy', 'planner-lookup-failed', 'planner-provider-mismatch',
  'planner-wrong-worktree', 'planner-is-sender', 'planner-wait-timeout', 'planner-wait-failed', 'planner-recheck-failed']);
const ENTRY_ROLE = { 'osgk-change-initiate': 'planner', 'osgk-plan-review': 'planner', 'osgk-change-update': 'planner', 'osgk-change-review': 'planner', 'osgk-change-execute': 'executor' };
/** `"<words>"` plus the optional note, the one approval form every packet header uses. */
const approvalText = (approval, setting, escalationApproval) => (approval?.ownerWords
  ? `${JSON.stringify(approval.ownerWords)}${approval.note ? ` (${approval.note})` : ''}`
  : `no launch approval needed under ${setting}${escalationApproval ? `; escalation approval ${JSON.stringify(escalationApproval)}` : ''}${approval?.note ? ` (agent note: ${approval.note})` : ''}`);
export const roleLabels = (change, role) => [`osgk-change=${change}`, `osgk-role=${role}`];
const WORK_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
/** Labels of a project-chosen work identity; never `osgk-change`, so change routes cannot see these sessions. */
export const workLabels = (id, role) => [`osgk-work=${id}`, `osgk-role=${role}`];
/** The planner registration of a work identity. The id is in the key because Paseo replaces a label with the same key, so one session can plan several ids. */
export const workPlannerLabel = id => `osgk-work-planner-${id}=yes`;

/** The calling session's own identity, from its environment; null when no readable session file is known. */
export function readSourceSession(env = process.env) {
  try {
    const context = JSON.parse(env.OSGK_PI_ACTION_CONTEXT ?? '');
    if (typeof context.sessionFile !== 'string' || !existsSync(context.sessionFile)) return null;
    return { paseoAgentId: env.PASEO_AGENT_ID ?? null, piSessionId: context.sessionId ?? null, sessionFile: context.sessionFile };
  } catch { return null; }
}

/** The whole lifecycle packet: approval header, one routing line, Initiate's source-session reference, owner feedback verbatim, and the agents to close. */
export function composeLifecyclePacket({ approval, setting, escalationApproval, change, entry, branch, checkpoint, workspaceId, provider = 'pi', model, thinking,
  sourceSession, feedback, selection, closeAgents = [], returning = false }) {
  const identity = `for change ${change} (submit --target ${change}) / ${entry} at ${branch}@${checkpoint}`;
  const parts = [returning
    ? `Return approval: ${approvalText(approval, setting, escalationApproval)}, ${identity}.\nThis is a return to this change's planner session, not a new session. This approval covers this handoff only. Verify your placement matches, then run your own Governance checks; if anything disagrees, ask the owner.`
    : `Launch approval: ${approvalText(approval, setting, escalationApproval)}, ${identity} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.`,
    `Invoke the ${entry} skill (.agents/skills/${entry}/SKILL.md) for target ${change}.`];
  if (selection) parts[0] += `\nSelection: ${selection.source}; role ${selection.role ?? 'none'}; tier ${selection.tier ?? 'default'}.`;
  if (sourceSession) {
    parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}. The owner's confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session.`);
  }
  if (feedback) parts.push(`## Owner feedback\n\n${feedback}`);
  if (closeAgents.length) {
    const lines = closeAgents.map(({ id, role }) => `- Paseo agent ${id} (this change's ${role}, an older session): \`node .openspec-kit/bin/session-handoff.mjs close-source --agent ${id}\``);
    parts.push(`## Source session close\n\nAfter your placement check passes, run each command once and report its result; a refusal does not stop your workflow.\n${lines.join('\n')}`);
  }
  return parts.join('\n\n');
}

/** A non-change session: approval header, target and entry, the primary checkout it runs in, and the source session. */
export function composeNonChangePacket({ approval, setting, escalationApproval, kind, target, entry, branch, checkpoint, workspaceId, provider = 'pi', model, thinking,
  sourceSession, selection }) {
  const parts = [`Launch approval: ${approvalText(approval, setting, escalationApproval)}, for ${kind} ${target} (submit --target ${target}) / ${entry} at ${branch ?? 'the default branch'}@${checkpoint ?? 'the primary checkout head'} in workspace ${workspaceId ?? 'the default workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.`,
    `Invoke the ${entry} skill (.agents/skills/${entry}/SKILL.md) for target ${target}.`];
  if (selection) parts[0] += `\nSelection: ${selection.source}; role ${selection.role ?? 'none'}; tier ${selection.tier ?? 'default'}.`;
  if (sourceSession) parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}. ${entry === 'osgk-change-initiate'
    ? "The owner's confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session."
    : "The owner's request and the discovery behind it are in that session."}`);
  return parts.join('\n\n');
}

/** The repository default branch from origin/HEAD; when unset, record it once with `git remote set-head origin --auto` and read it again. */
export function defaultBranchOf(root) {
  const read = () => execFileSync('git', ['-C', root, 'symbolic-ref', '--quiet', '--short', 'refs/remotes/origin/HEAD'], { encoding: 'utf8' }).trim().replace(/^origin\//u, '') || null;
  try { return read(); } catch { /* unset: ask the remote once */ }
  try { execFileSync('git', ['-C', root, 'remote', 'set-head', 'origin', '--auto'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 30_000 }); return read(); }
  catch { return null; }
}
const SET_HEAD_FIX = 'git remote set-head origin --auto';

export const expandHome = path => (typeof path === 'string' && path.startsWith('~/') ? join(homedir(), path.slice(2)) : path);
export const sameDirectory = async (a, b) => { try { return await realpath(expandHome(a)) === await realpath(b); } catch { return false; } };

/** The real path of a directory's Git common directory; null when it is not readable as a checkout. `--git-common-dir` works on every Git version. */
export function defaultGitCommonDir(dir) {
  try {
    const out = execFileSync('git', ['-C', dir, 'rev-parse', '--git-common-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 10_000 }).trim();
    return out ? realpathSync(resolve(dir, out)) : null;
  } catch { return null; }
}
/** Both directories resolve to the same Git common directory; any error means not the same repository. */
export function sameRepository(a, b, gitCommonDir = defaultGitCommonDir) {
  try {
    const first = gitCommonDir(expandHome(a));
    return Boolean(first) && first === gitCommonDir(expandHome(b));
  } catch { return false; }
}

/** Label-filtered listing: the IDs of agents carrying every label in the list. Membership is proven only here, since inspect shows no labels. */
async function listLabelled(run, labels) {
  const listed = JSON.parse(await run(['ls', '--all', '--json', ...labels.flatMap(pair => ['--label', pair])]));
  if (!Array.isArray(listed)) throw new Error('invalid-session-inventory');
  return listed.map(entry => entry?.id).filter(id => typeof id === 'string' && id);
}
const labelledIds = (run, change, role) => listLabelled(run, roleLabels(change, role));

/** Every non-archived agent carrying all these labels, as inspected. Callers classify its cwd. */
export async function findLabelledAgents(run, labels) {
  const found = [];
  for (const id of await listLabelled(run, labels)) {
    const observed = JSON.parse(await run(['inspect', id, '--json']));
    if (observed?.Id === id && observed.Archived === false) found.push({ id, cwd: observed.Cwd, provider: observed.Provider, status: observed.Status });
  }
  return found;
}

/** Every live planner registered for this work id (either label style, an agent with both counted once) whose cwd is in the same Git repository as `repositoryCwd`. */
export async function findWorkPlanners(run, id, repositoryCwd, gitCommonDir = defaultGitCommonDir) {
  const byId = new Map();
  for (const labels of [[workPlannerLabel(id)], workLabels(id, 'planner')]) {
    for (const agent of await findLabelledAgents(run, labels)) byId.set(agent.id, agent);
  }
  return [...byId.values()].filter(agent => sameRepository(agent.cwd, repositoryCwd, gitCommonDir));
}

/** Every non-archived agent with this change's role label, as inspected. */
export const findRoleAgents = (run, change, role) => findLabelledAgents(run, roleLabels(change, role));

/** Start the detached waiter of a queued return; the module loads only when a planner is busy. */
const startWaiter = (details, env) => import('./deferred-return.mjs').then(module => module.startDeferredReturn({ ...details, env }));

/**
 * Send the packet to the one idle `pi` planner `find` returns; a busy one gets the packet from one detached waiter (`queued`).
 * Otherwise `{ fallback: <reason> }`. Sends once, never retries.
 * With `cwd`, the planner must also run in exactly that worktree (the change route); the work route filters by repository inside `find`.
 * `recheck` and `fallback` are the plain-data specs the waiter rebuilds its lookup and failure path from; `defer` starts it (injectable).
 */
export async function deliverToPlanner({ run, find, cwd, approval, launchApproval, packet, env = process.env, defer, recheck, fallback = null }) {
  let planners;
  try { planners = await find(); }
  catch { return { fallback: 'planner-lookup-failed' }; }
  if (planners.length === 0) return { fallback: 'planner-not-found' };
  if (planners.length > 1) return { fallback: 'planner-ambiguous' };
  const [planner] = planners;
  if (planner.provider !== 'pi') return { fallback: 'planner-provider-mismatch' };
  if (cwd && !await sameDirectory(planner.cwd, cwd)) return { fallback: 'planner-wrong-worktree' };
  if (env.PASEO_AGENT_ID && planner.id === env.PASEO_AGENT_ID) return { fallback: 'planner-is-sender' };
  if ((await launchApproval()) === 'always-ask' && !approval?.ownerWords) {
    return { status: 'refused', reason: 'launch-confirmation-required', plannerId: planner.id };
  }
  if (planner.status !== 'idle') {
    try {
      const { resultFile, pid } = await (defer ?? (details => startWaiter(details, env)))({ plannerId: planner.id, packet, recheck, fallback });
      return { status: 'queued', reason: 'planner-busy-delivery-queued', sessionId: planner.id, resultFile, waiterPid: pid };
    } catch { return { fallback: 'planner-busy' }; }
  }
  try { await sendPacket(run, planner.id, packet); }
  catch { return { status: 'ambiguous', reason: 'return-send-failed-no-retry', sessionId: planner.id }; }
  return { status: 'returned', reason: 'packet-delivered-to-planner', sessionId: planner.id };
}

/** A closable agent is a live labelled executor or planner of this change running in this change's worktree; returns its role. Any doubt is null. */
async function closableRole(observed, change, cwd, run) {
  try {
    if (observed.Archived !== false || typeof observed.Cwd !== 'string' || !await sameDirectory(observed.Cwd, cwd)) return null;
    for (const role of ['executor', 'planner']) if ((await labelledIds(run, change, role)).includes(observed.Id)) return role;
    return null;
  } catch { return null; }
}

/** A work session: header, the task under its truthful heading, and the source session. A named workspace is described by its own identity. */
export function composeWorkPacket({ approval, change, branch, checkpoint, workspaceId, provider = 'pi', model, thinking, sourceSession, task, taskSource = 'agent', workspaceTarget: target }) {
  const where = target
    ? `in workspace ${target.workspaceId ?? workspaceId} at ${target.cwd}${target.git ? `, repository ${target.git.repository} on ${target.git.branch}@${target.git.commit}` : ''}`
    : `for change ${change} at ${branch}@${checkpoint} in workspace ${workspaceId ?? 'the change workspace'}`;
  const heading = taskSource === 'owner' ? '## Owner-approved task' : "## Task (written by the agent from the owner's request)";
  const parts = [`Work session approval: ${approvalText(approval)}, ${where}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis is a work session, not a lifecycle handoff: it does not change the lifecycle stage. Verify your placement matches, establish your own Governance frame, and ask the owner if anything disagrees.`,
    `${heading}\n\n${task}`];
  if (sourceSession) parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}.`);
  return parts.join('\n\n');
}

/** Send one packet through a private temporary file; the file never outlives the call. */
export async function sendPacket(run, id, packet) {
  const directory = await mkdtemp(join(tmpdir(), 'osgk-handoff-'));
  try {
    const path = join(directory, 'packet.txt');
    await writeFile(path, packet, { mode: 0o600 });
    await run(['send', id, '--prompt-file', path, '--no-wait']);
  } finally { await rm(directory, { recursive: true, force: true }); }
}

const OPTION_FIXES = { work: 'Use --work with --task-file and without --entry.' };

/** Every form-level problem of a start call, as { field, code, fix }, in the order a caller should fix them. Pure: no Paseo or Git effect. */
export function startProblems({ work, entry, target, freshPlanner, approval, model, thinking, role, roleUnknown, workId, workspace, task, change, branch, checkpoint, setting, identityExempt }) {
  const list = []; const add = (field, code, fix) => list.push({ field, code, fix });
  const nonChange = Object.hasOwn(NON_CHANGE_ENTRIES, entry);
  if (workId !== undefined && !work) add('--work-id', 'option-outside-work', '--work-id applies only to start --work; remove it.');
  else if (workId !== undefined && !WORK_ID.test(workId)) add('--work-id', 'work-id-invalid', 'Use 1-64 characters: letters, digits, dot, underscore or hyphen, starting with a letter or digit.');
  if (work && (entry || typeof task !== 'string' || !task.trim())) add(entry ? '--entry' : '--task-file', 'work-task-required-without-entry', OPTION_FIXES.work);
  if (!work && !nonChange && !ENTRIES.has(entry)) add('--entry', 'lifecycle-entry-unknown', 'Use --entry with one lifecycle or non-change entry, or --work.');
  if (nonChange && !TARGET_NAME.test(target ?? '')) add('--target', 'non-change-target-required', 'Pass --target <name> as a lowercase hyphenated name.');
  if (entry === 'osgk-change-initiate' && target !== undefined && !TARGET_NAME.test(target)) add('--target', 'initiate-target-invalid', 'Pass --target <name> as a lowercase hyphenated name.');
  if (freshPlanner !== undefined && !FRESH_PLANNER.has(freshPlanner)) add('--fresh-planner', 'fresh-planner-reason-unknown', 'Use --fresh-planner owner-request or effectively-new.');
  if (entry === 'osgk-change-update' && freshPlanner !== 'effectively-new') add('--fresh-planner', 'change-update-fresh-planner-required', 'Pass --fresh-planner effectively-new.');
  const pair = Boolean(model && thinking);
  if (Boolean(model) !== Boolean(thinking)) add('--model', 'model-choice-required', 'Pass --model and --thinking together.');
  else if (work && !pair && !role) add('--role', 'model-choice-required', 'Pass --model <m> --thinking <t>, or --role <name> for the role the owner named; ask the owner once if they gave neither.');
  else if (work && pair && role) add('--role', 'model-choice-required', 'Pass either --model with --thinking or --role, not both.');
  else if (roleUnknown) add('--role', 'model-choice-required', `--role ${role} is not a role with a default tier in the merged profile; use a configured role or pass --model and --thinking.`);
  if (!approval?.ownerWords && (work || nonChange || setting !== 'ask-on-escalation')) {
    add('--approval', setting === 'always-ask' ? 'launch-confirmation-required' : 'approval-missing',
      setting === 'always-ask' ? 'State the launch to the owner and pass their yes as --approval "<owner words>".'
        : 'Pass --approval with the owner\'s existing request words or the recorded approval; ask the owner only when no request or recorded approval covers this launch.');
  }
  if (!identityExempt && (!change || branch !== `change/${change}` || !checkpoint)) {
    add('cwd', 'handoff-authority-or-identity-missing', 'Run from the change worktree on its change/<name> branch with a checkpoint, or use --workspace for a work session elsewhere.');
  }
  return list;
}

/** Lifecycle or work launch, after host memory admission; a Plan Review or Change Review from this change's executor first tries the change's planner. */
export async function startLifecycle(options) {
  const { repository, entry, approval, freshPlanner,
    provider = 'pi', platform = process.platform, env = process.env } = options;
  let { change, branch, checkpoint, model, thinking } = options;
  let selection; let attempts = [];
  const work = options.work === true;
  let nonChange = Object.hasOwn(NON_CHANGE_ENTRIES, entry) ? NON_CHANGE_ENTRIES[entry] : null;
  let admission = null; let closeAgents = []; let plannerFallback = null;
  // Set only by a queued return's waiter, which reruns this start after its wait failed: the return is skipped and the reason reported.
  const returnFallback = env.OSGK_RETURN_FALLBACK || null;
  const sourceSession = work || nonChange || entry === 'osgk-change-initiate' ? (options.readSource ?? readSourceSession)(env) : null;
  let placed = null; let setting;
  const compose = extra => options.rawPacket ?? (work ? composeWorkPacket : nonChange ? composeNonChangePacket : composeLifecyclePacket)(
    { ...options, setting, change, branch, checkpoint, workspaceTarget: placed?.target, ...(nonChange ? { kind: nonChange, branch: placed?.branch, checkpoint: placed?.checkpoint, workspaceId: placed?.workspace?.workspaceId } : {}),
      provider, model, thinking, sourceSession, selection, closeAgents, ...extra });
  let packet = compose({});
  const result = (status, reason, details = {}) => handoffResult('paseo', status, reason, packet,
    { selection, attempts, ...(admission && reportsAdmission(admission) ? { admission } : {}), ...(plannerFallback ? { plannerFallback } : {}), ...details });
  let loaded;
  const profilesOf = async () => options.profiles ?? (loaded ??= await loadProfiles({ root: repository, change, env, platform }));
  const refuseProblems = list => result('refused', list[0].code, { problems: list, attempts: [] });
  if (entry === 'osgk-change-initiate' && !sourceSession) return result('fallback', 'source-session-unavailable');
  if (returnFallback && !RETURN_FALLBACK_REASONS.has(returnFallback)) return result('refused', 'return-fallback-reason-unknown');
  /** The primary checkout, on the repository default branch; a failure is a ready result to return. */
  const primaryDefault = () => {
    const inspect = options.inspectCheckout ?? inspectGitCheckout;
    const primary = inspect(inspect(repository).repositoryRoot);
    if (!primary.branch) return { failure: result('refused', 'default-checkout-detached') };
    // Same rule as the Governance target catalog: only origin/HEAD names the repository default.
    const defaultBranch = (options.inspectDefault ?? defaultBranchOf)(primary.repositoryRoot);
    if (!defaultBranch) {
      const fix = `git -C ${primary.repositoryRoot} ${SET_HEAD_FIX.slice(4)}`;
      return { failure: result('refused', 'default-branch-unknown', { problems: [{ field: 'origin/HEAD', code: 'default-branch-unknown', fix }], fix, attempts: [] }) };
    }
    if (primary.branch !== defaultBranch) return { failure: result('refused', 'default-checkout-not-on-default-branch') };
    return { primary };
  };
  const named = entry === 'osgk-change-initiate' && options.target !== undefined;
  if (named) {
    // A named Initiate launch works from any checkout: bind the change's fresh worktree, or launch into the default workspace.
    if (!TARGET_NAME.test(options.target)) return result('refused', 'initiate-target-invalid');
    if (typeof branch === 'string' && branch.startsWith('change/') && branch !== `change/${options.target}`) {
      return result('refused', 'initiate-target-branch-mismatch');
    }
    let trees;
    try {
      const checkout = (options.inspectCheckout ?? inspectGitCheckout)(repository);
      trees = (options.inspectWorktrees ?? inspectRegisteredWorktrees)(checkout.repositoryRoot).filter(tree => tree.branch === `change/${options.target}`);
    } catch { return result('refused', 'initiate-target-lookup-failed'); }
    if (!Array.isArray(trees)) return result('refused', 'initiate-target-lookup-failed');
    if (trees.length === 1) {
      const { failure, primary } = primaryDefault();
      if (failure) return failure;
      // The state straight after provisioning; without this, place() would compare the worktree with itself.
      if (trees[0].checkpoint !== primary.checkpoint) return result('refused', 'initiate-target-checkpoint-mismatch');
      change = options.target; branch = `change/${change}`; checkpoint = trees[0].checkpoint;
    } else if (trees.length === 0) nonChange = 'change';
    // More than one registered worktree: place() refuses as it does for every lifecycle entry.
    else { change = options.target; branch = `change/${change}`; checkpoint = trees[0].checkpoint; }
    packet = compose({});
  }
  if (platform !== 'linux') return result('fallback', 'linux-local-only');
  if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
  if (provider === 'pi-reviewer') return result('refused', 'reviewer-profile-not-for-lifecycle');
  let roleSelection = null;
  if (work && options.role && !model && !thinking) {
    const resolved = rolePair(await profilesOf(), options.role);
    if (resolved) { ({ model, thinking } = resolved); roleSelection = options.role; }
  }
  if (!approval?.ownerWords) { try { setting = (await profilesOf()).launchApproval; } catch { /* the default code applies */ } }
  packet = compose({});
  const problems = startProblems({ ...options, work, nonChange, role: options.role, roleUnknown: Boolean(work && options.role && !roleSelection && !options.model),
    identityExempt: Boolean(nonChange || (work && options.workspace)), setting, change, branch, checkpoint });
  if (problems.length) return refuseProblems(problems);
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!launcher.executable) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const run = options.run ?? ((args, timeout = 30_000) => execFileSync(launcher.executable, args,
    { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }));
  /** A ready placement's workspace; several records for one cwd keep the change's project, else the refusal lists every record. */
  const settleDuplicates = resolved => {
    if (resolved.status === 'ready') return { workspace: resolved.workspace };
    if (resolved.reason !== 'duplicate-workspaces') return { failure: result('refused', resolved.reason, { placement: resolved }) };
    const own = resolved.workspaces.filter(item => item.project === resolved.project.name);
    if (own.length === 1) return { workspace: own[0] };
    const records = resolved.workspaces.map(({ workspaceId, project }) => ({ workspaceId, project }));
    const fix = `Archive the redundant workspace record (${records.map(r => r.workspaceId).join(', ')}) so one record remains for this project; see Workspace naming and duplicate primary records in harness-workspaces.md.`;
    return { failure: result('refused', 'duplicate-workspaces', { placement: resolved, records, problems: [{ field: 'workspace', code: 'duplicate-workspaces', fix }], fix, attempts: [] }) };
  };
  /** A named existing workspace for a work session, matched by realpath of its cwd; Git facts are read from that cwd when it is a checkout. */
  const placeNamed = async () => {
    const candidates = [];
    let want;
    try { want = await realpath(expandHome(options.workspace)); } catch { want = null; }
    const inventory = parseWorkspaceInventory(await run(['workspace', 'ls', '--json']));
    if (want) for (const item of inventory) if (await sameDirectory(item.cwd, want)) candidates.push({ workspaceId: item.workspaceId, cwd: item.cwd, project: item.project });
    const fail = (code, fix) => ({ failure: result('refused', code, { problems: [{ field: '--workspace', code, fix }], candidates, fix, attempts: [] }) });
    if (candidates.length === 0) return fail('workspace-not-registered', `No registered Paseo workspace has cwd ${options.workspace}; pass the cwd of an existing workspace from paseo workspace ls, or report that the workspace does not exist.`);
    if (candidates.length > 1) return fail('workspace-ambiguous', `Several workspace records share cwd ${options.workspace} (${candidates.map(c => c.workspaceId).join(', ')}); archive the redundant record.`);
    const workspace = inventory.find(item => item.workspaceId === candidates[0].workspaceId);
    const git = (options.inspectCheckout ?? inspectGitCheckout)(want);
    return { cwd: want, workspace, target: { workspaceId: workspace.workspaceId, cwd: want,
      ...(git ? { git: { repository: git.repositoryRoot, branch: git.branch ?? 'detached', commit: git.checkpoint } } : {}) } };
  };
  /** The checkpoint, worktree and workspace checks; a failure is a ready result to return. */
  const place = async () => {
    const checkout = (options.inspectCheckout ?? inspectGitCheckout)(repository);
    const trees = (options.inspectWorktrees ?? inspectRegisteredWorktrees)(checkout.repositoryRoot);
    const targets = trees.filter(tree => tree.branch === branch);
    if (targets.length !== 1 || targets[0].checkpoint !== checkpoint) return { failure: result('refused', 'packet-checkpoint-or-worktree-mismatch') };
    const resolved = resolveProjectWorkspace({
      projects: parseProjectInventory(await run(['project', 'ls', '--json'])),
      inventory: parseWorkspaceInventory(await run(['workspace', 'ls', '--json'])),
      repositoryRoot: checkout.repositoryRoot, worktreeRoot: targets[0].cwd,
    });
    const settled = settleDuplicates(resolved);
    if (settled.failure) return settled;
    const workspace = settled.workspace;
    if (workspace.title !== branch || workspace.isolation !== 'worktree') return { failure: result('refused', 'workspace-identity-mismatch') };
    return { cwd: targets[0].cwd, workspace };
  };
  /** The primary checkout's workspace, for a roadmap or improvement session; the caller's own worktree is never used. */
  const placeDefault = async () => {
    const { failure, primary } = primaryDefault();
    if (failure) return { failure };
    const resolved = resolveProjectWorkspace({
      projects: parseProjectInventory(await run(['project', 'ls', '--json'])),
      inventory: parseWorkspaceInventory(await run(['workspace', 'ls', '--json'])),
      repositoryRoot: primary.repositoryRoot, worktreeRoot: primary.repositoryRoot,
    });
    const settled = settleDuplicates(resolved);
    if (settled.failure) return settled;
    const workspace = settled.workspace;
    if (workspace.isolation !== 'local') return { failure: result('refused', 'default-workspace-identity-mismatch') };
    return { cwd: primary.repositoryRoot, branch: primary.branch, checkpoint: primary.checkpoint, workspace };
  };
  /** Send the packet to this change's planner when exactly one idle planner can take it; otherwise name why not. */
  const returnToPlanner = async () => {
    const returnPacket = compose({ returning: true });
    const outcome = await deliverToPlanner({ run, find: () => findLabelledAgents(run, roleLabels(change, 'planner')), cwd: placed.cwd, approval, env, defer: options.defer,
      launchApproval: async () => (await profilesOf()).launchApproval, packet: returnPacket,
      recheck: { kind: 'change', change, cwd: placed.cwd },
      fallback: Array.isArray(options.argv) ? { kind: 'change', argv: options.argv, cwd: placed.cwd } : null });
    if (outcome.fallback) return outcome;
    packet = returnPacket;
    const { status, reason, ...details } = outcome;
    return { finished: result(status, reason, details) };
  };
  /** Make sure a planner is registered for this work id before the worker launches: keep an existing one, else label the calling agent. Returns a refusal result, or null. */
  const ensureWorkPlanner = async target => {
    const refuse = () => result('refused', 'work-planner-not-registered');
    try {
      const registered = await findWorkPlanners(run, options.workId, target, options.gitCommonDir);
      if (registered.length > 1) return result('refused', 'work-planner-ambiguous', { plannerIds: registered.map(agent => agent.id) });
      if (registered.length) return null;
      const caller = env.PASEO_AGENT_ID;
      if (!caller) return refuse();
      const observed = JSON.parse(await run(['inspect', caller, '--json']));
      if (observed?.Id !== caller || observed.Archived !== false || !sameRepository(observed.Cwd, target, options.gitCommonDir)) return refuse();
      const label = workPlannerLabel(options.workId);
      await run(['agent', 'update', caller, '--json', '--label', label]);
      return (await listLabelled(run, [label])).includes(caller) ? null : refuse();
    } catch { return refuse(); }
  };
  let id;
  try {
    const returnable = entry === 'osgk-plan-review' || entry === 'osgk-change-review';
    if (!work && returnable && returnFallback) plannerFallback = returnFallback;
    else if (!work && returnable && freshPlanner) plannerFallback = `fresh-planner-${freshPlanner}`;
    else if (!work && returnable && env.PASEO_AGENT_ID && (await profilesOf()).launchApproval !== 'always-external') {
      placed = await place();
      if (placed.failure) return placed.failure;
      let fromExecutor = false;
      try {
        const source = JSON.parse(await run(['inspect', env.PASEO_AGENT_ID, '--json']));
        fromExecutor = await closableRole(source, change, placed.cwd, run) === 'executor';
      } catch { /* an uninspectable source is not this change's executor */ }
      if (fromExecutor) {
        const outcome = await returnToPlanner();
        if (outcome.finished) return outcome.finished;
        plannerFallback = outcome.fallback;
      }
    }
    admission = await (options.checkAdmission ?? checkAdmission)({ platform, env, root: repository });
    if (admission.status === 'refused') return result('refused', admission.reason, { admission });
    if (!work) {
      selection = selectPair({ profiles: await profilesOf(), workflow: entry,
        ownerPair: model && thinking ? { model, thinking } : undefined, tier: options.tier,
        choice: options.choice, approval, escalationApproval: options.escalationApproval });
      if (selection.status !== 'selected') return result(selection.status === 'external' ? 'fallback' : 'refused', selection.reason,
        { diagnostic: selection.diagnostic });
      ({ model, thinking } = selection.pair); packet = compose({});
    } else selection = { source: roleSelection ? 'owner-role' : 'owner-named', ...(roleSelection ? { role: roleSelection } : {}), pair: { model, thinking }, tier: 'default' };
    placed ??= work && options.workspace ? await placeNamed() : nonChange ? await placeDefault() : await place();
    if (placed.failure) return placed.failure;
    const { workspace } = placed;
    const startsRole = !work && !nonChange && ENTRY_ROLE[entry];
    if (startsRole && entry !== 'osgk-change-initiate' && env.PASEO_AGENT_ID) {
      try {
        const source = JSON.parse(await run(['inspect', env.PASEO_AGENT_ID, '--json']));
        // The latest planner and executor stay open (D9): a source closes only when a session of its own role replaces it.
        if (await closableRole(source, change, placed.cwd, run) === startsRole) closeAgents.push({ id: env.PASEO_AGENT_ID, role: startsRole });
      } catch { /* an uninspectable source is simply not closable */ }
    }
    if (startsRole) {
      try {
        for (const previous of await findRoleAgents(run, change, startsRole)) {
          // Only a session of the role idle now is named, except the caller, which is still running its own handoff.
          if (closeAgents.some(agent => agent.id === previous.id) || !await sameDirectory(previous.cwd, placed.cwd)) continue;
          if (previous.status === 'idle') closeAgents.push({ id: previous.id, role: startsRole });
        }
      } catch { /* an unreadable listing names no previous session */ }
    }
    packet = compose({});
    if (work && options.workId && options.role !== 'planner') {
      const refusal = await ensureWorkPlanner(placed.cwd);
      if (refusal) return refusal;
    }
    const launched = await launchSession({ run, provider, model, thinking, workspaceId: workspace.workspaceId,
      cwd: workspace.cwd, kind: work ? 'Work' : kindForEntry(entry), change, paseoLabels: work && options.workId ? workLabels(options.workId, options.role ?? 'worker') : !nonChange && ENTRY_ROLE[entry] ? roleLabels(change, ENTRY_ROLE[entry]) : [] });
    attempts = launched.attempts; id = launched.sessionId;
    if (launched.status !== 'launched') return result(launched.status, launched.reason, { sessionId: id, observed: launched.observed, marker: launched.marker, validIds: launched.validIds,
      thinkingOptionIds: launched.thinkingOptionIds, observedSessions: launched.observedSessions, requested: { provider, model, thinking } });
    try { await run(['wait', id, '--timeout', '30', '--json'], 35_000); }
    catch { return result('ambiguous', 'start-wait-failed-no-retry', { sessionId: id }); }
    const observed = launched.observed;
    packet = compose({ workspaceId: workspace.workspaceId });
    if (options.deps?.withholdPacket) return result('launched', 'packet-withheld', { sessionId: id, workspaceId: workspace.workspaceId, requested: { provider, model, thinking }, observed });
    await sendPacket(run, id, packet);
    if (observed.ParentAgentId) await run(['agent', 'detach', id, '--json']);
    return result('launched', 'packet-delivered', { sessionId: id, workspaceId: workspace.workspaceId,
      requested: { provider, model: model ?? null, thinking: thinking ?? null } });
  } catch (error) {
    return result(id ? 'ambiguous' : 'fallback', 'paseo-operation-failed', { sessionId: id ?? null,
      diagnostic: error.code ?? 'invalid-or-unavailable-cli-result' });
  }
}

const memAvailable = async readFile => {
  try { return Number(/^MemAvailable:\s+(\d+) kB$/m.exec(await readFile('/proc/meminfo', 'utf8'))?.[1]) / 1024 || null; } catch { return null; }
};

/** The Paseo command runner, checks and result shape shared by the operations below. */
function operation(options, name) {
  const { change, repository, platform = process.platform, env = process.env } = options;
  const result = (status, reason, details = {}) => ({ implementation: 'paseo', status, reason, ...details });
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  const run = options.run ?? ((args, timeout = 30_000) => execFileSync(launcher.executable, args,
    { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }));
  const guard = () => {
    if (platform !== 'linux') return result('fallback', 'linux-local-only');
    if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
    if (!repository || !(options.workId ? WORK_ID.test(options.workId) : change)) return result('refused', `${name}-identity-missing`);
    return null;
  };
  return { result, run, launcher, guard, env };
}

/**
 * Stop and archive one named executor or planner of this change, from the receiving session. Never sends or deletes
 * anything, and never addresses another agent: the checks run before the first stop.
 */
export async function closeSource(options) {
  const { agent, change, repository } = options;
  const { result: base, run, launcher, guard, env } = operation(options, 'close-source');
  const result = (status, reason, details = {}) => base(status, reason, { agent: agent ?? null, ...details });
  const refusal = guard();
  if (refusal) return { ...refusal, agent: agent ?? null };
  if (typeof agent !== 'string' || !agent) return result('refused', 'close-source-identity-missing');
  if (agent === env.PASEO_AGENT_ID) return result('refused', 'close-source-self');
  if (!launcher.executable && !options.run) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const readFile = options.readFile ?? readText;
  let observed;
  try { observed = JSON.parse(await run(['inspect', agent, '--json'])); }
  catch { return result('refused', 'close-source-unknown'); }
  if (!observed || observed.Id !== agent) return result('refused', 'close-source-unknown');
  if (observed.Archived === true) return result('refused', 'close-source-already-archived');
  if (!await closableRole(observed, change, repository, run)) return result('refused', 'close-source-not-role');
  try {
    const waited = JSON.parse(await run(['wait', agent, '--timeout', '120', '--json'], 125_000));
    if (waited.status !== 'idle') return result('refused', 'close-source-still-running');
  } catch { return result('refused', 'close-source-still-running'); }
  const before = await memAvailable(readFile);
  try {
    await run(['stop', agent]);
    await run(['archive', agent]);
    const after = JSON.parse(await run(['inspect', agent, '--json']));
    if (after.Archived !== true) return result('ambiguous', 'close-source-not-archived');
  } catch { return result('ambiguous', 'close-source-outcome-unknown'); }
  return result('closed', 'source-closed', { memAvailableMib: { before, after: await memAvailable(readFile) } });
}

/** Label the calling agent as this change's planner, when it runs in this change's worktree. Idempotent. */
export async function markPlanner(options) {
  const { change, repository, workId } = options;
  const { result: base, run, launcher, guard, env } = operation(options, 'mark-planner');
  const agent = env.PASEO_AGENT_ID ?? null;
  const result = (status, reason, details = {}) => base(status, reason, { agent, ...details });
  const refusal = guard();
  if (refusal) return { ...refusal, agent };
  if (!agent) return result('refused', 'mark-planner-identity-missing');
  if (!launcher.executable && !options.run) return result('fallback', launcher.error ?? 'launcher-unavailable');
  let observed;
  try { observed = JSON.parse(await run(['inspect', agent, '--json'])); }
  catch { return result('refused', 'mark-planner-unknown'); }
  if (observed?.Id !== agent || observed.Archived !== false) return result('refused', 'mark-planner-unknown');
  if (typeof observed.Cwd !== 'string' || !await sameDirectory(observed.Cwd, repository)) return result('refused', 'mark-planner-wrong-worktree');
  const labels = workId ? [workPlannerLabel(workId)] : roleLabels(change, 'planner');
  let others = [];
  if (workId) {
    try { others = (await findWorkPlanners(run, workId, repository, options.gitCommonDir)).filter(other => other.id !== agent); }
    catch { return result('refused', 'mark-planner-lookup-failed'); }
    if (others.length && !options.replace) return result('refused', 'mark-planner-other-planner', { plannerIds: others.map(other => other.id) });
  }
  try {
    await run(['agent', 'update', agent, '--json', ...labels.flatMap(pair => ['--label', pair])]);
    if (!(await listLabelled(run, labels)).includes(agent)) return result('ambiguous', 'mark-planner-not-confirmed');
  } catch { return result('ambiguous', 'mark-planner-outcome-unknown'); }
  if (!others.length) return result('marked', 'planner-marked');
  // Paseo cannot remove a label, so each other planner's registration is overwritten with a value that no lookup counts.
  const replaced = others.map(other => other.id);
  try {
    const byLabel = new Set(await listLabelled(run, [workPlannerLabel(workId)]));
    const byRole = new Set(await listLabelled(run, workLabels(workId, 'planner')));
    for (const id of replaced) {
      if (byLabel.has(id)) await run(['agent', 'update', id, '--json', '--label', `osgk-work-planner-${workId}=replaced`]);
      if (byRole.has(id)) await run(['agent', 'update', id, '--json', '--label', 'osgk-role=replaced-planner']);
    }
    const remaining = (await findWorkPlanners(run, workId, repository, options.gitCommonDir)).map(other => other.id);
    if (remaining.length !== 1 || remaining[0] !== agent) return result('ambiguous', 'mark-planner-replace-incomplete', { plannerIds: remaining });
  } catch { return result('ambiguous', 'mark-planner-replace-incomplete', { plannerIds: replaced }); }
  return result('marked', 'planner-marked', { replaced });
}

/** The work-return packet: fields composed here, the returning session's text verbatim, and its source session. */
export function composeWorkReturnPacket({ workId, approval, setting, cwd, agent, text, sourceSession }) {
  const why = approvalText(approval, setting);
  const parts = [`Work return for ${workId}: ${why}, from ${cwd}${agent ? ` (returning agent ${agent})` : ''}.\nThis is a work return to this work identity's planner, not a lifecycle handoff. Verify your placement, then continue under your own Governance frame; this return grants no new authority.`,
    `## Returned result (written by the returning session)\n\n${text}`];
  if (sourceSession) parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}.`);
  return parts.join('\n\n');
}

/** True only for this change's live labelled executor; a missing change or agent id, an inspect failure or any other role is not one. */
async function callerIsChangeExecutor(run, env, change, repository) {
  if (!change || !env.PASEO_AGENT_ID) return false;
  try { return await closableRole(JSON.parse(await run(['inspect', env.PASEO_AGENT_ID, '--json'])), change, repository, run) === 'executor'; }
  catch { return false; }
}

/** Return a packet to the work identity's planner; only a missing planner with owner approval starts a fresh one. The sender never waits, polls or retries; a busy planner's return is queued to one detached waiter. */
export async function returnToWorkPlanner(options) {
  const { workId, repository, approval, packetText, platform = process.platform, env = process.env } = options;
  const { result: base, run, launcher, guard } = operation(options, 'return');
  let packet = '';
  const result = (status, reason, details = {}) => handoffResult('paseo', status, reason, packet, { ...base(status, reason, details) });
  const problems = [];
  if (!WORK_ID.test(workId ?? '')) problems.push({ field: '--work-id', code: 'work-id-invalid', fix: 'Pass --work-id with 1-64 letters, digits, dots, underscores or hyphens.' });
  if (typeof packetText !== 'string' || !packetText.trim()) problems.push({ field: '--packet-file', code: 'return-packet-empty', fix: 'Pass --packet-file with a readable, non-empty result file.' });
  if (problems.length) return result('refused', problems[0].code, { problems, attempts: [] });
  const refusal = guard();
  if (refusal) return handoffResult('paseo', refusal.status, refusal.reason, packet, refusal);
  if (!launcher.executable && !options.run) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const cwd = repository; // the current Git top-level, set by the CLI
  let profiles;
  try { profiles = options.profiles ?? await loadProfiles({ root: repository, env, platform }); } catch { return result('refused', 'profile-unusable'); }
  const setting = profiles.launchApproval;
  packet = composeWorkReturnPacket({ workId, approval, setting, cwd, agent: env.PASEO_AGENT_ID, text: packetText, sourceSession: (options.readSource ?? readSourceSession)(env) });
  if (setting === 'always-external') return result('fallback', 'launch-approval-always-external');
  const outcome = await deliverToPlanner({ run, find: () => findWorkPlanners(run, workId, cwd, options.gitCommonDir), approval, env, defer: options.defer,
    launchApproval: async () => setting, packet, recheck: { kind: 'work', workId, repositoryCwd: cwd }, fallback: { kind: 'work' } });
  if (!outcome.fallback) {
    const { status, reason, ...details } = outcome;
    return status === 'queued' ? { ...result(status, reason, details), manualHandoff: packet } : result(status, reason, details);
  }
  if (outcome.fallback === 'planner-not-found' && await callerIsChangeExecutor(run, env, options.change, repository)) {
    // A change executor never returns to the owner or a fresh work planner: no packet text is returned.
    const fix = 'Change executors do not use `return`. For a blocker or decision, run `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review`; for a finished delivery, run `start --entry osgk-change-review`.';
    return handoffResult('paseo', 'refused', 'return-from-change-executor', '', { ...base('refused', 'return-from-change-executor'), problems: [{ field: '--work-id', code: 'return-from-change-executor', fix }] });
  }
  if (outcome.fallback !== 'planner-not-found' || !approval?.ownerWords) return result('fallback', outcome.fallback);
  const fresh = `${packet}\n\nNo planner could take this return (planner-not-found); you are a fresh planner for work ${workId}.`;
  const launched = await startLifecycle({ ...options, work: true, workId, role: 'planner', workspace: cwd, task: fresh, rawPacket: fresh,
    model: undefined, thinking: undefined, change: undefined, branch: undefined, checkpoint: undefined, entry: undefined });
  return { ...launched, plannerFallback: 'planner-not-found' };
}
