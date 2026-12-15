// Findings in a plan's ledger (rules/findings.md): `govkit finding list` and `govkit finding settle`, and the reads the routes use.
// A finding is a body line `- [<status>] …`; it is numbered `<entry>.<n>`, n counting such lines in that entry.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, appendOnly, SEP} from './records.mjs';
import {planLedger} from './paths.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {targetOf, stageOf, checkout, draftDir, collapse} from './target.mjs';

import {SETTLES, TOUCHES, LINE, findingsOf as coreFindingsOf, roundsSince as coreRoundsSince, touchesOf, causeOf, groupRelated, unexplained as coreUnexplained, idOf, openLine} from './finding-core.mjs';
export {SETTLES, TOUCHES, touchesOf, causeOf, groupRelated, idOf, openLine};
export const findingsOf = (text, label = null) => coreFindingsOf(parseLedger, text, label);
export const roundsSince = text => coreRoundsSince(parseLedger, text);
export const unexplained = text => coreUnexplained(parseLedger, text);

export const readLedger = (repo, plan) => { try { return readFileSync(join(repo, planLedger(plan)), 'utf8'); } catch { return ''; } };
// The finding lines of the plan's drafts in the drafts folder, numbered by the draft's file name.
export function draftFindings(dir) {
  let files = []; try { files = readdirSync(dir).filter(f => /^plan-ledger\..*\.md$/.test(f)); } catch { /* none */ }
  return files.flatMap(f => { try { return findingsOf(readFileSync(join(dir, f), 'utf8'), f); } catch { return []; } });
}

function context(ctx, name) {
  const {repo} = ctx, t = targetOf(name), stage = stageOf(repo, t);
  if (stage !== 'open') throw refuse('not-open', 'stop', `findings are in the plan ledger of an open change, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet, so it has no ledger` : `there is no branch for ${t.label}`}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  return {repo, t, dir: draftDir(repo, t, stage)};
}
// ---- govkit finding list <plan>
export function list(ctx, {name}) {
  const {repo, t, dir} = context(ctx, name);
  const found = [...findingsOf(readLedger(repo, t.name)), ...draftFindings(dir)].filter(f => f.status === 'open' || f.status === 'note');
  return {output: (found.length ? found.map(f => `${idOf(f)} ${f.line}`) : ['none']).join('\n') + '\n', found};
}
// ---- govkit finding settle <plan> <entry>.<n> [<entry>.<n> …] <corrected|accepted|dropped> --touches <meaning|tasks|delivery> --why "<one line>"
// Rewrites each named line in the plan's ledger in the worktree; the next route commits it. `why`: one reason for all, or one for each id, in order.
// A line that is a note or already settled is skipped, and said so; nothing is written when no id can be settled, or one is no finding.
export function settle(ctx, {name, refs, ref, status, touches, why}) {
  const {repo, t} = context(ctx, name), ids = [].concat(refs ?? ref ?? []), whys = [].concat(why ?? []);
  if (!SETTLES.includes(status)) throw refuse('bad-status', 'retry-safe', `a finding is settled as ${SETTLES.join(', ')}, not "${status ?? ''}".`, NOTHING_WRITTEN);
  if (!TOUCHES.includes(touches)) throw refuse('bad-touches', 'retry-safe', `--touches is one of ${TOUCHES.join(', ')}${touches ? `, not "${touches}"` : ''}.`, NOTHING_WRITTEN);
  if (whys.length !== 1 && whys.length !== ids.length) throw refuse('bad-reason', 'retry-safe', `give one --why for all ${ids.length} findings, or one for each, in order; ${whys.length} were given.`, NOTHING_WRITTEN);
  const reasons = ids.map((_, i) => collapse(whys[whys.length === 1 ? 0 : i]));
  for (const [i, reason] of reasons.entries())
    if (reason === '' || /[\r\n]/.test(String(whys[whys.length === 1 ? 0 : i])) || /[<>]/.test(reason)) throw refuse('bad-reason', 'retry-safe', '--why is one line, with no "<" or ">": say why the finding is settled so.', NOTHING_WRITTEN);
  const first = readLedger(repo, t.name);
  let text = first;
  const skipped = [];
  const done = ids.map((ref, i) => {
    const m = /^(\d+)\.(\d+)$/.exec(String(ref ?? '')), found = findingsOf(text), f = m && found.find(x => x.entry === Number(m[1]) && x.n === Number(m[2]));
    if (!f) throw refuse('no-such-finding', 'retry-safe', `the plan ledger has no finding ${ref ?? ''}; the findings are ${found.map(idOf).join(', ') || 'none'} (govkit finding list ${t.name}).`, NOTHING_WRITTEN);
    if (f.status !== 'open') { skipped.push(`${ref} is already ${f.status}${f.status === 'note' ? ' (a note needs no settling)' : ''}`); return null; }
    const had = /touches: *([a-z ]+?)(?= · |$)/.exec(f.text)?.[1], claim = had ? f.text.replace(/touches: *[a-z ]+?(?= · |$)/, `touches: ${touches}${had === touches ? '' : ` (the reviewer said ${had})`}`) : `${f.text} · touches: ${touches}`;
    const now = `- [${status}] ${claim} · why: ${reasons[i]}`;
    // The ledger text with that one line replaced: entry pieces in order, the line found by counting the finding lines of its body.
    const ledger = parseLedger(text), e = ledger.entries.find(x => x.number === f.entry), lines = e.raw.split('\n');
    let n = 0, at = lines.indexOf('') + 1;
    for (; at < lines.length; at++) if (LINE.test(lines[at]) && ++n === f.n) break;
    lines[at] = now;
    text = (ledger.title === '' ? [] : [ledger.title]).concat(ledger.entries.map(x => x === e ? lines.join('\n') : x.raw)).join(SEP);
    return `${ref}: ${now}`;
  });
  if (!done.some(Boolean)) throw refuse('already-settled', 'retry-safe', `finding ${skipped[0]}.`, NOTHING_WRITTEN);
  const bad = appendOnly(first, text);
  if (bad.length) throw refuse('ledger-changed', 'stop', bad[0], NOTHING_WRITTEN);
  writeFileSync(join(repo, planLedger(t.name)), text);
  return {output: `${done.filter(Boolean).join('\n')}\n${skipped.length ? `skipped: ${skipped.join('; ')}\n` : ''}It is committed with the next route.\n`};
}
