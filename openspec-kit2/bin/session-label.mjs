// osgk session-label: shows, sets or clears the calling session's label (framework.md, command session-label; design D6).
// The label is stored with the session through the session adapter; each write also sets the session's name.
// Usage: osgk session-label [show] | set <label lines, as arguments or on standard input> | clear
// Exit codes: 0 done; 1 refused (one line: code, recovery class, fix); 2 unknown verb.
import {readFileSync} from 'node:fs';
import {withContract, contractBlock} from './lib/contract.mjs';
import {caller, currentState, isReady, store} from './lib/session-adapter.mjs';
import {parseLabel, labelText, sessionName} from './lib/label.mjs';

const NAME = process.env.OSGK_COMMAND ? `osgk ${process.env.OSGK_COMMAND}` : 'node bin/session-label.mjs';
const USAGE = `usage: ${NAME} [show] | set <label lines, as arguments or on standard input> | clear (--help prints this)`;
const refuse = (line, code = 1) => { const c = contractBlock('session-label'); console.error(line + (c ? `\n${c}` : '')); process.exit(code); };

const [verb = 'show', ...args] = process.argv.slice(2);
const isHelp = a => a === 'help' || a === '--help';
if (isHelp(verb) || (['show', 'set', 'clear'].includes(verb) && isHelp(args[0]))) { console.log(withContract(USAGE, 'session-label')); process.exit(0); }
if (!['show', 'set', 'clear'].includes(verb)) refuse(`unknown verb "${verb}"\n${USAGE}`, 2);

const me = caller();
if (!me.reference || !me.file) refuse('no-session (stop): no session reference or session file can be read; run this inside an agent session started by the harness');
const {state} = currentState(me);
const current = state?.label ?? null;
if (verb === 'show') { console.log(withContract(labelText(current), 'session-label')); process.exit(0); }

if (!isReady(me.reference)) refuse('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
let label = null;
if (verb === 'set') {
  const input = args.length ? args.join('\n') : readFileSync(0, 'utf8');
  const r = parseLabel(input);
  if (r.error) refuse(`bad-label (retry-safe): ${r.error}: ${r.line}; write the label as its key: value lines`);
  label = r.label;
}
const next = {label, profile: state?.profile ?? null, startedBy: state?.startedBy ?? null, ...(state?.handedOff ? {handedOff: true} : {})};   // 3.7b Finding 2
const name = label ? sessionName(label, next.profile) : null;   // after clear the name is not changed
const {warning} = store(me, {...next, name: name ?? state?.name ?? null}, {name});
const out = ['replaced:', labelText(current), ...(verb === 'set' ? ['now:', labelText(label)] : [])];
if (warning) out.push(warning);
console.log(withContract(out.join('\n'), 'session-label'));
