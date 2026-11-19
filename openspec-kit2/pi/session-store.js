// The kit's Pi extension (C3a design D5; C3b design D10). An `osgk` command cannot call Pi's API, so it leaves a request file in
// the session's request folder; this extension applies each request in order on `session_start`, `before_agent_start` and
// every `tool_result`: one `pi.appendEntry("osgk.session", state)`, then `pi.setSessionName(name)` when the request has a
// name, then the request is deleted. A request that cannot be applied is renamed `<n>.failed`, and the tool result gains one
// line saying so. It writes `ready` on `session_start` and removes it on `session_shutdown`. It also delivers a card file an
// `osgk` command wrote for this session: on `tool_result`, after the requests, it replaces the content only of a result of the
// shell tool whose first line is `osgk-card: card-<digits>.md` naming the newest card file in this session's own request
// folder, with that file's text, whole. It checks no label, reads no rule, decides nothing and registers no tool or command.
import {existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync, chmodSync} from 'node:fs';
import {join} from 'node:path';
import {requestDir, ENTRY_TYPE} from '../bin/lib/session-adapter.mjs';
import {CARD_LINE, newestCard} from '../bin/lib/delivery.mjs';

export const VERSION = 'osgk-session-store/2';
export const FAILED = 'session-store-failed (stop): the session\'s label was not stored';

export default function sessionStore(pi, env = process.env) {
  let dir = null;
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
  });
  pi.on('before_agent_start', async (_e, ctx) => { apply(ctx); });
  // The card a shell result names on its first line, when it is the newest card file of this session's folder; else null.
  const cardFor = (e, ctx) => {
    if (e.toolName !== 'bash' || !Array.isArray(e.content) || e.content[0]?.type !== 'text') return null;
    const m = String(e.content[0].text).split('\n', 1)[0].trim().match(CARD_LINE), d = folder(ctx);
    if (!m || newestCard(d) !== m[1]) return null;
    try { return readFileSync(join(d, m[1]), 'utf8'); } catch { return null; }
  };
  pi.on('tool_result', async (e, ctx) => {
    const failed = apply(ctx), card = cardFor(e, ctx);
    if (!failed && card === null) return;
    const content = card === null ? (e.content ?? []) : [{type: 'text', text: card}];
    return {content: failed ? [...content, {type: 'text', text: FAILED}] : content};
  });
  pi.on('session_shutdown', async (_e, ctx) => { try { const r = join(folder(ctx), 'ready'); if (existsSync(r)) unlinkSync(r); } catch {} });
}
