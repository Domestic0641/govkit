// Findings in a plan's ledger (rules/findings.md): `govkit finding list` and `govkit finding settle`, and the reads the routes use.
// A finding is a body line `- [<status>] …`; it is numbered `<entry>.<n>`, n counting such lines in that entry.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, appendOnly} from './records.mjs';
import {planLedger} from './paths.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {targetOf, stageOf, checkout, draftDir, collapse} from './target.mjs';

import {SETTLES, TOUCHES, findingsOf as coreFindingsOf, withLine, idOf} from './finding-core.mjs';
import {readLedger} from './records.mjs';
import {git, asCommand, readsChanged} from './git-store.mjs';
import {hv} from './target-core.mjs';
export {readLedger, idOf};
export const findingsOf = (text, label = null) => coreFindingsOf(parseLedger, text, label);

const EVIDENCE = 'plan-ledger.evidence.md';
// The finding lines of the plan's drafts in the drafts folder (or only those whose file name matches `only`), numbered by the draft's file name.
export function draftFindings(dir, only = /^plan-ledger\..*\.md$/) {
  let files = []; try { files = readdirSync(dir).filter(f => only.test(f)); } catch { /* none */ }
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
// ---- govkit finding settle <plan> <entry>.<n> [<entry>.<n> …] <corrected|accepted|dropped> --touches <meaning|tasks|delivery> --why "<one line>" [--owner "<their words>"]
// Rewrites each named line in the plan's ledger in the worktree, or in the evidence draft; the next route commits it. `why`: one reason for all, or one for each id, in order.
// Accepting an answer of a delivery review's `## Shape` leaves a rule not met, so it takes the owner's words, kept on the line.
// A line that is a note or already settled is skipped, and said so; nothing is written when no id can be settled, or one is no finding.
const isDelivery = (text, f) => {
  if (f.entry === EVIDENCE) return false;
  const e = parseLedger(text).entries.find((x, k) => (x.number ?? k + 1) === f.entry);
  return !!e && hv(e, 'kind') === 'delivery-review';
};
const settleInCommand = asCommand(settle); export {settleInCommand as settle};
function settle(ctx, {name, refs, ref, status, touches, why, owner}) {
  const {repo, t, dir} = context(ctx, name), ids = [].concat(refs ?? ref ?? []), whys = [].concat(why ?? []);
  if (!SETTLES.includes(status)) throw refuse('bad-status', 'retry-safe', `a finding is settled as ${SETTLES.join(', ')}, not "${status ?? ''}".`, NOTHING_WRITTEN);
  if (!TOUCHES.includes(touches)) throw refuse('bad-touches', 'retry-safe', `--touches is one of ${TOUCHES.join(', ')}${touches ? `, not "${touches}"` : ''}.`, NOTHING_WRITTEN);
  if (whys.length !== 1 && whys.length !== ids.length) throw refuse('bad-reason', 'retry-safe', `give one --why for all ${ids.length} findings, or one for each, in order; ${whys.length} were given.`, NOTHING_WRITTEN);
  const reasons = ids.map((_, i) => collapse(whys[whys.length === 1 ? 0 : i]));
  for (const [i, reason] of reasons.entries())
    if (reason === '' || /[\r\n]/.test(String(whys[whys.length === 1 ? 0 : i])) || /[<>]/.test(reason)) throw refuse('bad-reason', 'retry-safe', '--why is one line, with no "<" or ">": say why the finding is settled so.', NOTHING_WRITTEN);
  const first = readLedger(repo, t.name), draft = join(dir, EVIDENCE);
  let text = first, drafted = null, committed = false;
  try { drafted = readFileSync(draft, 'utf8'); } catch { /* no evidence draft */ }
  const written = drafted, skipped = [];
  const done = ids.map((ref, i) => {
    const found = [...findingsOf(text), ...findingsOf(drafted ?? '', EVIDENCE)], f = found.find(x => idOf(x) === String(ref));
    if (!f) throw refuse('no-such-finding', 'retry-safe', `the plan ledger and its evidence draft have no finding ${ref ?? ''}; the findings are ${found.map(idOf).join(', ') || 'none'} (govkit finding list ${t.name}).`, NOTHING_WRITTEN);
    if (f.status !== 'open') { skipped.push(`${ref} is already ${f.status}${f.status === 'note' ? ' (a note needs no settling)' : ''}`); return null; }
    const had = /touches: *([a-z ]+?)(?= · |$)/.exec(f.text)?.[1], claim = had ? f.text.replace(/touches: *[a-z ]+?(?= · |$)/, `touches: ${touches}${had === touches ? '' : ` (the reviewer said ${had})`}`) : `${f.text} · touches: ${touches}`;
    const delivery = isDelivery(text, f);
    if (status === 'corrected' && delivery) {
      const where = /\s*·\s*elsewhere:\s*(.*)$/i.exec(reasons[i])?.[1]?.replace(/[.!?,;\s]+$/g, '').trim() ?? '';
      if (!where || /^(none|no|nothing|nowhere|n\/a)$/i.test(where)) throw refuse('needs-elsewhere', 'retry-safe', `finding ${ref} is from a delivery review: say where else you looked for the same fault. End --why with \`· elsewhere: <where you looked, and what you found>\`.`, NOTHING_WRITTEN);
    }
    let said = '';
    if (status === 'accepted' && delivery) {
      const words = String(owner ?? '').trim();
      if (!words || /[\r\n<>]/.test(words)) throw refuse('needs-owner', 'owner-action', `finding ${ref} stops delivery: ask the owner whether to leave it as a known limit, then pass --owner "<their words>" (one line, with no "<" or ">").`, NOTHING_WRITTEN);
      said = ` · owner: "${words}"`;
      committed = true;
    }
    const now = `- [${status}] ${claim} · why: ${reasons[i]}${said}`;
    const k = found.filter(x => (x.entry === EVIDENCE) === (f.entry === EVIDENCE)).indexOf(f);
    if (f.entry === EVIDENCE) drafted = withLine(drafted, k, now); else text = withLine(text, k, now);
    return `${ref}: ${now}`;
  });
  if (!done.some(Boolean)) throw refuse('already-settled', 'retry-safe', `finding ${skipped[0]}.`, NOTHING_WRITTEN);
  const bad = appendOnly(first, text);
  if (bad.length) throw refuse('ledger-changed', 'stop', bad[0], NOTHING_WRITTEN);
  if (text !== first) writeFileSync(join(repo, planLedger(t.name)), text);
  if (drafted !== written) writeFileSync(draft, drafted);
  if (committed && text !== first) {
    git(repo, ['add', '--', planLedger(t.name)]);
    git(repo, ['commit', '-q', '-F', '-', '--', planLedger(t.name)], {input: `finding: accepted (${t.label})\n`});
    readsChanged();
  }
  return {output: `${done.filter(Boolean).join('\n')}\n${skipped.length ? `skipped: ${skipped.join('; ')}\n` : ''}${committed ? 'Committed.' : 'It is committed with the next route.'}\n`};
}
