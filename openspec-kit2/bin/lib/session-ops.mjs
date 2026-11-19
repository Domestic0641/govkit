// The logic of the session interface (framework.md, command session; design D1, D3 to D7): the checks of `start`, the
// packet, the launch decision, the overlap check, the place, and the decisions of `return`, `send`, `wait` and `close`.
// Pure where it can be: Git, the adapter and time are passed in. Names no harness.
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './framework.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
let catalogue = null;
const doc = () => (catalogue ??= load(KIT));
// The profiles of F's catalogue, and its action ids.
export const PROFILES = doc().profiles.map(p => p.id);
export const actionIds = () => doc().actions.map(a => a.id);

// The launch decision (design D3's table). `call`: {approval, coveredBy, escalationApproval, tier, pairSource, stronger}.
// Returns {start: true} or {start: false, code, fix}. `launch-external` returns the packet for the owner.
export const THINKING_ORDER = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max'];
export function launchDecision(setting, call) {
  const text = v => typeof v === 'string' && v.trim().length > 0;
  if (setting === 'always-external') return {start: false, code: 'launch-external', fix: 'the setting is always-external: give the owner the packet below to start the session'};
  if (((call.tier ?? 'default') !== 'default' || call.stronger) && !text(call.escalationApproval)) {
    return {start: false, code: 'escalation-not-approved', fix: 'a tier above default, or a pair stronger than the one named, needs --escalation-approval "<owner\'s words>"'};
  }
  if (call.pairSource === 'owner' && !text(call.approval)) return {start: false, code: 'launch-not-approved', fix: 'an owner-named pair needs --approval "<owner\'s words>": the owner\'s words are the approval'};
  if (setting === 'always-ask') {
    if (text(call.approval)) return {start: true};
    if (text(call.coveredBy)) return {start: false, code: 'launch-not-approved', fix: 'the setting is always-ask: state the launch and its pair to the owner, then pass their yes as --approval "<owner\'s words>"'};
    return {start: false, code: 'launch-not-approved', fix: 'the setting is always-ask: pass the owner\'s yes to this launch as --approval "<owner\'s words>"'};
  }
  if (setting === 'ask-on-escalation' && (text(call.approval) || text(call.coveredBy))) return {start: true};
  return {start: false, code: 'launch-not-approved', fix: 'pass --approval "<owner\'s words>" or --covered-by "<owner act>"'};
}
// Whether a named pair is stronger than the role's: only judged for the same model, by its thinking level.
export function stronger(named, rolePair) {
  if (!named || !rolePair || named.model !== rolePair.model) return false;
  return THINKING_ORDER.indexOf(named.thinking) > THINKING_ORDER.indexOf(rolePair.thinking);
}
