import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { mkdtemp, writeFile, rm, realpath } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectGitCheckout, inspectRegisteredWorktrees, parseProjectInventory, parseWorkspaceInventory,
  resolveProjectWorkspace, resolvePaseoLauncher } from '../governed-workspace.mjs';
import { handoffResult } from './index.mjs';
import { snapshotRepository, compareSnapshots } from './snapshot.mjs';

const HOLD = 'OSGK session-handoff launch. Take no action and reply only ready; your task arrives in the next message.';
export const REVIEWER_FLAGS = Object.freeze(['--no-extensions', '--extension', null, '--no-skills', '--no-prompt-templates',
  '--no-context-files', '--no-mcp', '--no-themes', '--tools', 'read,grep,find,ls']);
export const REVIEW_LABEL = 'paseo-session: contained (pi-reviewer)';
const OPEN = '<<<OSGK-REVIEW-RESULT'; const CLOSE = 'OSGK-REVIEW-RESULT>>>';
const CEILING_SECONDS = 600; const MAX_RESULT = 256 * 1024;

/** Configured read-only check (owner option B): no probe record, versions or digests. */
export function checkReviewerProfile(config) {
  const providers = config?.agents?.providers ?? {};
  const profile = providers['pi-reviewer']; const pi = providers.pi;
  if (!profile) return { ok: false, reason: 'reviewer-profile-missing' };
  if (profile.paseoTools?.enabled !== false) return { ok: false, reason: 'reviewer-paseo-tools-not-disabled' };
  if (profile.env !== undefined) return { ok: false, reason: 'reviewer-env-present' };
  const command = profile.command;
  if (!Array.isArray(command) || command.length !== REVIEWER_FLAGS.length + 1) return { ok: false, reason: 'reviewer-flags-differ' };
  if (!Array.isArray(pi?.command) || command[0] !== pi.command[0]) return { ok: false, reason: 'reviewer-binary-differs' };
  for (let i = 0; i < REVIEWER_FLAGS.length; i++) {
    if (REVIEWER_FLAGS[i] !== null && command[i + 1] !== REVIEWER_FLAGS[i]) return { ok: false, reason: 'reviewer-flags-differ' };
  }
  const bridge = command[3];
  if (typeof bridge !== 'string' || !bridge.startsWith('/') || !existsSync(bridge)) return { ok: false, reason: 'reviewer-bridge-entry-missing' };
  return { ok: true, bridge };
}

/** The last marked block after the packet is the one result; anything else is malformed. */
export function extractReviewResult(log, packetTail) {
  const after = packetTail ? log.slice(log.lastIndexOf(packetTail) + packetTail.length) : log;
  const start = after.lastIndexOf(OPEN); const end = after.lastIndexOf(CLOSE);
  if (start < 0 || end < start) return null;
  const text = after.slice(start + OPEN.length, end).trim();
  return text && Buffer.byteLength(text) <= MAX_RESULT ? text : null;
}

/** One fresh pi-reviewer session: check, start, deliver, wait, collect, end, post-check. */
export async function startReview(options) {
  const { packet, repository, change, branch, checkpoint, choice, model, thinking, needsPublication,
    platform = process.platform, env = process.env } = options;
  const result = (status, reason, details = {}) => handoffResult('paseo-review', status, reason, packet,
    { ...details, ...(status === 'completed' ? {} : { externalReviewer: true, askBeforePublication: Boolean(needsPublication) }) });
  if (choice === 'external') return result('fallback', 'external-choice');
  if (choice !== 'local' || !model) return result('refused', 'local-choice-and-pair-required');
  if (platform !== 'linux') return result('fallback', 'linux-local-only');
  if (env.PASEO_HOST || options.host) return result('refused', 'remote-or-explicit-host-unsupported');
  if (!change || branch !== `change/${change}` || !checkpoint) return result('refused', 'review-identity-missing');
  let config;
  try { config = options.config ?? JSON.parse(readFileSync(join(env.HOME ?? homedir(), '.paseo', 'config.json'), 'utf8')); }
  catch { return result('fallback', 'reviewer-profile-unreadable'); }
  const profile = (options.checkProfile ?? checkReviewerProfile)(config);
  if (!profile.ok) return result('fallback', profile.reason);
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!launcher.executable) return result('fallback', launcher.error ?? 'launcher-unavailable');
  const run = options.run ?? ((args, timeout = 30_000) => execFileSync(launcher.executable, args,
    { encoding: 'utf8', env, timeout, maxBuffer: 4 * 1024 * 1024 }));
  const snapshot = options.snapshot ?? snapshotRepository;
  let id; let workspace;
  const end = async () => { try { await run(['stop', id]); } catch {} try { await run(['archive', id]); } catch {} };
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
    workspace = resolved.workspace;
    if (workspace.title !== branch || workspace.isolation !== 'worktree') return result('refused', 'workspace-identity-mismatch');
    const before = await snapshot(workspace.cwd);
    const args = ['run', '--background', '--json', '--workspace', workspace.workspaceId,
      '--title', `OSGK isolated review ${change}`, '--provider', 'pi-reviewer', '--model', model];
    if (thinking !== undefined) args.push('--thinking', thinking);
    let started;
    try { started = JSON.parse(await run([...args, HOLD])); }
    catch { return result('ambiguous', 'start-unproved-no-retry'); }
    id = started.agentId;
    if (typeof id !== 'string' || !id) return result('ambiguous', 'start-identity-unavailable');
    const began = Date.now();
    try { await run(['wait', id, '--timeout', '30', '--json'], 35_000); }
    catch { await end(); return result('ambiguous', 'start-wait-failed-no-retry', { sessionId: id }); }
    const observed = JSON.parse(await run(['inspect', id, '--json']));
    if (observed.Id !== id || typeof observed.Cwd !== 'string' ||
        await realpath(observed.Cwd) !== await realpath(workspace.cwd)) {
      await end(); return result('refused', 'started-session-placement-mismatch', { sessionId: id });
    }
    const instructions = `Isolated Stage 1 review for change ${change} at ${branch}@${checkpoint}. You are read-only and advisory.\nWhen finished, reply with your complete result between a line ${OPEN} and a line ${CLOSE}.\n\n`;
    const tail = `${packet.slice(-200)}`;
    const directory = await mkdtemp(join(tmpdir(), 'osgk-review-'));
    try {
      const path = join(directory, 'packet.txt');
      await writeFile(path, instructions + packet, { mode: 0o600 });
      await run(['send', id, '--prompt-file', path, '--no-wait']);
    } finally { await rm(directory, { recursive: true, force: true }); }
    const remaining = Math.max(1, CEILING_SECONDS - Math.ceil((Date.now() - began) / 1000));
    try { await run(['wait', id, '--timeout', String(remaining), '--json'], (remaining + 5) * 1000); }
    catch { await end(); return result('ambiguous', 'review-timeout', { sessionId: id }); }
    const text = extractReviewResult(String(await run(['logs', id, '--filter', 'text'], 60_000)), tail);
    await end();
    if (!text) return result('refused', 'review-result-malformed', { sessionId: id });
    const check = compareSnapshots(before, await snapshot(workspace.cwd));
    if (check.status !== 'completed') return result('refused', 'review-post-check-failed', { sessionId: id, differences: check.differences });
    return result('completed', 'review-collected', { sessionId: id, workspaceId: workspace.workspaceId, label: REVIEW_LABEL,
      requested: { provider: 'pi-reviewer', model, thinking: thinking ?? null }, review: text, limitation: check.limitation });
  } catch (error) {
    if (id) await end();
    return result(id ? 'ambiguous' : 'fallback', 'paseo-operation-failed', { sessionId: id ?? null,
      diagnostic: error.code ?? 'invalid-or-unavailable-cli-result' });
  }
}
