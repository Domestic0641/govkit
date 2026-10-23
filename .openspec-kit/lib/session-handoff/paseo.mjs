import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { realpath } from 'node:fs/promises';
import { mkdtemp, writeFile, rm, readFile as readText } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectGitCheckout, inspectRegisteredWorktrees, parseProjectInventory, parseWorkspaceInventory,
  resolveProjectWorkspace, resolvePaseoLauncher } from '../governed-workspace.mjs';
import { handoffResult } from './index.mjs';

import { checkAdmission } from './admission.mjs';
import { launchSession } from './launch.mjs';
import { loadProfiles, selectPair } from './profiles.mjs';

const ENTRIES = new Set(['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review',
  'osgk-change-complete']);

/** The calling session's own identity, from its environment; null when no readable session file is known. */
export function readSourceSession(env = process.env) {
  try {
    const context = JSON.parse(env.OSGK_PI_ACTION_CONTEXT ?? '');
    if (typeof context.sessionFile !== 'string' || !existsSync(context.sessionFile)) return null;
    return { paseoAgentId: env.PASEO_AGENT_ID ?? null, piSessionId: context.sessionId ?? null, sessionFile: context.sessionFile };
  } catch { return null; }
}

/** The whole lifecycle packet: approval header, one routing line, Initiate's source-session reference, and owner feedback verbatim. */
export function composeLifecyclePacket({ approval, change, entry, branch, checkpoint, workspaceId, provider = 'pi', model, thinking,
  sourceSession, feedback, selection, closeAgent }) {
  const parts = [`Launch approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, for change ${change} (submit --target ${change}) / ${entry} at ${branch}@${checkpoint} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.`,
    `Invoke the ${entry} skill (.agents/skills/${entry}/SKILL.md) for target ${change}.`];
  if (selection) parts[0] += `\nSelection: ${selection.source}; role ${selection.role ?? 'none'}; tier ${selection.tier ?? 'default'}.`;
  if (sourceSession) {
    parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}. The owner's confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session.`);
  }
  if (feedback) parts.push(`## Owner feedback\n\n${feedback}`);
  if (closeAgent) {
    parts.push(`## Source session close\n\nSource Paseo agent ${closeAgent} (this change's executor) ended its work at this handoff. After your placement check passes, run \`node .openspec-kit/bin/session-handoff.mjs close-source --agent ${closeAgent}\` once and report its result; a refusal does not stop your workflow.`);
  }
  return parts.join('\n\n');
}

const expandHome = path => (typeof path === 'string' && path.startsWith('~/') ? join(homedir(), path.slice(2)) : path);

const EXECUTOR_TITLE = /^OSGK osgk-change-execute (.+) \[[a-f0-9]{8}\]$/;
// buildTitle cuts a long change name to the title's remaining room (164), or to 40 on its one retry.
const TRUNCATED = new Set([40, 164]);

/** Only the helper's own Change Execute title for this change qualifies; the change name may be cut as buildTitle cuts it. */
export function isExecutorTitle(title, change) {
  const named = EXECUTOR_TITLE.exec(typeof title === 'string' ? title : '')?.[1];
  return Boolean(named) && (named === change || (TRUNCATED.has(named.length) && change.startsWith(named)));
}

/** A closable source is a live executor of this change running in this change's worktree. Any doubt is "no". */
async function closableExecutor(observed, change, cwd) {
  try {
    return observed.Archived === false && isExecutorTitle(observed.Name, change) && typeof observed.Cwd === 'string'
      && await realpath(expandHome(observed.Cwd)) === await realpath(cwd);
  } catch { return false; }
}

/** A work session inside a stage: header, the owner-approved task verbatim, and the source session. */
export function composeWorkPacket({ approval, change, branch, checkpoint, workspaceId, provider = 'pi', model, thinking, sourceSession, task }) {
  const parts = [`Work session approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, for change ${change} at ${branch}@${checkpoint} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis is a work session, not a lifecycle handoff: it does not change the lifecycle stage. Verify your placement matches, establish your own Governance frame, and ask the owner if anything disagrees.`,
    `## Owner-approved task\n\n${task}`];
  if (sourceSession) parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}.`);
  return parts.join('\n\n');
}

/** Lifecycle or work launch. Review dispatch must add its own admission before using start. */
export async function startLifecycle(options) {
  const { repository, change, branch, checkpoint, entry, approval,
    provider = 'pi', platform = process.platform, env = process.env } = options;
  let { model, thinking } = options;
  let selection; let attempts = [];
  const work = options.work === true;
  let admission = null; let closeAgent = null;
  const sourceSession = work || entry === 'osgk-change-initiate' ? (options.readSource ?? readSourceSession)(env) : null;
  const compose = extra => (work ? composeWorkPacket : composeLifecyclePacket)({ ...options, provider, model, thinking, sourceSession, selection, closeAgent, ...extra });
  let packet = compose({});
  const result = (status, reason, details = {}) => handoffResult('paseo', status, reason, packet,
    { selection, attempts, ...(admission?.status === 'skipped' ? { admission } : {}), ...details });
  if (work && (entry || typeof options.task !== 'string' || !options.task.trim())) return result('refused', 'work-task-required-without-entry');
  if (!work && !ENTRIES.has(entry)) return result('refused', 'lifecycle-entry-unknown');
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
  admission = await (options.checkAdmission ?? checkAdmission)({ platform, env, root: repository, run });
  if (admission.status === 'refused') return result('refused', admission.reason, { admission });
  if (!work) {
    selection = selectPair({ profiles: options.profiles ?? await loadProfiles({ root: repository }), workflow: entry,
      ownerPair: model && thinking ? { model, thinking } : undefined, tier: options.tier,
      choice: options.choice, approval, escalationApproval: options.escalationApproval });
    if (selection.status !== 'selected') return result(selection.status === 'external' ? 'fallback' : 'refused', selection.reason,
      { diagnostic: selection.diagnostic });
    ({ model, thinking } = selection.pair); packet = compose({});
  } else selection = { source: 'owner-named', pair: { model, thinking }, tier: 'default' };
  let id;
  try {
    const checkout = (options.inspectCheckout ?? inspectGitCheckout)(repository);
    const trees = (options.inspectWorktrees ?? inspectRegisteredWorktrees)(checkout.repositoryRoot);
    const targets = trees.filter(tree => tree.branch === branch);
    if (targets.length !== 1 || targets[0].checkpoint !== checkpoint) return result('refused', 'packet-checkpoint-or-worktree-mismatch');
    const resolved = resolveProjectWorkspace({
      projects: parseProjectInventory(await run(['project', 'ls', '--json'])),
      inventory: parseWorkspaceInventory(await run(['workspace', 'ls', '--json'])),
      repositoryRoot: checkout.repositoryRoot, worktreeRoot: targets[0].cwd,
    });
    if (resolved.status !== 'ready') return result('refused', resolved.reason, { placement: resolved });
    const workspace = resolved.workspace;
    if (workspace.title !== branch || workspace.isolation !== 'worktree') return result('refused', 'workspace-identity-mismatch');
    if (!work && entry !== 'osgk-change-initiate' && env.PASEO_AGENT_ID) {
      try {
        const source = JSON.parse(await run(['inspect', env.PASEO_AGENT_ID, '--json']));
        if (await closableExecutor(source, change, targets[0].cwd)) closeAgent = env.PASEO_AGENT_ID;
      } catch { /* an uninspectable source is simply not closable */ }
    }
    const launched = await launchSession({ run, provider, model, thinking, workspaceId: workspace.workspaceId,
      cwd: workspace.cwd, label: entry ?? 'work', change });
    attempts = launched.attempts; id = launched.sessionId;
    if (launched.status !== 'launched') return result(launched.status, launched.reason, { sessionId: id, observed: launched.observed, marker: launched.marker, validIds: launched.validIds,
      thinkingOptionIds: launched.thinkingOptionIds, observedSessions: launched.observedSessions, requested: { provider, model, thinking } });
    try { await run(['wait', id, '--timeout', '30', '--json'], 35_000); }
    catch { return result('ambiguous', 'start-wait-failed-no-retry', { sessionId: id }); }
    const observed = launched.observed;
    packet = compose({ workspaceId: workspace.workspaceId });
    if (options.deps?.withholdPacket) return result('launched', 'packet-withheld', { sessionId: id, workspaceId: workspace.workspaceId, requested: { provider, model, thinking }, observed });
    const directory = await mkdtemp(join(tmpdir(), 'osgk-handoff-'));
    try {
      const path = join(directory, 'packet.txt');
      await writeFile(path, packet, { mode: 0o600 });
      await run(['send', id, '--prompt-file', path, '--no-wait']);
    } finally { await rm(directory, { recursive: true, force: true }); }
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

/**
 * Stop and archive the one named executor of this change, from the receiving session. Never sends, deletes or stores
 * anything, and never addresses another agent: the checks below run before the first stop.
 */
export async function closeSource(options) {
  const { agent, change, repository, platform = process.platform, env = process.env } = options;
  const result = (status, reason, details = {}) => ({ implementation: 'paseo', status, reason, agent: agent ?? null, ...details });
  if (platform !== 'linux') return result('fallback', 'linux-local-only');
  if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
  if (typeof agent !== 'string' || !agent || !change || !repository) return result('refused', 'close-source-identity-missing');
  if (agent === env.PASEO_AGENT_ID) return result('refused', 'close-source-self');
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!launcher.executable) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const run = options.run ?? ((args, timeout = 30_000) => execFileSync(launcher.executable, args,
    { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024 }));
  const readFile = options.readFile ?? readText;
  let observed;
  try { observed = JSON.parse(await run(['inspect', agent, '--json'])); }
  catch { return result('refused', 'close-source-unknown'); }
  if (!observed || observed.Id !== agent) return result('refused', 'close-source-unknown');
  if (observed.Archived === true) return result('refused', 'close-source-already-archived');
  if (!await closableExecutor(observed, change, repository)) return result('refused', 'close-source-not-executor');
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
