// Completion on a plan target (docs/completion.md): what `start completion` adds to the inputs, the route `accepted` (build the
// merge apart, move the default branch, then records, publication and cleanup), and the cost lines that start and status show.
// Every check comes before the first write; after the default branch moves nothing is refused, and the route can be taken
// again to finish.
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {join, sep} from 'node:path';
import {git, readAt, defaultRef, branchTip} from './git-store.mjs';
import {readRecord, commitRecords} from './store.mjs';
import {parseLedger, appendEntry} from './records.mjs';
import {CHANGE_PREFIX, RECORDS_BRANCH, capabilityFile, deliveredFile, planFile, planLedger, worktreeDir} from './paths.mjs';
import {parsePlan, parseCapability, applyDelivered} from './plan.mjs';
import {primaryTop, defaultOrHead, deliveredIds, openPlans, itemStates, worktreeOf, sessionOf} from './inputs.mjs';
import {policyOf, projectCheck, buildMerge, advance, publish, cleanup} from './integrate.mjs';
import {archiveWorkspace} from './launch.mjs';
import {loadPrices, costOf, usageOfTarget, costLine} from './usage.mjs';
import {refuse, trailersWhere, trailersOf, hv} from './action.mjs';
import {followUpsOf} from './follow-up.mjs';

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const firstLine = e => String(e?.message ?? e).split('\n')[0];
const sha = (repo, ref) => git(repo, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {soft: true})?.trim() || null;
const short = (repo, c) => git(repo, ['rev-parse', '--short', c], {soft: true})?.trim() || String(c).slice(0, 7);
const within = (path, dir) => !!path && !!dir && (path === dir || path.startsWith(dir.endsWith(sep) ? dir : dir + sep));
const BACK = 'Nothing was changed. Merge the default branch into the change and correct it, or take the route blocked.';

// The default branch's local name (as integrate.mjs takes it).
function defaultName(repo) {
  let name = defaultOrHead(repo).replace(/^refs\/heads\//, '');
  for (const r of (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean))
    if (name.startsWith(`${r}/`) && sha(repo, `refs/heads/${name.slice(r.length + 1)}`)) name = name.slice(r.length + 1);
  return name;
}

// ---- cost
export function planCostLine(ctx, t, text = null) {
  const {repo, kitRoot} = ctx;
  const refs = [`refs/heads/${CHANGE_PREFIX}${t.name}`, `refs/heads/${RECORDS_BRANCH}`, defaultOrHead(repo)];
  if (text === null) text = readAt(repo, refs.find(r => sha(repo, r)) ?? 'HEAD', planFile(t.name)) ?? readAt(repo, defaultOrHead(repo), planFile(t.name));
  const meaning = parsePlan(text ?? '').meaning, key = Object.keys(meaning).find(k => k.toLowerCase() === 'budget');
  const prices = loadPrices(kitRoot);
  return costLine(costOf(usageOfTarget(repo, refs, t.label), prices), prices, {budget: key ? collapse(meaning[key]) : null});
}
export const costBlock = (ctx, t) => ['## Cost', '', planCostLine(ctx, t, readAt(ctx.repo, 'HEAD', planFile(t.name))), ''].join('\n');

// ---- what start completion shows (docs/completion.md)
const deliveredText = r => [...r.added.map(a => `- add D${a.n}: ${a.text}`), ...r.changed.map(c => `- change D${c.n}: ${c.from} → ${c.to}`), ...r.removed.map(x => `- remove D${x.n}: ${x.text}`)];
export function completionBlocks(ctx, t) {
  const {repo} = ctx, L = [], text = readAt(repo, 'HEAD', planFile(t.name)) ?? '', plan = parsePlan(text);
  const cap = parseCapability(readRecord(repo, capabilityFile(t.capability)) ?? ''), item = cap.wanted.find(i => i.id === plan.item);
  L.push('## Done criteria', '');
  if (!item) L.push(`the wanted item ${plan.item || '(none)'} is not in the capability record`);
  else for (const c of item.doneWhen) L.push(`- ${c.n}. ${c.text}`, `  - Measured by: ${plan.measuredBy.find(m => m.n === c.n)?.text ?? 'no line in the plan'}`);
  let entries = [];
  try { entries = parseLedger(readFileSync(join(repo, planLedger(t.name)), 'utf8')).entries; } catch { /* none yet */ }
  L.push('', '## Evidence', '');
  const ev = entries.filter(e => hv(e, 'kind') === 'evidence');
  for (const e of ev) L.push(e.raw.replace(/\n+$/, ''), '');
  if (!ev.length) L.push('none', '');
  L.push('## Reviews', '');
  for (const kind of ['plan-review', 'delivery-review']) {
    const e = entries.filter(x => hv(x, 'kind') === kind).at(-1);
    L.push(e ? `- ${kind}: route ${hv(e, 'route')} · reviewer ${hv(e, 'reviewer') || '—'} · ${hv(e, 'summary')}` : `- ${kind}: none`);
  }
  L.push('', '## Delivered changes', '');
  const ref = defaultOrHead(repo), d = plan.delivered;
  if (d.none) L.push(`none, because ${d.noneReason || '(no reason)'}`);
  else {
    const r = applyDelivered(readAt(repo, ref, deliveredFile(t.capability)), d.ops, {capability: t.capability, plan: t.name});
    if (r.problems.length) L.push('These must be settled before the owner is asked: the route accepted will refuse.', ...r.problems.map(p => `- ${p}`));
    else L.push(...(deliveredText(r).length ? deliveredText(r) : ['none']));
  }
  const def = defaultName(repo), policy = policyOf(readAt(repo, ref, 'AGENTS.md')), remote = git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null;
  let check;
  try { const c = projectCheck(repo, 'HEAD'); check = c ? `${c.command.join(' ')} (limit ${c.timeout} s)` : 'no check declared'; } catch (e) { check = `${firstLine(e)}: the route accepted will refuse`; }
  const wt = worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`);
  L.push('', '## Follow-ups this change raised', '');
  const raised = followUpsOf(repo).filter(f => f.seenIn === t.name);
  for (const f of raised) L.push(`- ${f.id} · ${f.status} · for ${f.for} · ${f.summary}`);
  if (!raised.length) L.push('none');
  L.push('', '## What a yes sets going', '', `- merge ${CHANGE_PREFIX}${t.name} into ${def}`, `- check: ${check}`,
    `- publication: policy ${policy}: ${policy === 'manual' || !remote ? `nothing is pushed${remote ? '' : ' (no remote origin)'}` : `pushes ${def} and ${RECORDS_BRANCH} to origin, and deletes origin's ${CHANGE_PREFIX}${t.name}`}`,
    `- cleanup: the worktree ${wt ?? '(none)'}, the branch ${CHANGE_PREFIX}${t.name}${ctx.launcher ? `, the workspace ${t.capability} · ${plan.item}` : ''}`,
    '', costBlock(ctx, t));
  return L.join('\n');
}

// ---- the completion entry: its Integrated section is the command's
const INTEGRATED = '## Integrated';
function setIntegrated(raw, body) {
  const lines = raw.replace(/\n+$/, '').split('\n'), i = lines.indexOf(INTEGRATED);
  if (i < 0) return raw;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  return [...lines.slice(0, i + 1), body.replace(/\n+$/, ''), ...(j < 0 ? [] : ['', ...lines.slice(j)])].join('\n') + '\n';
}
export function completionEntry(raw, name) {
  const e = parseLedger(raw).entries[0], outcome = hv(e, 'outcome');
  if (outcome && ['accepted', 'not accepted'].includes(outcome) && outcome !== name && ['accepted', 'not accepted'].includes(name))
    throw refuse('draft-invalid', 'retry-safe', `plan-ledger.completion.md: its outcome is "${outcome}" but this call takes "${name}".`);
  return setIntegrated(raw, name === 'accepted' ? 'Written by the command when the merge is built.' : 'none: not integrated.');
}

// Under balanced or always, the merge is published, so it must not be built on a default that origin has moved past.
function upToDate(repo, def) {
  const policy = policyOf(readAt(repo, defaultOrHead(repo), 'AGENTS.md'));
  if (!['balanced', 'always'].includes(policy) || git(repo, ['remote', 'get-url', 'origin'], {soft: true}) === null) return;
  try {
    execFileSync('git', ['-C', repo, 'fetch', '-q', 'origin', def], {timeout: 60000, env: {...process.env, GIT_TERMINAL_PROMPT: '0'}, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
  } catch {
    throw refuse('remote-unreachable', 'owner-action', 'the policy publishes at completion and origin cannot be reached;', 'nothing was changed.');
  }
  const theirs = sha(repo, 'FETCH_HEAD'), mine = sha(repo, `refs/heads/${def}`);
  if (theirs && mine && theirs !== mine && git(repo, ['merge-base', '--is-ancestor', theirs, mine], {soft: true}) === null)
    throw refuse('default-behind', 'owner-action', `origin/${def} has commits the local ${def} does not; bring the local ${def} up to date (git pull --ff-only in ${primaryTop(repo)}), then take the route again.`, 'Nothing was changed.');
}

// ---- the route accepted, first call
export function accepted(ctx, {t, entries, message, report = null}) {
  const {repo} = ctx, branch = `${CHANGE_PREFIX}${t.name}`;
  const last = trailersOf(repo, `refs/heads/${branch}`, t.label);
  if (!last || last.action !== 'delivery-review' || last.route !== 'passed')
    throw refuse('not-next', 'stop', `completion follows delivery-review: passed, and the last route on ${branch} is ${last ? `${last.action}: ${last.route}` : 'none'}.`);
  // The owner decides the follow-ups this change raised before the merge (rules/follow-ups.md, "The owner decides, once").
  const offered = followUpsOf(repo).filter(f => f.seenIn === t.name && f.status === 'offered');
  if (offered.length) throw refuse('follow-ups-offered', 'owner-action', `follow-ups this change raised are still offered: ${offered.map(f => f.id).join(', ')}. Ask the owner about them once; for each, run govkit follow-up set <id> open --owner "<their words>" to take it up, or govkit follow-up set <id> dropped --owner "<their words>" to drop it; then take the route again.`, 'Nothing was changed.');
  const dirty = (git(repo, ['status', '--porcelain', '--untracked-files=no']) ?? '').split('\n').filter(Boolean).map(l => l.slice(3));
  if (dirty.length) throw refuse('dirty-worktree', 'stop', `the worktree has uncommitted changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; commit them through a route or put them back.`);
  const tip = sha(repo, `refs/heads/${branch}`), plan = parsePlan(readAt(repo, tip, planFile(t.name)) ?? ''), def = defaultName(repo);
  const mine = entries.filter(x => x.d.id === 'plan-ledger');
  upToDate(repo, def);
  const change = ({dir}) => {
    const dpath = join(dir, deliveredFile(t.capability));
    let text = null; try { text = readFileSync(dpath, 'utf8'); } catch { /* none yet */ }
    if (text !== git(dir, ['cat-file', 'blob', `HEAD:${deliveredFile(t.capability)}`], {soft: true})) throw new Error("the change's branch edits the Delivered file directly; Delivered lines change only through the plan's Delivered changes.");
    const ops = plan.delivered.none ? [] : plan.delivered.ops, r = applyDelivered(text, ops, {capability: t.capability, plan: t.name});
    if (r.problems.length) throw new Error(`the Delivered changes cannot be applied: ${r.problems.join('; ')}`);
    if (ops.length) { mkdirSync(join(dpath, '..'), {recursive: true}); writeFileSync(dpath, r.text); }
    const body = [`- Merged: ${short(repo, tip)} (${branch}) into ${def}`, ...deliveredText(r).map(l => l.replace(/^- (\w)/, (m, c) => `- ${c.toUpperCase()}`)),
      ...(ops.length ? [] : ['- Delivered: no change']), `- Wanted item delivered: ${plan.item}`].join('\n');
    const lpath = join(dir, planLedger(t.name));
    let ledger = null; try { ledger = readFileSync(lpath, 'utf8'); } catch { /* new */ }
    ledger = ledger ?? `# Plan ledger: ${t.name}\n`;
    for (const x of mine) ledger = appendEntry(ledger, x.d.entry === 'completion' ? setIntegrated(x.raw, body) : x.raw);
    mkdirSync(join(lpath, '..'), {recursive: true});
    writeFileSync(lpath, ledger);
    return {delivered: {added: r.added, changed: r.changed, removed: r.removed}};
  };
  const m = buildMerge({repo, plan: t.name, capability: t.capability, message, change, runCheck: true});
  if (!m.ok) {
    const detail = Array.isArray(m.detail) ? `the merge conflicts in ${m.detail.join(', ') || '(unknown paths)'}.` : `${String(m.detail ?? '').replace(/\s+$/, '')}`;
    if (['merge-conflict', 'check-failed', 'change-failed'].includes(m.code)) throw refuse(m.code, 'blocked', detail, BACK);
    throw refuse(m.code, 'stop', detail, 'Nothing was changed.');
  }
  if (report) {
    if (m.already) return report([`merge: already on ${def}`]);
    const d = deliveredText(m.delivered);
    return report([`merge: clean`, `check: ${m.check}`, ...(d.length ? d.map(l => `delivered: ${l.slice(2)}`) : ['delivered: no change'])], [`would commit on ${RECORDS_BRANCH}: ${capabilityFile(t.capability)}`, `would commit on ${def}: the merge of ${branch}`]);
  }
  if (m.already) return finish(ctx, t, {merge: m.merge, already: true});
  const a = advance({repo, base: m.base, merge: m.merge});
  if (!a.ok) {
    if (a.code === 'default-moved') throw refuse('default-moved', 'retry-safe', `${a.detail}; take the route again: the merge is built anew on the new tip.`, 'Nothing was changed.');
    if (a.code === 'primary-dirty') throw refuse('primary-dirty', 'owner-action', `the default branch's checkout ${primaryTop(repo)} has uncommitted changes, so it cannot be moved: ${a.detail}; commit or put them back there, then take the route again.`, 'Nothing was changed.');
    throw refuse(a.code, 'stop', a.detail, 'Nothing was changed.');
  }
  ctx.afterAdvance?.();   // a seam for tests: a call cut here is finished by the next one
  return finish(ctx, t, {merge: m.merge, how: a.how, check: m.check, delivered: m.delivered, item: plan.item});
}

// ---- the route accepted, when the merge is already on the default branch
export function finishedCompletion(ctx, t) {
  const local = `refs/heads/${defaultName(ctx.repo)}`, c = trailersWhere(ctx.repo, sha(ctx.repo, local) ? local : defaultOrHead(ctx.repo), '^Govkit-Action: completion$', x => x.action === 'completion' && x.route === 'accepted' && x.target === t.label);
  return c ? finish(ctx, t, {merge: c.commit, already: true}) : null;
}

// The `### …` block of an item removed from the Wanted part, or null when it is not there.
function withoutItem(text, id) {
  const lines = String(text ?? '').split('\n'), w = lines.findIndex(l => /^## Wanted\s*$/.test(l));
  if (w < 0) return null;
  let end = lines.findIndex((l, k) => k > w && /^## /.test(l)); if (end < 0) end = lines.length;
  for (let i = w + 1; i < end; i++) {
    if (!/^### /.test(lines[i])) continue;
    let j = i + 1; while (j < end && !/^### /.test(lines[j])) j++;
    const block = lines.slice(i, j).join('\n');
    if (new RegExp(`^- \\*\\*Id:\\*\\*\\s*\`?${id.replace(/[-]/g, '\\-')}\`?\\s*$`, 'm').test(block)) {
      const out = [...lines.slice(0, i), ...lines.slice(j)].join('\n').replace(/\n{3,}/g, '\n\n');
      return out.endsWith('\n') ? out : out + '\n';
    }
    i = j - 1;
  }
  return null;
}

function pushLines(repo, pub, {def, change} = {}) {
  const out = [];
  if (pub.skipped) {
    out.push(`not pushed: ${pub.skipped}`);
    if (/manual/.test(pub.skipped) && git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null && def)
      out.push(`  to publish: git push origin ${def} ${RECORDS_BRANCH}${change ? ` && git push origin --delete ${change}` : ''}`);
    return out;
  }
  if (pub.pushed.length) out.push(`pushed: ${pub.pushed.join(', ')}${pub.deleted.length ? `; deleted on origin: ${pub.deleted.join(', ')}` : ''}`);
  else if (pub.deleted.length) out.push(`deleted on origin: ${pub.deleted.join(', ')}`);
  for (const f of pub.failed) {
    if (/^not deleted/.test(f.why)) { out.push(`kept on origin: ${f.branch} (${f.why.replace(/^not deleted: /, '')})`); continue; }
    const del = /^delete failed/.test(f.why);
    out.push(`not pushed: ${f.branch ?? '?'}: ${f.why}${f.branch ? `; run: ${del ? `git push origin --delete ${f.branch}` : `git push origin ${f.branch}`}` : ''}`);
  }
  return out;
}
// Under the policy always, a route pushes the branches it committed to.
export function publishAlways(repo, branches) {
  if (!branches.length || policyOf(readAt(repo, defaultOrHead(repo), 'AGENTS.md')) !== 'always') return [];
  return pushLines(repo, publish({repo, policy: 'always', branches}));
}

// Steps 5 to 7: none refuses; each says what it did or left.
function finish(ctx, t, info) {
  const {repo} = ctx, primary = primaryTop(repo), def = defaultName(repo), defTip = sha(repo, `refs/heads/${def}`) ?? defaultOrHead(repo), branch = `${CHANGE_PREFIX}${t.name}`;
  const planNow = parsePlan(readAt(repo, defTip, planFile(t.name)) ?? ''), item = info.item ?? planNow.item, capability = planNow.capability || t.capability;
  const L = [info.already ? `merged: ${short(repo, info.merge)} into ${def} (by an earlier call)` : `merged: ${short(repo, info.merge)} into ${def} (${info.how})`];
  let changed = false;
  if (!info.already) {
    L.push(`check: ${info.check}`);
    const d = deliveredText(info.delivered);
    L.push(...(d.length ? d.map(l => `delivered: ${l.slice(2)}`) : ['delivered: no change']));
  }
  // 5. the item leaves Wanted on the records branch
  try {
    const subject = `completion: ${item} delivered (plan ${t.name})`;
    const earlier = sha(repo, `refs/heads/${RECORDS_BRANCH}`) ? (git(repo, ['log', '--format=%h%x00%s', `refs/heads/${RECORDS_BRANCH}`], {soft: true}) ?? '').split('\n').map(l => l.split('\0')).find(([, s]) => s === subject) : null;
    const capPath = capabilityFile(capability), text = earlier ? null : readRecord(repo, capPath), next = text === null ? null : withoutItem(text, item);
    if (earlier) L.push(`records: the item ${item} already left Wanted (${earlier[0]} on ${RECORDS_BRANCH})`);
    else if (next === null) L.push(`records: the item ${item} is not in Wanted; nothing to remove`);
    else {
      const session = sessionOf(ctx.env), msg = `completion: ${item} delivered (plan ${t.name})\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: ${t.label}\nGovkit-To: integrated\nGovkit-Session: ${session}\n`;
      const done = commitRecords({repo, files: [{path: capPath, content: next}], message: msg});
      changed = changed || !done.unchanged;
      L.push(`records: ${short(repo, done.commit)} on ${RECORDS_BRANCH}: the item ${item} removed from Wanted`);
    }
  } catch (e) { L.push(`records: not changed (${firstLine(e)}); take the route again to finish`); }
  // 6. publication
  try {
    const policy = policyOf(readAt(repo, defTip, 'AGENTS.md')), branches = [def, ...(sha(repo, `refs/heads/${RECORDS_BRANCH}`) ? [RECORDS_BRANCH] : [])];
    const pub = publish({repo, policy, branches, deleteRemote: [branch]});
    if (pub.deleted.length) changed = true;
    L.push(...pushLines(repo, pub, {def, change: branch}));
  } catch (e) { L.push(`not pushed: ${firstLine(e)}`); }
  // 7. cleanup, from the primary checkout (the caller may stand in the worktree being removed)
  const wt = worktreeOf(repo, branch), wtPath = wt ?? join(primary, worktreeDir(t.name)), removed = [], kept = [];
  try {
    if (wt && within(process.cwd(), wt)) process.chdir(primary);
    const cl = cleanup({repo: primary, plan: t.name});
    removed.push(...cl.removed); kept.push(...cl.kept.map(k => `${k.what} (${k.why})`));
    if (ctx.launcher) {
      const w = archiveWorkspace(ctx.launcher, {repo: primary, path: wtPath, title: `${capability} · ${item}`});
      if (w.archived) removed.push(`workspace ${capability} · ${item} (${w.id}, archived)`);
      else if (w.id) kept.push(`workspace ${w.id} (${w.why})`);
    }
    const drafts = join(wtPath, '.govkit', 'drafts', `plan-${t.name}`);
    if (existsSync(drafts)) { rmSync(drafts, {recursive: true, force: true}); removed.push(drafts); }
  } catch (e) { kept.push(`${branch} (${firstLine(e)})`); }
  if (removed.length) changed = true;
  L.push(`removed: ${removed.length ? removed.join(', ') : 'nothing'}`, ...kept.map(k => `kept: ${k}`));
  if (removed.some(p => within(ctx.cwd ?? repo, p) || within(repo, p))) L.push(`This folder was removed; go to ${primary}.`);
  if (info.already && !changed) L.push('Nothing was changed: the completion was already finished.');
  // What is now ready, the cost, and the end.
  L.push('', '## Now ready', '');
  try {
    const cap = parseCapability(readRecord(primary, capabilityFile(capability)) ?? ''), states = itemStates(cap, deliveredIds(primary, defTip, capability), openPlans(primary), capability);
    const ready = cap.wanted.filter(i => states.get(i.id) === 'ready').map(i => `- ${i.id}: ${i.title}`);
    L.push(...(ready.length ? ready : ['none']));
  } catch (e) { L.push(`unknown (${firstLine(e)})`); }
  L.push('');
  try { L.push(planCostLine({...ctx, repo: primary}, t, readAt(primary, defTip, planFile(t.name)))); } catch (e) { L.push(`cost so far: unknown (${firstLine(e)})`); }
  L.push(`next: integrated for ${t.label}`);
  return {output: L.join('\n') + '\n', to: 'integrated', merge: info.merge};
}
