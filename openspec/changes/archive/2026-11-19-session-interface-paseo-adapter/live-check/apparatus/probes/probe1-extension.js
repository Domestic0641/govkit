// Probe 1 (live-check.md section 5): records what the events carry, sends one message from the first
// agent_settled, starts a process from the second, and delivers any deliver-*.json file found at settle.
import {appendFileSync, mkdirSync, readdirSync, readFileSync, renameSync} from 'node:fs';
import {join} from 'node:path';
const OUT = '/home/ubuntu/.cache/osgk-work/sa-live/probe1';
const log = o => { try { mkdirSync(OUT, {recursive: true}); appendFileSync(join(OUT, 'events.jsonl'), JSON.stringify({t: Date.now(), ...o}) + '\n'); } catch {} };
export default function probe(pi) {
  let settled = 0;
  pi.on('session_start', async (e) => log({ev: 'session_start', reason: e?.reason, agent: process.env.PASEO_AGENT_ID ?? null}));
  pi.on('before_agent_start', async (e) => log({ev: 'before_agent_start', messageType: e?.messageType, firstLine: String(e?.prompt ?? '').split('\n')[0]}));
  pi.on('agent_settled', async (e, ctx) => {
    settled++;
    log({ev: 'agent_settled:begin', n: settled, aborted: e?.aborted ?? null, idle: ctx?.isIdle?.() ?? null});
    let delivered = [];
    try {
      for (const f of readdirSync(OUT).filter(f => /^deliver-\d+\.json$/.test(f)).sort()) {
        const p = join(OUT, f), q = p + '.taken';
        try { renameSync(p, q); delivered.push(JSON.parse(readFileSync(q, 'utf8')).text); } catch {}
      }
    } catch {}
    if (delivered.length) { pi.sendUserMessage(delivered.join('\n\n')); log({ev: 'delivered', count: delivered.length}); }
    else if (settled === 1) { pi.sendUserMessage('Reply with the single word again.'); log({ev: 'sent-again'}); }
    else if (settled === 2) {
      const r = await pi.exec('sh', ['-c', `nohup sh -c 'sleep 2; env | grep -E "^(PASEO|PI)_" > ${OUT}/process-env.txt; date +%s%3N > ${OUT}/process-ran.txt' >/dev/null 2>&1 &`]);
      log({ev: 'exec', code: r.code});
    }
    log({ev: 'agent_settled:end', n: settled});
  });
}
