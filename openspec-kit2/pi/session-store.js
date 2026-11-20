// The kit's Pi extension (design D5): storage only. An `osgk` command cannot call Pi's API, so it leaves a request file in
// the session's request folder; this extension applies each request in order on `session_start`, `before_agent_start` and
// every `tool_result`: one `pi.appendEntry("osgk.session", state)`, then `pi.setSessionName(name)` when the request has a
// name, then the request is deleted. A request that cannot be applied is renamed `<n>.failed`, and the tool result gains one
// line saying so. It writes `ready` on `session_start` and removes it on `session_shutdown`. It checks no label, reads no
// rule, decides nothing and registers no tool or command.
// Design D7 and D8 (the second way of task 1.2): on `session_start` it stores a state holding only the reference when the
// session has none; on `before_agent_start` it writes `busy` and remembers whether the prompt is a packet; on
// `agent_settled` it removes `busy` first, and, when a delivery waits or the turn was started by a packet, writes
// `settling` and starts `session.mjs settled` in a process of its own. That process waits until the harness reports the
// session idle, then delivers the packet or the notice through the adapter. It calls only appendEntry, setSessionName,
// exec and on.
import {existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync, chmodSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {requestDir, ENTRY_TYPE} from '../bin/lib/session-adapter.mjs';

export const VERSION = 'osgk-session-store/2';
export const PACKET_START = '[osgk session ';
const SESSION_SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'session.mjs');
export const FAILED = 'session-store-failed (stop): the session\'s label was not stored';

export default function sessionStore(pi, env = process.env, {node = process.execPath, script = SESSION_SCRIPT} = {}) {
  let dir = null, byPacket = false;
  const folder = ctx => {
    if (!dir) dir = requestDir(env.PASEO_AGENT_ID || ctx?.sessionManager?.getSessionId?.() || 'unknown', env);
    return dir;
  };
  const apply = ctx => {
    const d = folder(ctx);
    let names = [];
    try { names = readdirSync(d).filter(f => /^\d+\.json$/.test(f)).sort(); } catch { return 0; }
    let failed = 0;
    for (const f of names) {
      const p = join(d, f);
      try {
        const r = JSON.parse(readFileSync(p, 'utf8'));
        if (!r || typeof r.state !== 'object' || r.state === null) throw new Error('no state');
        pi.appendEntry(ENTRY_TYPE, r.state);
        if (r.name) pi.setSessionName(r.name);
        unlinkSync(p);
      } catch {
        failed++;
        try { renameSync(p, p.replace(/\.json$/, '.failed')); } catch {}
      }
    }
    return failed;
  };
  pi.on('session_start', async (_e, ctx) => {
    const d = folder(ctx);
    try { mkdirSync(d, {recursive: true, mode: 0o700}); chmodSync(d, 0o700); writeFileSync(join(d, 'ready'), VERSION + '\n'); } catch {}
    apply(ctx);
    // D8: a session the owner opened by hand stores a state holding only its reference, once.
    try {
      const entries = ctx?.sessionManager?.getEntries?.() ?? [];
      const ref = env.PASEO_AGENT_ID;
      if (ref && !entries.some(x => x.type === 'custom' && x.customType === ENTRY_TYPE)) pi.appendEntry(ENTRY_TYPE, {schema: 'osgk-session/v1', reference: ref, label: null, profile: null, startedBy: null});
    } catch {}
  });
  pi.on('before_agent_start', async (e, ctx) => {
    const d = folder(ctx);
    try { mkdirSync(d, {recursive: true, mode: 0o700}); writeFileSync(join(d, 'busy'), ''); } catch {}
    try { unlinkSync(join(d, 'returned')); } catch {}
    byPacket = String(e?.prompt ?? '').startsWith(PACKET_START);
    apply(ctx);
  });
  pi.on('agent_settled', async (e, ctx) => {
    const d = folder(ctx);
    try { unlinkSync(join(d, 'busy')); } catch {}
    let waiting = false;
    try { waiting = readdirSync(d).some(f => /^deliver-\d+\.json$/.test(f)); } catch {}
    const started = byPacket; byPacket = false;
    if (!waiting && !started) return;
    const ref = env.PASEO_AGENT_ID;
    if (!ref) return;
    try { writeFileSync(join(d, 'settling'), ''); } catch {}
    const file = ctx?.sessionManager?.getSessionFile?.() ?? '';
    const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
    const cmd = [node, script, 'settled', ref, file || '-', started ? 'packet' : 'other', e?.aborted ? 'aborted' : 'ended'].map(q).join(' ');
    try { await pi.exec('sh', ['-c', `nohup ${cmd} >/dev/null 2>&1 &`]); } catch { try { unlinkSync(join(d, 'settling')); } catch {} }
  });
  pi.on('tool_result', async (e, ctx) => {
    if (!apply(ctx)) return;
    return {content: [...(e.content ?? []), {type: 'text', text: FAILED}]};
  });
  pi.on('session_shutdown', async (_e, ctx) => { try { const r = join(folder(ctx), 'ready'); if (existsSync(r)) unlinkSync(r); } catch {} });
}
