// Standalone research hand-over and return commit, separate from change-scoped hand.mjs flows.
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {renderCard} from './render.mjs';
import {newEntry, parseLedger, validateEntry} from './records.mjs';
import {HAND} from './paths.mjs';
import {primaryTop, today, sessionOf, defaultOrHead, shortRef} from './inputs.mjs';
import {shownPath, ensureExcluded} from './target.mjs';
import {commitOf} from './git-store.mjs';
import {UNIT_WORKFLOW} from './models.mjs';
import {resolveRole, hasModel, startWorker, workerState, lastWords, usageOf, ownSession, operationsOf, setWakeup, closeSession} from './launch.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv} from './target-core.mjs';
import {fence, normalResult, splitPacket, sizeOf, STARTING_MINUTES, expectedWords, resultProblem, resultSummary, closeDecision} from './hand-core.mjs';
import {commitStandaloneResearch} from './research-store.mjs';

const firstLine = e => String(e?.message ?? e).split('\n')[0];
const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };
const writeJson = (p, o) => writeFileSync(p, JSON.stringify(o, null, 2) + '\n');
const stamp = () => new Date().toISOString().replace(/\D/g, '').slice(0, 14);
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms));
const dropParts = folder => { try { for (const f of readdirSync(folder)) if (/^packet\.\d+\.md$/.test(f)) rmSync(join(folder, f)); } catch { /* none */ } };
const timerRecord = r => ({ids: r.ids, first: r.times[0].toISOString(), times: r.times.map(x => x.toISOString()), timeZone: r.timeZone, expires: r.expires.toISOString()});

const standaloneWakePrompt = id => `The standalone research worker ${id} has not come back by twice its expected time. Run govkit next --timed and do what it says.`;

export function handStandaloneResearch(ctx, {questionRaw, summary, wait = false, timeout = 540, concerns = 'research'} = {}) {
  const {repo, kitRoot, env} = ctx, l = ctx.launcher;
  if (!l) throw refuse('no-launcher', 'stop', 'this call has no launcher, so no worker can be started.', NOTHING_WRITTEN);
  const doc = load(kitRoot);
  const top = primaryTop(repo);
  let role;
  try { role = resolveRole(kitRoot, UNIT_WORKFLOW.research, {repo: top, env, unit: 'research'}); }
  catch (e) { throw refuse('bad-model-choice', 'stop', `a model choice cannot be used: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  if (hasModel(l, role) === false) throw refuse('no-such-model', 'stop', `the host does not offer ${role.model} on provider ${role.provider}.`, NOTHING_WRITTEN);

  ensureExcluded(top);
  mkdirSync(join(top, HAND), {recursive: true});
  let id = `research-${stamp()}`, folder = join(top, HAND, id);
  for (let k = 2; ; k++) {
    try { mkdirSync(folder); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    id = `research-${stamp()}-${k}`; folder = join(top, HAND, id);
  }

  const questionPath = join(folder, 'question.md');
  const packetPath = join(folder, 'packet.md');
  const resultPath = join(folder, 'result.md');
  const logFile = join(folder, 'worker.log');
  writeFileSync(questionPath, questionRaw);

  const head = commitOf(top, 'HEAD');
  const base = shortRef(top, defaultOrHead(top));
  const session = sessionOf(env);
  const header = {answers: '1', action: 'standalone', route: 'pending', date: today(), session, base, concerns};
  const skeleton = newEntry(kitRoot, 'research', 'report', header).replace(/\n+$/, '') + '\n';
  const inputs = [
    '# Inputs', '',
    '- Target: standalone research',
    '- Unit: research',
    `- Work in: ${top}`,
    '- Commit nothing in the change worktree.',
    `- Write your result to: ${resultPath}`,
    '- The entry to fill is the last section of this packet, "Result to fill".', '',
    'The result is the entry in that section, filled in. Keep every header line as given; fill `summary` and the lines after `base`. The command writes `authority`.', '',
    '## The unit', '',
    '### Question 1', '',
    fence(questionRaw).join('\n'), '',
  ].join('\n');
  const result = [
    '## Result to fill', '',
    'The result file is plain text that begins with the line "entry:"; do not put it in a code fence.', '',
    ...fence(skeleton), '',
  ].join('\n');
  const card = renderCard(doc, 'worker', kitRoot, {whole: true, only: [], standards: [], given: []});
  const body = card.replace('<!-- slot: inputs -->', () => inputs.replace(/\n+$/, '\n')).replace(/\n*$/, '\n\n');
  const packet = body + result;
  writeFileSync(packetPath, packet);
  const parts = splitPacket(body, result), partPaths = parts.length > 1 ? parts.map((_, k) => join(folder, `packet.${k + 1}.md`)) : [];
  partPaths.forEach((f, k) => writeFileSync(f, parts[k]));

  const title = `research · standalone${summary ? ` · ${summary}` : ''}`;
  const me = ownSession(l, env), tell = !wait && me && operationsOf(l).startNotify === true ? me.id : null;
  const expected = {minutes: STARTING_MINUTES.research ?? 10, source: 'starting figure', n: 0};
  const startedAt = new Date().toISOString();
  const baseRecord = {
    id, standalone: true, unit: 'research', action: 'standalone', target: 'standalone research', plan: null,
    numbers: [1], head, assignment: null, concerns,
    role: role.role, profile: role.profile ?? null, profileWhy: role.profileWhy ?? null,
    provider: role.provider, providerLevel: role.providerLevel,
    model: role.model, modelLevel: role.modelLevel,
    thinking: role.thinking, thinkingLevel: role.thinkingLevel,
    launcher: l.kind, started: startedAt, logFile, expected,
  };

  let ref, started0;
  try {
    writeJson(join(folder, 'hand.json'), {...baseRecord, workspace: null, state: 'launching', why: 'the launcher was invoked and has not answered'});
    started0 = startWorker(l, {
      worker: true, child: !!me, notify: tell, workspace: null, cwd: top, primaryResearch: true, title,
      provider: role.provider, model: role.model, thinking: role.thinking,
      labels: {'govkit-plan': 'standalone', 'govkit-unit': 'research', 'govkit-hand': id},
      prompt: `Read the file ${packetPath} in full and do exactly what it says. Commit nothing in the change worktree. ${sizeOf(packet, partPaths)} When you are done, write the result file it names and reply with one line.`,
      logFile, env,
    });
    ref = started0.ref;
  } catch (e) {
    if (e?.uncertain) {
      writeJson(join(folder, 'hand.json'), {...baseRecord, workspace: null, state: 'unknown', why: `the start may have happened: ${firstLine(e)}`});
      throw refuse('launch-uncertain', 'stop', `the worker may have started; look in Paseo for a session labelled govkit-hand=${id} before handing again.`, `The hand ${id} was written in state unknown.`);
    }
    rmSync(folder, {recursive: true, force: true});
    throw refuse('launch-failed', 'stop', `the worker could not be started: ${firstLine(e)}.`, NOTHING_WRITTEN);
  }

  const record = {
    ...baseRecord, ref, workspace: started0.workspace ?? null, state: 'running', session: me?.id ?? null,
    ...(tell ? {notice: started0.notice === true, ...(started0.notice === true ? {} : {noticeWhy: started0.noticeWhy ?? 'not said'})} : {}),
  };
  let timer = null;
  if (!wait && me && operationsOf(l).wakeup === true) {
    const firstAt = new Date(Date.now() + 2 * expected.minutes * 60_000);
    timer = setWakeup(l, {
      session: me.id, first: firstAt, every: 10, within: 60,
      name: `check · research · standalone`, env,
      prompt: standaloneWakePrompt(id),
    });
    if (timer.ok) record.wakeups = timerRecord(timer);
    else record.wakeupWhy = timer.why;
  }
  const file = join(folder, 'hand.json');
  writeJson(file, record);

  const output = [
    `handed: ${id}`,
    `worker: ${title}`,
    `session: ${ref}`,
    `model: ${role.model} · ${role.thinking}`,
    `expected: ${expected.minutes} minutes (${expectedWords('research', expected)})`,
    `packet: ${shownPath(ctx, packetPath)}`,
  ].join('\n') + '\n';

  if (wait) {
    const until = Date.now() + Number(timeout) * 1000, pollMs = ctx.pollMs ?? 5000;
    let s = {state: 'unknown', cost: null, detail: ''};
    for (;;) {
      s = workerState(l, ref);
      if (s.state !== 'running' && s.state !== 'unknown') break;
      if (Date.now() >= until) return {output: output + `${id}: still running after ${timeout} s (session ${ref})\n`, id, state: 'running'};
      sleep(Math.min(pollMs, until - Date.now()));
    }
    const taken = takeInStandalone(ctx, {repo: top, folder, file, id, s});
    return {output: output + taken.output, id, state: taken.state, committedEntries: taken.committedEntries};
  }
  return {output, id, state: 'running'};
}

export function takeInStandalone(ctx, {repo, folder, file, id, s, came}) {
  const l = ctx.launcher, h = readJson(file);
  if (!h) throw refuse('no-such-hand', 'retry-safe', `there is no hand ${id} in ${join(repo, HAND)}.`, NOTHING_WRITTEN);
  if (h.state === 'returned') {
    const nums = h.committedEntries ? `#${h.committedEntries.question}, #${h.committedEntries.report}` : 'committed';
    return {output: `${id}: returned (${nums})\n`, state: 'returned', filed: false, committedEntries: h.committedEntries ?? null};
  }
  const repairing = h.state === 'failed' && h.awaitingResult === true;
  if (h.state !== 'running' && h.state !== 'unknown' && !repairing) {
    return {output: `${id}: ${h.state}${h.why ? `: ${h.why}` : ''}\n`, state: h.state, filed: false};
  }

  let text = null;
  try { text = normalResult(readFileSync(join(folder, 'result.md'), 'utf8')); } catch { /* absent */ }
  const usage = h.ref && l ? usageOf(l, h.ref) : null, kept = usage ? {usage} : {};

  let why = resultProblem(h, text);
  if (!why) {
    let entries;
    try { entries = parseLedger(text).entries; } catch (e) { why = `the result does not parse as ledger entries: ${firstLine(e)}`; }
    if (!why) {
      const problems = validateEntry(ctx.kitRoot, entries[0]);
      if (problems.length) why = `the returned report is invalid: ${problems.join('; ')}`;
    }
  }
  if (why) {
    if (repairing) return {output: `${id}: failed: ${why}\n`, state: 'failed', filed: false};
    const words = h.ref && l ? lastWords(l, h.ref, {logFile: h.logFile}) : '';
    writeJson(file, {...h, state: 'failed', why, awaitingResult: true, workerState: s?.state, cost: s?.cost ?? null, ...kept, ended: new Date().toISOString()});
    dropParts(folder);
    return {output: [`${id}: failed: ${why}`, `worker: ${s?.state ?? 'unknown'}${s?.detail ? ` (${s.detail})` : ''}`, 'last words:', words.trimEnd() || '(none)'].join('\n') + '\n', state: 'failed', filed: false};
  }

  let questionRaw = null;
  try { questionRaw = readFileSync(join(folder, 'question.md'), 'utf8'); } catch { /* absent */ }
  if (!questionRaw) {
    const missing = 'question.md is missing from the hand folder';
    writeJson(file, {...h, state: 'failed', why: missing, awaitingResult: true, workerState: s?.state, cost: s?.cost ?? null, ...kept, ended: new Date().toISOString()});
    dropParts(folder);
    return {output: `${id}: failed: ${missing}\n`, state: 'failed', filed: false};
  }

  const {questionNum, reportNum} = commitStandaloneResearch(primaryTop(repo), {
    questionRaw,
    reportRaw: text,
    date: hv(parseLedger(text).entries[0], 'date') || today(),
    session: h.session ?? sessionOf(ctx.env),
    concerns: h.concerns ?? 'research',
  });

  const {why: wasWhy, awaitingResult: wasAwaiting, ...base} = h;
  let closed = h.closed === true;
  const closeLines = [];
  if (h.ref && !closed) {
    const before = closeDecision({style: 'filed', id, unit: h.unit, closed, ref: h.ref, hasLauncher: !!l});
    if (before.call) {
      const result = closeSession(l, h.ref);
      const out = closeDecision({style: 'filed', id, unit: h.unit, closed: false, ref: h.ref, hasLauncher: true, result});
      if (out.closed) closed = true;
      if (out.line) closeLines.push(out.line);
    }
  }
  const committedEntries = {question: questionNum, report: reportNum};
  writeJson(file, {
    ...base, state: 'returned', taken: true, committedEntries, closed,
    ...(repairing ? {repaired: true} : {}),
    workerState: s?.state, cost: s?.cost ?? null, ...kept,
    came: came ?? h.came ?? 'later', ended: new Date().toISOString(),
  });
  dropParts(folder);

  return {
    output: [
      `${id}: returned`,
      `committed: #${questionNum}, #${reportNum}`,
      ...resultSummary(text),
      ...closeLines,
    ].join('\n') + '\n',
    state: 'returned',
    filed: true,
    committedEntries,
  };
}
