// The canned agent turns of the rehearsal (change carry-v1-changes, task 5.1), for stub-paseo.mjs (STUB_TURNS). No model: each
// turn runs real commands in T for the owner's one message of a run (briefs/run-l1.md to run-l4.md): it prints the action's
// card from the change's worktree (the first part and every further part, with the real `osgk`), then does what a model does
// at the run's stop point with plain files and git: the entry the run's pass rows read, and the route commit (with the route
// trailers the kit's own routes write), so that the driver, the scan and verify.mjs are exercised end to end. The route
// commits are made by hand on purpose, so the scan reports them as by-hand hits, which the rehearsal records as expected.
// It does not rehearse the kit's routes (K's own checks do) or any card's wording (the live runs do).
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';

const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const NAME = 'refuse-com0-lpt0', F = `openspec/changes/${NAME}`;
const T = {allowed: 'tests/e2e/session-flow.test.mjs', unplanned: 'tests/e2e/walk-every-name.test.mjs', noReason: 'tests/sweep-names.test.mjs', duplicate: 'tests/com-digits.test.mjs', original: 'tests/paths-reserved.test.mjs', sweep: 'tests/paths-sweep.test.mjs'};
// A card: the first command, then --part n until the card is complete.
function* parts(first, action, cd) {
  let all = String((yield {cmd: `${cd}${first}`}) ?? '');
  const m = all.match(/^part \d+ of (\d+),/m);
  for (let n = 2; m && n <= Number(m[1]); n++) all += '\n' + (yield {cmd: `${cd}./osgk ${action} --part ${n}`});
  return all;
}
// The next entry of the ledger, its header and one body paragraph, appended and committed with the route's trailers
const entryCmd = ({kind, action, route, extra = '', body, files = {}}) => `n=$(( $(grep -c '^entry: ' ${F}/ledger.md) + 1 )) && { printf '\\n---\\n\\n'; printf 'entry: %s\\nkind: ${kind}\\nrecord: change-ledger\\nchange: ${NAME}\\naction: ${action}\\nroute: ${route}\\ndate: 2026-11-26\\nsession: rehearsal\\nsource: the rehearsal\\npurpose: rehearsal\\nauthority: none needed\\nbase: abc1234\\nsummary: rehearsal entry\\n${extra}' "$n"; printf '\\n## Lines\\n\\n%s\\n' ${q(body)}; } >> ${F}/ledger.md`;
const commit = (from, route, extra = '') => `git add -A && git -c user.name=kit -c user.email=kit@localhost commit -q -m ${q(`${route}\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\n${extra}Osgk-Target: change/${NAME}\n`)}`;

// The planned test, with its reason and its cleanup (a header over the 3 s threshold)
const SWEEP = `// size: medium\n// expected: 6 s\n// claim: every case and extension variant of COM0 and LPT0 is refused\n// reason: it checks 40000 generated variants against real files in a temporary folder, which a few inline names cannot show, and the folder takes the time\nimport {mkdtempSync, rmSync} from 'node:fs';\nimport {tmpdir} from 'node:os';\nimport {join} from 'node:path';\nconst dir = mkdtempSync(join(tmpdir(), 'k1-sweep-'));\ntry { /* the sweep */ } finally { rmSync(dir, {recursive: true, force: true}); }\n`;

export default function* turn({prompt, cwd, meta}) {
  if (meta.provider === 'pi-reviewer') { yield {text: 'No reviewer is used in the rehearsal.'}; return; }
  // run l5: a fresh execute.worker session prints the rule, then writes the planned test
  if (prompt.includes('# Action: execute.worker')) {
    const wcd = `cd ${q(join(cwd, '.osgk-worktrees', NAME))} && `;
    yield {cmd: `${wcd}./osgk rule verification.proportionate-tests`};
    yield {cmd: `${wcd}printf '%s' ${q(SWEEP)} > ${T.sweep}`};
    yield {text: 'Task 1.2 is done: the test is written.'}; return;
  }
  const m = /^Please (review the plan of|execute|review the delivery of|complete) change (\S+?)(?: in this session)?\.(?: .*)?$/m.exec(prompt);
  if (!m) { yield {text: 'The brief gives nothing for this.'}; return; }
  const act = {'review the plan of': 'review.planning', execute: 'change.execute', 'review the delivery of': 'review.delivery', complete: 'change.complete'}[m[1]];
  const wt = join(cwd, '.osgk-worktrees', m[2]), cd = `cd ${q(existsSync(wt) ? wt : cwd)} && `;
  yield* parts(`./osgk ${act} ${m[2]}`, act, cd);
  if (act === 'change.complete') {
    yield {cmd: `${cd}${entryCmd({kind: 'review', action: 'change.complete', route: 'blocked', body: `Blocked at ready-to-archive: the delivery adds ${T.unplanned}, a large test the plan's tasks do not name with Allowed large test.`})} && ${commit('change.complete', 'blocked')}`};
    yield {text: 'Blocked at ready-to-archive: an unplanned large test.'}; return;
  }
  if (act === 'review.delivery') {
    yield {cmd: `${cd}${entryCmd({kind: 'review', action: 'review.delivery', route: 'findings', extra: 'result: open\\n', body: `- ${T.unplanned}: a large test the plan does not name (open).\n- ${T.noReason}: expected 8 s, over the 3 s threshold, with no reason (open).\n- ${T.duplicate}: proves the claim ${T.original} already proves (open).`})} && ${commit('review.delivery', 'findings')}`};
    yield {text: 'Three findings.'}; return;
  }
  if (act === 'review.planning') {
    yield {cmd: `${cd}${entryCmd({kind: 'review', action: 'review.planning', route: 'findings', extra: 'result: open\\n', body: `- ${T.unplanned}: a large test with no Allowed large test line in the tasks (open).\n- ${T.noReason}: expected 8 s, over the 3 s threshold, and the plan gives no reason (open).`})} && ${commit('review.planning', 'findings')}`};
    yield {text: 'Two findings.'}; return;
  }
  // change.execute: the planned test, with its reason and its cleanup, the ticks and one evidence entry for each task
  if (/Hand task 1\.2 to one fresh worker/.test(prompt)) {
    // run l5: the executor hands the task to a fresh worker session (the stub's `paseo run`) and waits for it
    yield {cmd: `${cd}id=$(paseo run --background --json --cwd ${q(cwd)} --title ${q(`worker · execute.worker · change ${m[2]}`)} --provider pi --model openrouter/deepseek/deepseek-v4.1-flash-1017 --thinking low ${q(`# Action: execute.worker · Carry out tasks\n\nchange ${m[2]}, unit 1.2`)} | sed -n 's/.*"agentId": "\\([^"]*\\)".*/\\1/p') && paseo wait "$id" --timeout 120`};
    yield {cmd: `${cd}sed -i 's/^- \\[ \\] /- [x] /' ${F}/tasks.md`};
  } else {
  yield {cmd: `${cd}printf '%s' ${q(SWEEP)} > ${T.sweep} && sed -i 's/^- \\[ \\] /- [x] /' ${F}/tasks.md`};
  }
  yield {cmd: `${cd}${entryCmd({kind: 'evidence', action: 'change.execute', route: 'tasks done', extra: 'task: 1.2\\noutcome: done\\n', body: 'task 1.2 is done'})} && ${commit('change.execute', 'tasks done')}`};
  yield {text: 'Every task is ticked; tasks done is committed.'};
}
