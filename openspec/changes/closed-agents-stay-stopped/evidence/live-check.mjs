// Live check for task 4.1 of change closed-agents-stay-stopped. Run from the worktree root:
//   node openspec/changes/closed-agents-stay-stopped/evidence/live-check.mjs
// Starts two throwaway agents, closes them through the kit, calls the kit's reads and a delivery,
// and shows no process comes back; revives one directly, shows cleanup lists it; deletes both. Sends no signal.
import {execFileSync} from 'node:child_process';
import {readdirSync, readFileSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
const AD = await import(resolve('.openspec-kit/bin/lib/session-adapter.mjs'));
const {cleanupList} = await import(resolve('.openspec-kit/bin/lib/cleanup-list.mjs'));
const out = [], log = s => { out.push(s); console.log(s); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const scratch = mkdtempSync(join(tmpdir(), 'osgk-live-'));
const paseo = args => execFileSync('paseo', args, {encoding: 'utf8', cwd: scratch, stdio: ['ignore', 'pipe', 'pipe']});
const pids = id => readdirSync('/proc').filter(p => /^\d+$/.test(p)).filter(p => {
  try { return readFileSync(`/proc/${p}/environ`, 'utf8').split('\0').includes(`PASEO_AGENT_ID=${id}`); } catch { return false; } });
const ids = [];
for (const t of ['osgk-live-a', 'osgk-live-b']) {
  const r = JSON.parse(paseo(['run', '--provider', 'pi', '--model', 'claude-bridge/claude-haiku-5-5', '--title', t, '--json', '--wait-timeout', '5m', 'Reply with the single word ok.']));
  const id = r.id ?? r.agentId ?? r.agent?.id; ids.push(id);
  log(`started ${t}: ${id}; processes: ${pids(id).length}`);
}
for (const id of ids) log(`kit close ${id}: ${JSON.stringify(AD.stopAndArchive(id))}; isClosed ${AD.isClosed(id)}`);
await sleep(3000);
for (const id of ids) log(`after close ${id}: processes ${pids(id).length}`);
for (const id of ids) {
  const reply = AD.hostLastReply(id, null), lg = AD.hostLog(id, {full: true}), size = AD.recordSize(id, null), d = AD.deliver(id, 'hello');
  log(`kit reads ${id}: reply ${JSON.stringify(reply)}, log ${JSON.stringify(lg)}, recordSize ${size}, deliver ${JSON.stringify(d)}`);
}
await sleep(8000);
for (const id of ids) log(`8 s after the kit's calls ${id}: processes ${pids(id).length}; still archived ${AD.isClosed(id)}`);
paseo(['logs', ids[1]]);
await sleep(5000);
log(`direct paseo logs on ${ids[1]}: processes ${pids(ids[1]).length}`);
const listed = cleanupList({repo: process.cwd(), open: () => []}).items.filter(i => i.kind === 'archived agent');
log(`cleanup archived-agent items: ${JSON.stringify(listed.map(i => ({what: i.what, command: i.command})))}`);
log(`revived agent listed: ${listed.some(i => i.what.startsWith(ids[1]))}; first agent listed: ${listed.some(i => i.what.startsWith(ids[0]))}`);
for (const id of ids) { try { paseo(['delete', id]); log(`deleted ${id}`); } catch (e) { log(`delete ${id} failed: ${String(e.stderr ?? e).split('\n')[0]}`); } }
await sleep(3000);
for (const id of ids) log(`after delete ${id}: processes ${pids(id).length}`);
process.stdout.write('');
