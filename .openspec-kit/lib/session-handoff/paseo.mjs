import { execFileSync } from 'node:child_process';
import { mkdtemp, writeFile, rm, realpath } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectGitCheckout, inspectRegisteredWorktrees, parseProjectInventory, parseWorkspaceInventory,
  resolveProjectWorkspace, resolvePaseoLauncher } from '../governed-workspace.mjs';
import { handoffResult } from './index.mjs';

const HOLD = 'OSGK session-handoff launch. Take no action and reply only ready; your task arrives in the next message.';

const ENTRIES = new Set(['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review',
  'osgk-change-update', 'osgk-change-complete']);

/** The whole lifecycle packet: approval header, one routing line, and Initiate's confirmed meaning or owner feedback verbatim. */
export function composeLifecyclePacket({ approval, change, entry, branch, checkpoint, workspaceId, provider = 'pi', model, thinking,
  meaning, advisoryPacket, feedback }) {
  const parts = [`Launch approval: ${approval?.source} (${JSON.stringify(approval?.ownerWords)}) at ${approval?.handoff}, for change ${change} (submit --target ${change}) / ${entry} at ${branch}@${checkpoint} in workspace ${workspaceId ?? 'the change workspace'}.\nProvider/model/reasoning requested: ${provider}, ${model ?? 'unspecified'} / ${thinking ?? 'unspecified'}.\nThis approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.`,
    `Invoke the ${entry} skill (.agents/skills/${entry}/SKILL.md) for target ${change}.`];
  if (meaning) parts.push(`## Confirmed planning meaning\n\n${meaning}`);
  if (advisoryPacket) parts.push(`## External Governed Work Packet\n\n${advisoryPacket}`);
  if (feedback) parts.push(`## Owner feedback\n\n${feedback}`);
  return parts.join('\n\n');
}

/** Lifecycle-only launch. Review dispatch must add its own admission before using start. */
export async function startLifecycle(options) {
  const { repository, change, branch, checkpoint, entry, approval,
    provider = 'pi', model, thinking, platform = process.platform, env = process.env } = options;
  let packet = composeLifecyclePacket({ ...options, provider });
  const result = (status, reason, details = {}) => handoffResult('paseo', status, reason, packet, details);
  if (!ENTRIES.has(entry)) return result('refused', 'lifecycle-entry-unknown');
  if ((entry === 'osgk-change-initiate') !== Boolean(options.meaning)) return result('refused', 'meaning-only-and-always-for-initiate');
  if (options.advisoryPacket && entry !== 'osgk-change-initiate') return result('refused', 'meaning-only-and-always-for-initiate');
  if (platform !== 'linux') return result('fallback', 'linux-local-only');
  if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
  if (provider === 'pi-reviewer') return result('refused', 'reviewer-profile-not-for-lifecycle');
  if (!approval?.source || !approval?.ownerWords || !approval?.handoff || !entry || !change || branch !== `change/${change}` || !checkpoint) {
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
    packet = composeLifecyclePacket({ ...options, provider, workspaceId: workspace.workspaceId });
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
