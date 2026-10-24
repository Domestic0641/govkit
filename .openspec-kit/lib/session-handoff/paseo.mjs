import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { realpath } from 'node:fs/promises';
import { mkdtemp, writeFile, rm, readFile as readText } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectGitCheckout, inspectRegisteredWorktrees, parseProjectInventory, parseWorkspaceInventory,
  resolveProjectWorkspace, resolvePaseoLauncher } from '../governed-workspace.mjs';
import { handoffResult } from './index.mjs';

import { checkAdmission, reportsAdmission } from './admission.mjs';
import { launchSession } from './launch.mjs';
import { loadProfiles, selectPair } from './profiles.mjs';

const ENTRIES = new Set(['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-update', 'osgk-change-execute', 'osgk-change-review',
  'osgk-change-complete']);
const FRESH_PLANNER = new Set(['owner-request', 'effectively-new']);
const ENTRY_ROLE = { 'osgk-change-initiate': 'planner', 'osgk-plan-review': 'planner', 'osgk-change-update': 'planner', 'osgk-change-execute': 'executor' };
const roleLabels = (change, role) => [`osgk-change=${change}`, `osgk-role=${role}`];

/** The calling session's own identity, from its environment; null when no readable session file is known. */
export function readSourceSession(env = process.env) {
  try {
    const context = JSON.parse(env.OSGK_PI_ACTION_CONTEXT ?? '');
    if (typeof context.sessionFile !== 'string' || !existsSync(context.sessionFile)) return null;
    return { paseoAgentId: env.PASEO_AGENT_ID ?? null, piSessionId: context.sessionId ?? null, sessionFile: context.sessionFile };
  } catch { return null; }
}

/** The whole lifecycle packet: approval header, one routing line, Initiate's source-session reference, owner feedback verbatim, and the agents to close. */
export function composeLifecyclePacket({ approval, change, entry, branch, checkpoint, workspaceId, provider = 'pi', model, thinking,
  sourceSession, feedback, selection, closeAgents = [], returning = false }) {
  const identity = `for change ${change} (submit --target ${change}) / ${entry} at ${branch}@${checkpoint}`;
  const parts = [returning
    ? `Return approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, ${identity}.\nThis is a return to this change's planner session, not a new session. This approval covers this handoff only. Verify your placement matches, then run your own Governance checks; if anything disagrees, ask the owner.`
    : `Launch approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, ${identity} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.`,
    `Invoke the ${entry} skill (.agents/skills/${entry}/SKILL.md) for target ${change}.`];
  if (selection) parts[0] += `\nSelection: ${selection.source}; role ${selection.role ?? 'none'}; tier ${selection.tier ?? 'default'}.`;
  if (sourceSession) {
    parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}. The owner's confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session.`);
  }
  if (feedback) parts.push(`## Owner feedback\n\n${feedback}`);
  if (closeAgents.length) {
    const lines = closeAgents.map(({ id, role }) => `- Paseo agent ${id} (this change's ${role}${role === 'executor' ? ', ended its work at this handoff' : ''}): \`node .openspec-kit/bin/session-handoff.mjs close-source --agent ${id}\``);
    parts.push(`## Source session close\n\nAfter your placement check passes, run each command once and report its result; a refusal does not stop your workflow.\n${lines.join('\n')}`);
  }
  return parts.join('\n\n');
}

const expandHome = path => (typeof path === 'string' && path.startsWith('~/') ? join(homedir(), path.slice(2)) : path);
const sameDirectory = async (a, b) => { try { return await realpath(expandHome(a)) === await realpath(b); } catch { return false; } };

/** Label-filtered listing: the IDs of agents carrying this change's role label. Membership is proven only here, since inspect shows no labels. */
async function labelledIds(run, change, role) {
  const listed = JSON.parse(await run(['ls', '--all', '--json', ...roleLabels(change, role).flatMap(pair => ['--label', pair])]));
  if (!Array.isArray(listed)) throw new Error('invalid-session-inventory');
  return listed.map(entry => entry?.id).filter(id => typeof id === 'string' && id);
}

/** Every non-archived agent with this change's role label, as inspected. Callers classify its cwd. */
export async function findRoleAgents(run, change, role) {
  const found = [];
  for (const id of await labelledIds(run, change, role)) {
    const observed = JSON.parse(await run(['inspect', id, '--json']));
    if (observed?.Id === id && observed.Archived === false) found.push({ id, cwd: observed.Cwd, provider: observed.Provider, status: observed.Status });
  }
  return found;
}

/** A closable agent is a live labelled executor or planner of this change running in this change's worktree; returns its role. Any doubt is null. */
async function closableRole(observed, change, cwd, run) {
  try {
    if (observed.Archived !== false || typeof observed.Cwd !== 'string' || !await sameDirectory(observed.Cwd, cwd)) return null;
    for (const role of ['executor', 'planner']) if ((await labelledIds(run, change, role)).includes(observed.Id)) return role;
    return null;
  } catch { return null; }
}

/** A work session inside a stage: header, the owner-approved task verbatim, and the source session. */
export function composeWorkPacket({ approval, change, branch, checkpoint, workspaceId, provider = 'pi', model, thinking, sourceSession, task }) {
  const parts = [`Work session approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, for change ${change} at ${branch}@${checkpoint} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis is a work session, not a lifecycle handoff: it does not change the lifecycle stage. Verify your placement matches, establish your own Governance frame, and ask the owner if anything disagrees.`,
    `## Owner-approved task\n\n${task}`];
  if (sourceSession) parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}.`);
  return parts.join('\n\n');
}

/** Send one packet through a private temporary file; the file never outlives the call. */
async function sendPacket(run, id, packet) {
  const directory = await mkdtemp(join(tmpdir(), 'osgk-handoff-'));
  try {
    const path = join(directory, 'packet.txt');
    await writeFile(path, packet, { mode: 0o600 });
    await run(['send', id, '--prompt-file', path, '--no-wait']);
  } finally { await rm(directory, { recursive: true, force: true }); }
}

/** Lifecycle or work launch, after host memory admission; a Plan Review from this change's executor first tries the change's planner. */
export async function startLifecycle(options) {
  const { repository, change, branch, checkpoint, entry, approval, freshPlanner,
    provider = 'pi', platform = process.platform, env = process.env } = options;
  let { model, thinking } = options;
  let selection; let attempts = [];
  const work = options.work === true;
  let admission = null; let closeAgents = []; let plannerFallback = null;
  const sourceSession = work || entry === 'osgk-change-initiate' ? (options.readSource ?? readSourceSession)(env) : null;
  const compose = extra => (work ? composeWorkPacket : composeLifecyclePacket)({ ...options, provider, model, thinking, sourceSession, selection, closeAgents, ...extra });
  let packet = compose({});
  const result = (status, reason, details = {}) => handoffResult('paseo', status, reason, packet,
    { selection, attempts, ...(admission && reportsAdmission(admission) ? { admission } : {}), ...(plannerFallback ? { plannerFallback } : {}), ...details });
  if (work && (entry || typeof options.task !== 'string' || !options.task.trim())) return result('refused', 'work-task-required-without-entry');
  if (!work && !ENTRIES.has(entry)) return result('refused', 'lifecycle-entry-unknown');
  if (freshPlanner !== undefined && !FRESH_PLANNER.has(freshPlanner)) return result('refused', 'fresh-planner-reason-unknown');
  if (entry === 'osgk-change-update' && freshPlanner !== 'effectively-new') return result('refused', 'change-update-fresh-planner-required');
  if (entry === 'osgk-change-initiate' && !sourceSession) return result('fallback', 'source-session-unavailable');
  if (platform !== 'linux') return result('fallback', 'linux-local-only');
  if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
  if (provider === 'pi-reviewer') return result('refused', 'reviewer-profile-not-for-lifecycle');
  if (work && (!model || !thinking)) return result('refused', 'model-choice-required');
  if ((model && !thinking) || (thinking && !model)) return result('refused', 'model-choice-required');
  if (!approval?.source || !approval?.ownerWords || !approval?.handoff || (!work && !entry) || !change || branch !== `change/${change}` || !checkpoint) {
    return result('refused', 'handoff-authority-or-identity-missing');
  }
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!launcher.executable) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const run = options.run ?? ((args, timeout = 30_000) => execFileSync(launcher.executable, args,
    { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024 }));
  let placed = null;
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
    if (resolved.status !== 'ready') return { failure: result('refused', resolved.reason, { placement: resolved }) };
    const workspace = resolved.workspace;
    if (workspace.title !== branch || workspace.isolation !== 'worktree') return { failure: result('refused', 'workspace-identity-mismatch') };
    return { cwd: targets[0].cwd, workspace };
  };
  let loaded;
  const profilesOf = async () => options.profiles ?? (loaded ??= await loadProfiles({ root: repository }));
  /** Send the packet to this change's planner when exactly one idle planner can take it; otherwise name why not. */
  const returnToPlanner = async () => {
    let planners;
    try { planners = await findRoleAgents(run, change, 'planner'); }
    catch { return { fallback: 'planner-lookup-failed' }; }
    if (planners.length === 0) return { fallback: 'planner-not-found' };
    if (planners.length > 1) return { fallback: 'planner-ambiguous' };
    const [planner] = planners;
    if (planner.provider !== 'pi') return { fallback: 'planner-provider-mismatch' };
    if (!await sameDirectory(planner.cwd, placed.cwd)) return { fallback: 'planner-wrong-worktree' };
    if (planner.status !== 'idle') return { fallback: 'planner-busy' };
    closeAgents = [{ id: env.PASEO_AGENT_ID, role: 'executor' }];
    packet = compose({ returning: true });
    if ((await profilesOf()).launchApproval === 'always-ask' && (approval.source !== 'launch-statement-yes' || !approval.ownerWords)) {
      return { finished: result('refused', 'launch-confirmation-required', { plannerId: planner.id }) };
    }
    try { await sendPacket(run, planner.id, packet); }
    catch { return { finished: result('ambiguous', 'return-send-failed-no-retry', { sessionId: planner.id }) }; }
    return { finished: result('returned', 'packet-delivered-to-planner', { sessionId: planner.id }) };
  };
  let id;
  try {
    if (!work && entry === 'osgk-plan-review' && freshPlanner) plannerFallback = `fresh-planner-${freshPlanner}`;
    else if (!work && entry === 'osgk-plan-review' && env.PASEO_AGENT_ID && (await profilesOf()).launchApproval !== 'always-external') {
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
    } else selection = { source: 'owner-named', pair: { model, thinking }, tier: 'default' };
    placed ??= await place();
    if (placed.failure) return placed.failure;
    const { workspace } = placed;
    if (!work && entry !== 'osgk-change-initiate' && env.PASEO_AGENT_ID) {
      try {
        const source = JSON.parse(await run(['inspect', env.PASEO_AGENT_ID, '--json']));
        const role = await closableRole(source, change, placed.cwd, run);
        // A planner source closes only when another planner replaces it; at the Execute and Complete handoffs it stays open.
        if (role === 'executor' || (role === 'planner' && ENTRY_ROLE[entry] === 'planner')) closeAgents.push({ id: env.PASEO_AGENT_ID, role });
      } catch { /* an uninspectable source is simply not closable */ }
    }
    if (!work && ENTRY_ROLE[entry] === 'planner') {
      try {
        for (const previous of await findRoleAgents(run, change, 'planner')) {
          // Only a planner idle now is named, except the caller, which is still running its own handoff.
          if (closeAgents.some(agent => agent.id === previous.id) || !await sameDirectory(previous.cwd, placed.cwd)) continue;
          if (previous.status === 'idle') closeAgents.push({ id: previous.id, role: 'planner' });
        }
      } catch { /* an unreadable listing names no previous planner */ }
    }
    packet = compose({});
    const launched = await launchSession({ run, provider, model, thinking, workspaceId: workspace.workspaceId,
      cwd: workspace.cwd, label: entry ?? 'work', change, paseoLabels: ENTRY_ROLE[entry] ? roleLabels(change, ENTRY_ROLE[entry]) : [] });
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
    { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024 }));
  const guard = () => {
    if (platform !== 'linux') return result('fallback', 'linux-local-only');
    if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
    if (!change || !repository) return result('refused', `${name}-identity-missing`);
    return null;
  };
  return { result, run, launcher, guard, env };
}

/**
 * Stop and archive one named executor or planner of this change, from the receiving session. Never sends or deletes
 * anything, and never addresses another agent: the checks below run before the first stop. With `planner`, every
 * other live labelled planner of this change is closed the same way, then every other idle labelled executor; a
 * running executor is reported `executor-running` and left open.
 */
export async function closeSource(options) {
  const { agent, change, repository, planner } = options;
  const { result, run, launcher, guard, env } = operation(options, 'close-source');
  const refusal = guard();
  if (refusal) return { ...refusal, agent: agent ?? null };
  if (planner) {
    if (agent) return result('refused', 'close-source-agent-or-planner', { agent });
    if (!launcher.executable && !options.run) return result('fallback', launcher.error ?? 'launcher-unavailable');
    let planners; let executors;
    try {
      planners = (await labelledIds(run, change, 'planner')).filter(id => id !== env.PASEO_AGENT_ID);
      executors = (await labelledIds(run, change, 'executor')).filter(id => id !== env.PASEO_AGENT_ID);
    } catch { return result('refused', 'close-source-unknown'); }
    if (!planners.length && !executors.length) return result('refused', 'close-source-no-planner');
    const agents = [];
    for (const id of planners) agents.push(await closeOne({ ...options, agent: id, planner: false }));
    for (const id of executors) {
      let status;
      try { status = JSON.parse(await run(['inspect', id, '--json']))?.Status; } catch { status = null; }
      agents.push(status === 'running' ? { ...result('refused', 'executor-running', { agent: id }) } : await closeOne({ ...options, agent: id, planner: false }));
    }
    const status = agents.every(a => a.status === 'closed') ? 'closed' : agents.some(a => a.status === 'ambiguous') ? 'ambiguous' : 'refused';
    return result(status, status === 'closed' ? 'planners-closed' : 'close-source-planners-incomplete', { agent: null, agents });
  }
  return closeOne(options);
}

async function closeOne(options) {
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
  const { change, repository } = options;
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
  try {
    await run(['agent', 'update', agent, '--json', ...roleLabels(change, 'planner').flatMap(pair => ['--label', pair])]);
    if (!(await labelledIds(run, change, 'planner')).includes(agent)) return result('ambiguous', 'mark-planner-not-confirmed');
  } catch { return result('ambiguous', 'mark-planner-outcome-unknown'); }
  return result('marked', 'planner-marked');
}
