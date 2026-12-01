// Writes and reads record entries (idea and change ledgers, the idea artifact, research, follow-ups), shows the grouped view,
// and commits and publishes records without a checkout. Node built-ins only.
// Usage: node bin/record.mjs <write|read> … [--json]   (see `node bin/record.mjs help`)
// Exit codes: 0 success; 1 a record or Git step was refused or failed (one line on stderr names the cause); 2 unknown command or option.
import {readFileSync, realpathSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {commitFiles, publishBranch, listDrafts, DRAFTS_LIMIT} from './lib/git-store.mjs';
import {buildView, renderView} from './lib/view.mjs';
import {catalogue, parseRecord, validateRecord, writeEntry, numberOf, body} from './lib/records.mjs';
import {caller, currentState} from './lib/session-adapter.mjs';
import {git} from './lib/git-store.mjs';
import {ideasRead} from './lib/state.mjs';
import {lineageOf} from './lib/action-admission.mjs';
import {didYouMean, exactCall} from './lib/suggest.mjs';
import {reviewCommits} from './lib/dispatch.mjs';

// C3b design D7: in a session with a GOVERNED label the header's target, action, session, base and date come from the label, the
// reference, Git and the clock, and an option the label supplies is refused. Under a change.propose label, --change <name> is
// accepted for an entry of the change ledger inside that change's worktree; so it is in a planner session under any other label
// naming an idea, for a change that idea became (task 11.7 (d)). `route` is `pending` when not given. Outside a session, or
// under a label that is not GOVERNED, the options work as before (route pending when not given).
const SUPPLIED = ['idea', 'change', 'action', 'session', 'base', 'date'];
export function headerFromLabel(flags, {env = process.env, me = caller(env), cwd = process.cwd()} = {}) {
  const asGiven = {...flags};   // R2b D2.7: the call as given, for the exact call a refusal prints
  flags.route ??= 'pending';
  if (!me.reference) return flags;
  const st = currentState(me, env).state, label = st?.label;
  if (label?.mode !== 'GOVERNED') return flags;
  const [kind, name] = label.target.split(' ');
  // Task 11.7 (d): in a planner session under a label naming an idea, an entry of the change ledger of a change that idea became takes the change from
  // --change or the file's path (openspec/changes/<name>/ledger.md); the change's origin entry must name the idea.
  const pathChange = /(?:^|\/)openspec\/changes\/([^/]+)\/ledger\.md$/.exec(String(flags.file ?? ''))?.[1];
  const ideaPlanner = kind === 'idea' && label.action !== 'change.propose' && st?.profile === 'planner';
  if (ideaPlanner && flags.record === 'change-ledger') {
    flags.change ??= pathChange;
    let origin = null; try { origin = parseRecord(readFileSync(flags.file, 'utf8')).entries.find(e => e.header.some(h => h.key === 'kind' && h.value === 'origin')); } catch { /* no file */ }
    const from = origin?.header.find(h => h.key === 'idea')?.value;
    if (!flags.change || from !== name) throw new Error(`not-this-idea (retry-safe): this session's label names idea ${name}; an entry of a change ledger under it needs --change <name> or a file openspec/changes/<name>/ledger.md whose origin entry names idea ${name}${flags.change ? ` (change ${flags.change}'s origin names ${from ?? 'no idea'})` : ''}`);
  }
  const originChange = flags.record === 'change-ledger' && flags.change !== undefined && (label.action === 'change.propose' || ideaPlanner);
  // C7a D7: an --idea, --change or --action equal to the label's value is accepted and ignored, and the output says so
  const same = k => flags[k] !== undefined && ((k === 'action' && flags.action === label.action) || (k === kind && k !== 'action' && flags[k] === name));
  const ignored = SUPPLIED.filter(k => same(k) && !(k === 'change' && originChange));
  Object.defineProperty(flags, 'ignored', {value: ignored, enumerable: false, configurable: true});
  const given = SUPPLIED.filter(k => flags[k] !== undefined && !(k === 'change' && originChange) && !ignored.includes(k));
  if (given.length) throw new Error(`header-from-label (retry-safe): in a session the header comes from its label; drop ${given.map(k => '--' + k).join(', ')}. Run instead:\n${exactCall('./osgk record-header', asGiven, given)}\nNothing was written.`);
  if (originChange) {
    const branch = git(cwd, ['symbolic-ref', '--short', 'HEAD'], {soft: true})?.trim();
    if (branch !== `change/${flags.change}`) throw new Error(`wrong-checkout (stop): --change ${flags.change} writes the change ledger's entry inside that change's worktree (branch change/${flags.change}); this checkout is on ${branch ?? 'no branch'}`);
    if (kind === 'idea' && flags.kind === 'origin') flags.idea = name;   // the origin entry names the idea as a property; no other entry declares it
  } else if (kind === 'change' && label.action === 'change.complete' && flags.record === 'idea-ledger') {
    // C6 D1: change.complete's realized disposition is an entry of the idea ledger of the idea the change came from
    const idea = lineageOf(cwd, label.target).idea;
    if (!idea) throw new Error(`no-idea (stop): change ${name} names no idea in its origin entry; an idea-ledger entry under this label has no idea to name`);
    flags.idea = idea;
  } else flags[kind] = name;
  flags.action = label.action;
  flags.session = me.reference;
  const ideas = ideasRead(cwd);
  flags.base = ideas?.tip ?? git(cwd, ['rev-parse', 'HEAD']).trim();
  flags.date = new Date().toISOString().slice(0, 10);
  return flags;
}

const BOOLEAN = new Set(['json']);
export function parseArgs(argv, known) {
  const flags = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const eq = a.indexOf('='), name = eq > 0 ? a.slice(2, eq) : a.slice(2);
    if (BOOLEAN.has(name)) { flags[name] = true; continue; }
    const v = eq > 0 ? a.slice(eq + 1) : argv[++i];
    if (v === undefined) throw Object.assign(new Error(`option --${name} needs a value`), {code: 2});
    if (known && !known(name)) throw Object.assign(new Error(`unknown option --${name}${didYouMean('--' + name, USAGE)}`), {code: 2});
    flags[name] = v;
  }
  return {flags, rest};
}
const FIXED = ['action', 'route', 'session', 'source', 'purpose', 'authority', 'base', 'summary', 'date'];
const USAGE = `usage:
  node bin/record.mjs write --file <path> --record <id> --kind <entry> (--idea <slug> | --change <name>) --action <action> --route <route> --session <session> --source "<source>" --purpose "<purpose>" --authority "<authority>" --base <commit> --summary "<one line>" [--date <yyyy-mm-dd>] [--number <id>] [--body-file <path|->] [--<property> <value> …] [--json] (--help prints this)
  node bin/record.mjs read <file> [--json]
  node bin/record.mjs commit --branch <name> --message-file <file> [--repo <path>] [--remote origin] [--json] <path>…
  node bin/record.mjs view <file>… [--json]
  node bin/record.mjs drafts [--repo <path>] [--remote origin] [--json]
  node bin/record.mjs publish --remote <name> [--branch ideas] [--repo <path>] [--json]`;

// C7a D7: in a session with a GOVERNED label, `--help` prints only the session form: the header's target, action, session, base and
// date come from the label, so none is an option.
const SESSION_USAGE = 'usage:\n  node bin/record.mjs write --file <path> --record <id> --kind <entry> [--route <route>] --source "<source>" --purpose "<purpose>" --authority "<authority>" --summary "<one line>" [--number <id>] [--body-file <path|->] [--<property> <value> …] [--json] (--help prints this)';
const sessionLabel = env => { try { const me = caller(env); const l = me.reference ? currentState(me, env).state?.label : null; return l?.mode === 'GOVERNED' ? l : null; } catch { return null; } };

const commands = {
  view(argv) {
    const {flags, rest} = parseArgs(argv);
    if (!rest.length) throw Object.assign(new Error('view needs at least one record file'), {code: 2});
    const cat = catalogue(), files = rest.map(path => ({path, text: readFileSync(path, 'utf8')}));
    for (const f of files) { const errs = validateRecord(parseRecord(f.text), cat); if (errs.length) throw new Error(`${f.path}: ${errs[0]}`); }
    const v = buildView(files);
    return flags.json ? JSON.stringify(v, null, 2) : renderView(v);
  },
  drafts(argv) {
    const {flags} = parseArgs(argv, n => ['repo', 'remote', 'json'].includes(n));
    const r = listDrafts({repo: flags.repo ?? process.cwd(), remote: flags.remote ?? 'origin'});
    if (flags.json) return JSON.stringify({...r, limit: DRAFTS_LIMIT}, null, 2);
    return [...(r.drafts.length ? r.drafts.map(d => `${d.kind} ${d.path} in ${d.checkout} (${d.branch ?? 'no branch'}) — ${d.committed}${d.diverged ? ' (local and published ideas have diverged; compared with the local one)' : ''}`) : ['no uncommitted drafts.']),
      ...r.stale.map(d => `stale copy: ${d.path} in ${d.checkout}`),
      ...r.unreadable.map(u => `not readable: ${u.checkout} (${u.reason})`), DRAFTS_LIMIT].join('\n');
  },
  publish(argv) {
    const {flags} = parseArgs(argv, n => ['repo', 'remote', 'branch', 'json'].includes(n));
    if (!flags.remote) throw Object.assign(new Error('publish needs --remote <name>'), {code: 2});
    const r = publishBranch({repo: flags.repo ?? process.cwd(), remote: flags.remote, branch: flags.branch ?? 'ideas'});
    return flags.json ? JSON.stringify(r) : `${flags.branch ?? 'ideas'}: published to ${flags.remote} in ${r.attempts} attempt${r.attempts > 1 ? 's' : ''}${r.rebuilt ? `, ${r.rebuilt} local commit${r.rebuilt > 1 ? 's' : ''} rebuilt` : ''}`;
  },
  commit(argv) {
    const {flags, rest} = parseArgs(argv, n => ['repo', 'branch', 'message-file', 'remote', 'json'].includes(n));
    if (!flags.branch || !flags['message-file'] || !rest.length) throw Object.assign(new Error('commit needs --branch, --message-file and at least one path'), {code: 2});
    const r = commitFiles({repo: flags.repo ?? process.cwd(), branch: flags.branch, paths: rest, message: readFileSync(flags['message-file'], 'utf8'), remote: flags.remote ?? 'origin'});
    return flags.json ? JSON.stringify(r) : r.unchanged ? `${flags.branch}: nothing to commit (${r.commit})` : `${flags.branch}: committed ${r.commit} (attempt ${r.attempts})`;
  },
  write(argv, ctx = {}) {
    const {flags} = parseArgs(argv);
    if (flags.kind === 'review disposition') {   // task 12.4: the route writes the round and the reach, this command the authority pointer
      for (const [o, by] of [['round', 'the route'], ['reach', 'the route'], ['authority', 'record-header']]) if (flags[o] !== undefined) throw new Error(`computed (retry-safe): --${o} is written by ${by}; drop it. Nothing was written.`);
      flags.authority = 'the Owner direction section of this entry';
    }
    headerFromLabel(flags, ctx);
    const need = k => { if (!flags[k]) throw new Error(`--${k} is missing`); return flags[k]; };
    const file = need('file'), record = need('record'), kind = need('kind');
    // --idea / --change name the target; for an entry that declares `idea` as a property (the change origin), only its own target key is the target
    const tk = catalogue().def(record, kind)?.targetKey, tkeys = tk ? [tk] : ['idea', 'change'];
    const target = Object.fromEntries(tkeys.filter(k => flags[k] !== undefined).map(k => [k, flags[k]]));
    const fields = Object.fromEntries(FIXED.filter(k => flags[k] !== undefined).map(k => [k, flags[k]]));
    const skip = new Set(['file', 'record', 'kind', ...tkeys, 'number', 'json', 'body-file', ...FIXED]);
    const bodyText = flags['body-file'] === undefined ? null : flags['body-file'] === '-' ? readFileSync(0, 'utf8') : readFileSync(flags['body-file'], 'utf8');   // R2b D3
    let bodyOut = bodyText;
    const notes = [];   // task 13.3: what this command did not write, said in its output
    if (record === 'change-ledger' && kind === 'review' && ['review.planning', 'review.delivery'].includes(flags.action) && flags.change) {
      const at = bodyText === null ? -1 : bodyText.search(/^## Coverage and rigor[ \t]*$/m);
      if (at < 0) notes.push('reviewed commit and baseline not written: give the body with --body-file and a "## Coverage and rigor" section; record-header then writes both lines');
      else {
        const c = reviewCommits(ctx.cwd ?? process.cwd(), flags.change, flags.action);
        const from = bodyText.indexOf('\n', at) + 1, rest = bodyText.slice(from), end = rest.search(/^## /m), sec = end < 0 ? rest : rest.slice(0, end), after = end < 0 ? '' : rest.slice(end);
        const kept = sec.replace(/^(reviewed commit|baseline):.*\n?/gim, '').replace(/\s+$/, '');
        bodyOut = `${bodyText.slice(0, from)}${kept}${kept ? '\n' : ''}reviewed commit: ${c.reviewed}\nbaseline: ${c.baseline}\n${after ? '\n' + after : ''}`;
      }
    }
    const props = Object.fromEntries(Object.entries(flags).filter(([k]) => !skip.has(k)));
    const r = writeEntry({path: file, record, kind, target, fields, props, ...(flags.number ? {number: flags.number} : {}), ...(bodyOut !== null ? {body: bodyOut} : {})});
    const ign = flags.ignored ?? [];
    return flags.json ? JSON.stringify({...r, ...(ign.length ? {ignored: ign.map(k => `--${k}: matches the session's label`)} : {}), ...(notes.length ? {notes} : {})})
      : [`${r.path}: wrote entry ${r.number} (${record} › ${kind})`, ...ign.map(k => `--${k}: ignored: matches the session's label`), ...notes].join('\n');
  },
  read(argv) {
    const {flags, rest} = parseArgs(argv);
    if (rest.length !== 1) throw Object.assign(new Error('read takes one file'), {code: 2});
    const rec = parseRecord(readFileSync(rest[0], 'utf8')), errs = validateRecord(rec, catalogue());
    if (errs.length) throw new Error(errs.join('\n'));
    const rows = rec.entries.map(e => ({number: numberOf(e), header: Object.fromEntries(e.header.map(h => [h.key, h.value])), body: body(e)}));
    if (flags.json) return JSON.stringify(rows, null, 2);
    return rows.map(r => `${r.number} · ${r.header.kind} · ${r.header.action} / ${r.header.route}: ${r.header.summary}`).join('\n');
  },
};

// R2b D2.7: `record-header --help --record <id>`: the record's declared properties for each kind, with the values a property
// takes, and the target option the kind needs.
export function recordProperties(id, {session = false} = {}) {
  const defs = [...catalogue().defs.values()].filter(d => d.record === id);
  const ids = [...new Set([...catalogue().defs.values()].map(d => d.record))];
  if (!defs.length) return {ok: false, text: `unknown record "${id}"${didYouMean(id, ids)}; the records with a kit template: ${ids.join(', ')}`};
  const lines = [`record ${id}: the kinds and the properties each declares (pass a property as --<property> <value>)`];
  for (const d of defs) {
    lines.push(`  --kind ${d.kind}${d.targetKey && !session ? ` (target --${d.targetKey} <name>)` : ''}`);
    if (!d.props.length) lines.push('    no declared properties');
    let shown = {}; try { shown = Object.fromEntries(parseRecord(readFileSync(join(catalogue().root, d.template), 'utf8')).entries[0].header.map(h => [h.key, h.value])); } catch { /* the template's own placeholders are a help only */ }
    for (const p of d.props) lines.push(`    --${p.name} ${p.values.length ? p.values.join(' | ') : shown[p.name] || '<value>'}`);
    if (d.sections?.length) lines.push(`    body headings, in order (--body-file): ${d.sections.join(', ')}`);   // R2b task 8.2
  }
  return {ok: true, text: lines.join('\n')};
}

// Runs one command and returns what the script prints: {status, stdout, stderr}. The script itself prints it and exits with the
// status; a check may call it in-process with the session's env and working directory.
export function run(cmd, args, ctx = {}) {
  const env = ctx.env ?? process.env;
  // `write` is the one record.mjs command that is an F command (record-header); it prints that contract at use. With --json nothing more.
  const isWrite = cmd === 'write' || !cmd || cmd === 'help' || cmd === '--help', json = args.includes('--json');
  // Through the entry point (`osgk record-header`) only the write line is shown, named as the command.
  const SHOWN = env.OSGK_COMMAND ? 'usage:\n' + asCommand(USAGE.split('\n').find(l => l.includes('record.mjs write')), 'node bin/record.mjs write', env) : USAGE;
  const usage = isWrite ? withContract(SHOWN, 'record-header') : SHOWN;
  if ((cmd === 'write' || cmd === 'help' || cmd === '--help') && (cmd !== 'write' || args.includes('--help'))) {
    const i = args.indexOf('--record'), lab = sessionLabel(env);
    if (lab) {
      const id = i >= 0 ? args[i + 1] : lab.target.startsWith('change ') ? 'change-ledger' : 'idea-ledger', t = recordProperties(id, {session: true});
      const head = env.OSGK_COMMAND ? asCommand(SESSION_USAGE, 'node bin/record.mjs write', env) : SESSION_USAGE;
      return t.ok ? {status: 0, stdout: withContract(`${head}\n\n${t.text}`, 'record-header') + '\n', stderr: ''} : {status: 2, stdout: '', stderr: t.text + '\n'};
    }
    const id = i >= 0 ? args[i + 1] : undefined;
    if (id !== undefined) { const t = recordProperties(id); return t.ok ? {status: 0, stdout: t.text + '\n', stderr: ''} : {status: 2, stdout: '', stderr: t.text + '\n'}; }
    if (cmd === 'write') return {status: 0, stdout: usage + '\n', stderr: ''};
  }
  if (!cmd || cmd === 'help' || cmd === '--help') return {status: cmd ? 0 : 2, stdout: usage + '\n', stderr: ''};
  if (!commands[cmd]) return {status: 2, stdout: '', stderr: `unknown command "${cmd}"\n${USAGE}\n`};
  try { const out = commands[cmd](args, ctx); return {status: 0, stdout: (cmd === 'write' && !json ? withContract(out, 'record-header') : out) + '\n', stderr: ''}; }
  catch (e) {
    const contract = cmd === 'write' && !json ? contractBlock('record-header') : '';
    return {status: e.code === 2 ? 2 : 1, stdout: '', stderr: (e.code === 2 ? `${e.message}\n${cmd === 'write' ? usage : USAGE}` : e.message.split('\n')[0] + (e.message.includes('\n') ? '\n' + e.message.split('\n').slice(1).join('\n') : '') + (contract ? `\n${contract}` : '')) + '\n'};
  }
}
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const [cmd, ...args] = process.argv.slice(2), r = run(cmd, args);
  process.stdout.write(r.stdout); process.stderr.write(r.stderr);
  process.exit(r.status);
}
