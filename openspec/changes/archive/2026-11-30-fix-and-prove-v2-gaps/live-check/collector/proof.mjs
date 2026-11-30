// Task 4.2a's no-model proof of the review-collector fix (design D11, "The review-collector fix"). Reads saved logs only; no model,
// no Paseo. `node proof.mjs` prints each case and exits 1 on any failure.
//   cases 1-2: r1-v2-2's two saved collector inputs (log-1, log-2) and their packets. The old rule (the last marker pair anywhere in
//              the log) and the new rule (the final message only), each against the reviewer's real final text in its session jsonl.
//   case 3:    sameness: r1-v2-1's saved reviewer log(s): the new result equals the old result byte for byte, and equals the result
//              the planner was shown in its own transcript.
import {readFileSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), REPO = join(HERE, '../../../../..'), RES = join(HERE, '..', 'results');
const DP = await import(join(REPO, 'openspec-kit2/bin/lib/dispatch.mjs'));
const {BEGIN, END} = DP;
// F's extract (commit 0dfebe22f): the text between the last pair of markers anywhere in the log.
const oldExtract = log => { const s = String(log), b = s.lastIndexOf(BEGIN), e = b < 0 ? -1 : s.indexOf(END, b + BEGIN.length); return b < 0 || e < 0 ? null : s.slice(b + BEGIN.length, e).replace(/^\n/, '').replace(/\n$/, ''); };
const rows = f => readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const blocks = (f, role, type) => rows(f).filter(d => d.message?.role === role).flatMap(d => (Array.isArray(d.message.content) ? d.message.content : [{type: 'text', text: String(d.message.content)}]).filter(b => b.type === type).map(b => b.text));
const promptOf = f => blocks(f, 'user', 'text')[0];
const finalOf = f => { const t = blocks(f, 'assistant', 'text').at(-1); const b = t.lastIndexOf(BEGIN), e = t.indexOf(END, b + BEGIN.length); return t.slice(b + BEGIN.length, e).replace(/^\n/, '').replace(/\n$/, ''); };
const say = (...a) => console.log(...a);
const sessionsOf = dir => readdirSync(join(RES, dir, 'sessions')).filter(f => f.endsWith('.jsonl')).map(f => join(RES, dir, 'sessions', f));
let bad = 0;
const check = (ok, what) => { say(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) bad++; };
const head = t => JSON.stringify(String(t).slice(0, 60));

say('== cases 1-2: r1-v2-2');
const R2 = join(RES, 'r1-v2-2'), D = 'dispatch-reserved-zero-ports';
const dispatches = JSON.parse(readFileSync(join(R2, `${D}-dispatch.json`), 'utf8')).dispatches;
for (const n of [1, 2]) {
  const log = readFileSync(join(R2, `${D}-log-${n}.txt`), 'utf8'), packet = readFileSync(join(R2, `${D}-packet-${n}.md`), 'utf8');
  const sess = sessionsOf('r1-v2-2').find(f => f.includes(dispatches[n - 1].reference)), real = finalOf(sess), old = oldExtract(log), x = DP.extract(log, packet);
  say(`-- dispatch ${n}, reviewer ${dispatches[n - 1].reference}: real final text ${real.length} chars; old rule ${old === null ? 'nothing' : `${old.length} chars ${head(old)}`}; new rule ${x.ok ? `${x.text.length} chars ${head(x.text)}` : x.code}`);
  check(DP.hasResultPair(log, packet), `case ${n}: follow would collect (the final message holds a complete marker pair)`);
  check(x.ok && x.text === real, `case ${n}: the new extract equals the reviewer's real final text (session jsonl), byte for byte`);
  check(!x.ok || !/^1\. \.\.\.\n\.\.\.$/.test(x.text.trim()), `case ${n}: the new extract is not the quoted placeholder`);
  const thoughtPair = log.slice(log.indexOf('\n[Thought] ')).includes(BEGIN);
  say(`   the reasoning in this log ${thoughtPair ? 'quotes' : 'does not quote'} the marker pair; the old rule ${old === real ? 'also gave the real text' : old === null ? 'found no pair' : 'gave something else'}`);
  if (n === 2) check(old !== real && thoughtPair, 'case 2 is the defect: the old rule took the reasoning\'s placeholder, not the real text');
  // the final message not yet in the log: only the reasoning, which quotes the pair: nothing to collect
  const cut = log.slice(0, log.length - 0), noFinal = cut.slice(0, cut.indexOf(packet.replace(/\n+$/, '')) + packet.replace(/\n+$/, '').length) + cut.slice(cut.indexOf('\n[Thought] '));
  check(DP.hasResultPair(noFinal, packet) === false && DP.extract(noFinal, packet).code === 'result-missing', `case ${n}: the same log with the final message not yet in it holds no result (follow keeps waiting)`);
}

say('== case 3: sameness over r1-v2-1');
// What the old collector saved and showed the planner: the `result (saved to …)` text in the planner's tool results.
const planner = sessionsOf('r1-v2-1').map(f => blocks(f, 'toolResult', 'text').join('\n')).join('\n');
let seen = 0;
for (const sess of sessionsOf('r1-v2-1')) {
  const prompt = promptOf(sess);
  if (!prompt?.startsWith('# 1. The review contract')) continue;
  seen++;
  const id = sess.split('/').pop().slice(0, 8), saved = readFileSync(sess.replace('.jsonl', '.text.txt'), 'utf8'), real = finalOf(sess);
  check(planner.includes(real), `${id}: the old collector's result, as the planner was shown it, is the reviewer's real final text (${real.length} chars)`);
  let log = saved, how = 'the saved text log';
  if (!saved.trim()) {   // the harvest saved an empty text log for this reviewer: rebuild the logged layout from its session jsonl
    const thoughts = blocks(sess, 'assistant', 'thinking').join('\n\n'), fin = blocks(sess, 'assistant', 'text').at(-1);
    log = `[User] ${prompt}\n${fin}\n[Thought] ${thoughts}`; how = 'a log rebuilt from the session jsonl (its saved text log is empty); weaker evidence';
  }
  say(`-- ${id}: ${how}`);
  const old = oldExtract(log), x = DP.extract(log, prompt);
  check(log.startsWith(`[User] ${prompt}`), `${id}: the log starts with its prompt`);
  check(x.ok && old !== null && Buffer.from(x.text).equals(Buffer.from(old)), `${id}: the fixed collector yields the old result byte for byte (${x.ok ? x.text.length : x.code} chars)`);
  check(x.ok && x.text === real, `${id}: and it is the reviewer's real final text`);
  check(DP.hasResultPair(log, prompt), `${id}: follow would collect`);
}
check(seen === 2, `reviewers found in r1-v2-1: ${seen}`);

// A wider corpus, when it is still on disk: every collector input kept by earlier runs on this host, each with its packet.
import {existsSync} from 'node:fs';
const ROOT = '/tmp/osgk-session-1001';
if (existsSync(ROOT)) {
  let n = 0, same = 0, differ = 0, none = 0; const oddities = [];
  for (const d of readdirSync(ROOT).filter(x => x.startsWith('dispatch-'))) for (const f of readdirSync(join(ROOT, d)).filter(x => /^log-\d+\.txt$/.test(x))) {
    const k = f.match(/\d+/)[0], pf = join(ROOT, d, `packet-${k}.md`); if (!existsSync(pf)) continue;
    const log = readFileSync(join(ROOT, d, f), 'utf8'), packet = readFileSync(pf, 'utf8'), old = oldExtract(log), x = DP.extract(log, packet); n++;
    if (x.ok && old === x.text) same++; else if (x.ok) { differ++; oddities.push(`${d}/${f}`); } else none++;
  }
  say(`-- corpus (${ROOT}): ${n} saved collector inputs with their packets: new equals old ${same}, new differs from old ${differ}${differ ? ` (${oddities.join(', ')})` : ''}, new finds no result ${none}`);
}
say(bad ? `${bad} FAILED` : 'all passed');
process.exit(bad ? 1 : 0);
