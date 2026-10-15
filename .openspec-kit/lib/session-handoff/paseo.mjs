import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, writeFile, rm, realpath } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectGitCheckout, inspectRegisteredWorktrees, parseProjectInventory, parseWorkspaceInventory,
  resolveProjectWorkspace, resolvePaseoLauncher } from '../governed-workspace.mjs';
import { handoffResult } from './index.mjs';

const HOLD = 'OSGK session-handoff launch. Take no action and reply only ready; your task arrives in the next message.';

const ENTRIES = new Set(['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review',
  'osgk-change-update', 'osgk-change-complete']);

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
  sourceSession, feedback }) {
  const parts = [`Launch approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, for change ${change} (submit --target ${change}) / ${entry} at ${branch}@${checkpoint} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.`,
    `Invoke the ${entry} skill (.agents/skills/${entry}/SKILL.md) for target ${change}.`];
  if (sourceSession) {
    parts.push(`## Source session\n\nPaseo agent ${sourceSession.paseoAgentId ?? 'unknown'}; Pi session ${sourceSession.piSessionId ?? 'unknown'}, file ${sourceSession.sessionFile}. The owner's confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session.`);
  }
  if (feedback) parts.push(`## Owner feedback\n\n${feedback}`);
  return parts.join('\n\n');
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
    provider = 'pi', model, thinking, platform = process.platform, env = process.env } = options;
  const work = options.work === true;
  const sourceSession = work || entry === 'osgk-change-initiate' ? (options.readSource ?? readSourceSession)(env) : null;
  const compose = extra => (work ? composeWorkPacket : composeLifecyclePacket)({ ...options, provider, sourceSession, ...extra });
  let packet = compose({});
  const result = (status, reason, details = {}) => handoffResult('paseo', status, reason, packet, details);
  if (work && (entry || typeof options.task !== 'string' || !options.task.trim())) return result('refused', 'work-task-required-without-entry');
  if (!work && !ENTRIES.has(entry)) return result('refused', 'lifecycle-entry-unknown');
  if (entry === 'osgk-change-initiate' && !sourceSession) return result('fallback', 'source-session-unavailable');
  if (platform !== 'linux') return result('fallback', 'linux-local-only');
  if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
  if (provider === 'pi-reviewer') return result('refused', 'reviewer-profile-not-for-lifecycle');
  if (!model || !thinking) return result('refused', 'model-choice-required');
  if (!approval?.source || !approval?.ownerWords || !approval?.handoff || (!work && !entry) || !change || branch !== `change/${change}` || !checkpoint) {
    return result('refused', 'handoff-authority-or-identity-missing');
  }
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!launcher.executable) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const run = options.run ?? ((args, timeout = 30_000) => execFileSync(launcher.executable, args,
    { encoding: 'utf8', env, timeout, maxBuffer: 2 * 1024 * 1024 }));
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
    const args = ['run', '--background', '--json', '--workspace', workspace.workspaceId,
      '--title', options.title ?? approval.handoff, '--provider', provider];
    if (model !== undefined) args.push('--model', model);
    if (thinking !== undefined) args.push('--thinking', thinking);
    let started;
    try { started = JSON.parse(await run([...args, HOLD])); }
    catch { return result('ambiguous', 'start-unproved-no-retry'); }
    id = started.agentId;
    if (typeof id !== 'string' || !id) return result('ambiguous', 'start-identity-unavailable');
    try { await run(['wait', id, '--timeout', '30', '--json'], 35_000); }
    catch { return result('ambiguous', 'start-wait-failed-no-retry', { sessionId: id }); }
    const observed = JSON.parse(await run(['inspect', id, '--json']));
    if (observed.Id !== id || typeof observed.Cwd !== 'string' ||
        await realpath(observed.Cwd) !== await realpath(workspace.cwd)) {
      return result('refused', 'started-session-placement-mismatch', { sessionId: id, observed });
    }
    packet = compose({ workspaceId: workspace.workspaceId });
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
