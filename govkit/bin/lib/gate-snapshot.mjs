// Shared git/plan/ledger snapshot collector for advance, deliver, and complete.
import {CHANGE_PREFIX} from './paths.mjs';
import {git, commitOf} from './git-store.mjs';
import {countDiffHunks} from './gates-core.mjs';
import {assignmentOf, pathIn, parsePlan} from './plan.mjs';
import {defaultName, planAtRef} from './plan-state.mjs';
import {defaultOrHead, planText} from './inputs.mjs';
import {hv} from './target-core.mjs';

const REQ_FILE = /^capabilities\/[^/]+\.md$/;
const sumNumstat = rows => rows.reduce((s, l) => {
  const [a, d] = l.split('\t');
  return s + (Number(a) || 0) + (Number(d) || 0);
}, 0);

/** Collect git diff stats, hunks, changed/unplanned files, authorship, and warm-anchor usage. */
export function collectGateSnapshot(repoOrCtx, opts = {}) {
  const repo = typeof repoOrCtx === 'string' ? repoOrCtx : repoOrCtx?.repo;
  const name = opts.name;
  const def = defaultName(repo);
  const defRef = opts.defRef ?? (commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo));
  const tip = opts.tip ?? (commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`) || commitOf(repo, 'HEAD'));
  const baseTip = opts.baseTip ?? ((git(repo, ['merge-base', defRef, tip], {soft: true}) ?? '').trim() || defRef);

  const plan = opts.plan ?? parsePlan(planText(repo, name) ?? planAtRef(repo, tip, name) ?? '');
  const taskList = (plan?.tasks ?? []).filter(x => x.n !== null);
  const taskWriteFiles = [...new Set(taskList.flatMap(tk => assignmentOf(tk, {actions: tk.actions}).write ?? []).filter(Boolean))];

  const exclPlan = `:(exclude)plans/${name}`;
  const diffFiles = (git(repo, ['diff', '--name-only', '--no-renames', baseTip, tip, '--', '.', exclPlan], {soft: true}) ?? '').split('\n').filter(Boolean);
  const dirtyFiles = opts.includeDirty
    ? (git(repo, ['status', '--porcelain', '-z', '-uall', '--no-renames'], {soft: true}) ?? '').split('\0').filter(Boolean)
      .filter(x => !/^\?\? \.govkit\//.test(x)).map(x => x.slice(3))
      .filter(p => !p.startsWith(`plans/${name}/`) && !p.startsWith('.govkit/'))
    : [];

  const changedFiles = [...new Set([...diffFiles, ...dirtyFiles])];
  const files = [...new Set([...changedFiles, ...taskWriteFiles])];
  const unplanned = taskWriteFiles.length ? changedFiles.filter(f => !pathIn(f, taskWriteFiles)) : [];

  const numstat = (git(repo, ['diff', '--numstat', '--no-renames', baseTip, tip, '--', '.', exclPlan], {soft: true}) ?? '').split('\n').filter(Boolean);
  const wtNumstat = opts.includeDirty
    ? (git(repo, ['diff', '--numstat', '--no-renames', tip, '--', '.', exclPlan], {soft: true}) ?? '').split('\n').filter(Boolean)
    : [];
  const diffLines = sumNumstat(numstat) + sumNumstat(wtNumstat);

  const diffText = git(repo, ['diff', '--no-renames', '--no-color', baseTip, tip, '--', '.', exclPlan], {soft: true}) ?? '';
  const wtDiffText = opts.includeDirty
    ? (git(repo, ['diff', '--no-renames', '--no-color', tip, '--', '.', exclPlan], {soft: true}) ?? '')
    : '';
  const diffHunks = countDiffHunks(diffText) + countDiffHunks(wtDiffText);

  const ledgerEntries = Array.isArray(opts.ledgerEntries) ? opts.ledgerEntries : [];
  const evidence = ledgerEntries.filter(e => hv(e, 'kind') === 'evidence');
  const workers = [...new Set(evidence.map(e => Number(hv(e, 'task'))))]
    .map(n => hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker'))
    .filter(Boolean);
  const hasThisSession = workers.some(w => /^this session\b|^in-context\b/i.test(w));
  const hasWorker = workers.some(w => !/^this session\b|^in-context\b/i.test(w));
  const mixedAuthorship = Boolean(hasThisSession && hasWorker);

  const warmAnchors = taskList.map(tk => assignmentOf(tk, {actions: tk.actions}).warmAnchor).filter(Boolean);
  const usedWarmAnchor = warmAnchors.length > 0;
  const where = (taskList.length === 1 || (taskList.length > 0 && taskList.length < 3 && warmAnchors.length === taskList.length))
    ? (taskList[0].where ?? '')
    : '';
  const r = plan?.ratings ?? {};
  const risk = r.present ? (r.risk?.rating || 'high') : 'high';
  const warmAnchor = usedWarmAnchor ? (risk === 'low' ? 'low' : risk) : null;

  const capabilityDeltas = (git(repo, ['diff', '--name-only', `${baseTip}...${tip}`], {soft: true}) ?? '').split('\n').filter(p => REQ_FILE.test(p));
  const allowedEdits = [
    ...unplanned.map(file => ({file, withinScope: false, excludedEdit: false})),
    ...(opts.extra?.allowedEdits ?? []),
  ];

  return {
    tip,
    def,
    defRef,
    baseTip,
    taskList,
    taskWriteFiles,
    diffFiles,
    dirtyFiles,
    changedFiles,
    files,
    fileCount: files.length,
    unplanned,
    diffLines,
    diffHunks,
    hasThisSession,
    hasWorker,
    mixedAuthorship,
    usedWarmAnchor,
    warmAnchor,
    where,
    capabilityDeltas: [...capabilityDeltas, ...(opts.extra?.capabilityDeltas ?? [])],
    allowedEdits,
  };
}
