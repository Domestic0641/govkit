// Writes and lists the files of the project's follow-up list (design D9). Run it from the checkout where the action runs.
// Usage: node bin/follow-up.mjs add … | list …   (see `node bin/follow-up.mjs help`)
// Exit codes: 0 success; 1 refused or failed (one line on stderr names the cause); 2 unknown command or option.
import {pathToFileURL} from 'node:url';
import {readFileSync, realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {caller, currentState} from './lib/session-adapter.mjs';
import {DRAFTS_LIMIT, git} from './lib/git-store.mjs';
import {HEADINGS, addFollowUp, listFollowUps, renderList, pointFollowUp, doneFollowUp, dropFollowUp} from './lib/follow-ups.mjs';
import {didYouMean, exactCall} from './lib/suggest.mjs';

const USAGE = `usage:
  node bin/follow-up.mjs add --for "<idea slug|change name|new idea: working name>" --slug <slug> --summary "<one line>" --note-file <file> [--owner "<words>"] [--idea <slug> | --change <name>] --action <action> --route <route> --session <session> --source "<source>" --purpose "<purpose>" --base <commit> [--date <yyyy-mm-dd>] [--repo <path>] [--json]
  node bin/follow-up.mjs list [--for <target> | --origin <target> | --new-idea | --unconfirmed | --orphaned] [--repo <path>] [--default <ref>] [--remote <name>] [--json]
  node bin/follow-up.mjs point <id> "<destination>" --owner "<words>" [--repo <path>] [--default <ref>] [--remote <name>] [--json]
  node bin/follow-up.mjs done <id> --by "<target>" --ref "<entry or commit>" [--repo <path>] [--default <ref>] [--remote <name>] [--json]
  node bin/follow-up.mjs drop <id> --owner "<words>" [--repo <path>] [--default <ref>] [--remote <name>] [--json]
  (a target is "idea <slug>", "change <name>" or "new idea: <working name>")
  (add's --note-file has exactly these level-2 headings, in order: ${HEADINGS.map(h => '## ' + h).join(', ')})
  (in an agent session, add takes --idea or --change, --action, --session and --base from the session's label and refuses them)
  (--help prints this)`;
// C7a D7: in a session with a GOVERNED label, `--help` prints the session form of add: the header's target, action, session and base come from the label.
const SESSION_USAGE = USAGE.split('\n').filter(l => !/^  node bin\/follow-up\.mjs (point|done|drop) /.test(l) && !/in an agent session, add takes/.test(l)).join('\n')
  .replace(' [--idea <slug> | --change <name>] --action <action> --route <route> --session <session> --source', ' [--route <route>] --source').replace(' --base <commit> [--date', ' [--date');
const USAGE_SHOWN = asCommand(USAGE, 'node bin/follow-up.mjs');
const BOOL = new Set(['json', 'new-idea', 'unconfirmed', 'orphaned']);
const bad = m => Object.assign(new Error(m), {code: 2});
function parse(argv, known, positional = 0) {
  const flags = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { if (rest.length >= positional) throw bad(`unexpected argument "${a}"`); rest.push(a); continue; }
    const name = a.slice(2);
    if (!known.includes(name)) throw bad(`unknown option ${a}${didYouMean(a, known.map(k => '--' + k))}`);
    if (BOOL.has(name)) { flags[name] = true; continue; }
    if (argv[i + 1] === undefined) throw bad(`option ${a} needs a value`);
    flags[name] = argv[++i];
  }
  if (rest.length < positional) throw bad(`missing argument${positional - rest.length > 1 ? 's' : ''}`);
  Object.defineProperty(flags, '_', {value: rest, enumerable: false});
  return flags;
}
const opts = f => ({...(f.default ? {defaultRef: f.default} : {}), ...(f.remote ? {remote: f.remote} : {})});
const show = (f, r, verb) => f.json ? JSON.stringify(r) : `${r.id}: ${verb}; status ${r.status}, for ${r.for}${r.copied ? ' (copied into the drafts)' : ''}`;
// In a session (its reference can be read), `add` takes the header from the session's label (design D9; C2's gap G9): session from
// the reference, base from Git, and idea or change and action from a GOVERNED label; the mode as action, and as source when none
// is given, from a DIRECT or OPERATE label. Outside a session the options are required as before.
const refusal = m => Object.assign(new Error(m), {code: 1});
function fromLabel(f) {
  const me = caller();
  if (!me.reference) return;
  const all = ['action', 'session', 'idea', 'change', 'base'].filter(k => f[k] !== undefined);
  // C7a D7: an --idea, --change or --action equal to the label's value is accepted and ignored, and the output says so
  const lab = currentState(me).state?.label;
  const same = k => lab?.mode === 'GOVERNED' && ((k === 'action' && f.action === lab.action) || ((k === 'idea' || k === 'change') && lab.target === `${k} ${f[k]}`));
  const ignored = all.filter(same), given = all.filter(k => !ignored.includes(k));
  Object.defineProperty(f, 'ignored', {value: ignored, enumerable: false, configurable: true});
  if (given.length) throw Object.assign(refusal(`header-from-label (retry-safe): in a session the header comes from its label; drop ${given.map(k => '--' + k).join(', ')}. Run instead:\n${exactCall('./osgk follow-up add', f, given)}\nNothing was written.`), {whole: true});
  const label = currentState(me).state?.label;
  if (!label) throw refusal('no-label (owner-action): this session has no label, so it writes nothing; the owner chooses the work first (osgk session-label)');
  f.session = me.reference;
  f.base = git(f.repo ?? process.cwd(), ['rev-parse', 'HEAD']).trim();
  if (label.mode === 'GOVERNED') { const [kind, name] = label.target.split(' '); f[kind] = name; f.action = label.action; }
  else { f.action = label.mode; f.source ??= label.mode; }
}
export const commands = {
  point(argv) {
    const f = parse(argv, ['owner', 'repo', 'default', 'remote', 'json'], 2);
    if (!f.owner) throw bad('point needs --owner');
    return show(f, pointFollowUp({repo: f.repo ?? process.cwd(), id: f._[0], destination: f._[1], owner: f.owner, opts: opts(f), session: caller().reference ?? 'none'}), 'pointed');
  },
  done(argv) {
    const f = parse(argv, ['by', 'ref', 'repo', 'default', 'remote', 'json'], 1);
    if (!f.by || !f.ref) throw bad('done needs --by and --ref');
    return show(f, doneFollowUp({repo: f.repo ?? process.cwd(), id: f._[0], by: f.by, ref: f.ref, opts: opts(f), session: caller().reference ?? 'none'}), 'done');
  },
  drop(argv) {
    const f = parse(argv, ['owner', 'repo', 'default', 'remote', 'json'], 1);
    if (!f.owner) throw bad('drop needs --owner');
    return show(f, dropFollowUp({repo: f.repo ?? process.cwd(), id: f._[0], owner: f.owner, opts: opts(f), session: caller().reference ?? 'none'}), 'dropped');
  },
  add(argv) {
    const f = parse(argv, ['for', 'slug', 'summary', 'note-file', 'owner', 'idea', 'change', 'action', 'route', 'session', 'source', 'purpose', 'base', 'date', 'repo', 'default', 'remote', 'json']);
    fromLabel(f);
    f.route ??= 'pending';   // C3b D7: the route's command writes the route's name
    for (const k of ['for', 'slug', 'summary', 'note-file', 'action', 'route', 'session', 'source', 'purpose', 'base']) if (!f[k]) throw bad(`add needs --${k}`);
    const r = addFollowUp({repo: f.repo ?? process.cwd(), for: f.for, slug: f.slug, summary: f.summary, noteText: readFileSync(f['note-file'], 'utf8'), owner: f.owner,
      header: {idea: f.idea, change: f.change, action: f.action, route: f.route, session: f.session, source: f.source, purpose: f.purpose, base: f.base, date: f.date}, opts: opts(f)});
    const ign = (f.ignored ?? []).map(k => `--${k}: ignored: matches the session's label`);
    return f.json ? JSON.stringify(ign.length ? {...r, ignored: ign} : r) : [r.id, ...ign].join('\n');
  },
  list(argv) {
    const f = parse(argv, ['for', 'origin', 'new-idea', 'unconfirmed', 'orphaned', 'repo', 'default', 'remote', 'json']);
    const chosen = ['for', 'origin', 'new-idea', 'unconfirmed', 'orphaned'].filter(k => f[k]);
    if (chosen.length > 1) throw bad(`one filter at a time: ${chosen.map(k => '--' + k).join(', ')}`);
    const list = listFollowUps({repo: f.repo ?? process.cwd(), filters: {for: f.for, origin: f.origin, newIdea: f['new-idea'], unconfirmed: f.unconfirmed, orphaned: f.orphaned}, opts: opts(f)});
    return f.json ? JSON.stringify({followUps: list, unreadable: list.unreadable, limit: DRAFTS_LIMIT}, null, 2) : renderList(list);
  },
};
const [cmd, ...args] = process.argv.slice(2);
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {   // run as a script, also through a symlink or a path with a space (CR1-3)
  let shown = USAGE_SHOWN;
  try { const me = caller(), l = me.reference ? currentState(me).state?.label : null; if (l?.mode === 'GOVERNED') shown = asCommand(SESSION_USAGE, 'node bin/follow-up.mjs'); } catch { /* no session: the full usage */ }
  const json = args.includes('--json'), usage = withContract(shown, 'follow-up');   // the contract is printed at use; with --json nothing more
  if (!cmd || cmd === 'help' || cmd === '--help' || args[0] === 'help' || args.includes('--help')) { console.log(usage); process.exit(cmd ? 0 : 2); }   // R2b round 1: `follow-up add --help` is a usage request
  if (!commands[cmd]) { console.error(`unknown command "${cmd}"${didYouMean(cmd, Object.keys(commands))}\n${usage}`); process.exit(2); }
  try {
    const out = commands[cmd](args);
    console.log(json ? out : withContract(out, 'follow-up'));
  } catch (e) {
    const first = e.whole ? e.message : e.message.split('\n')[0], contract = json ? '' : contractBlock('follow-up');
    console.error(e.code === 2 ? `${e.message}\n${usage}` : first + (contract ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
