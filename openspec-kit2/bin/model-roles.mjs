// osgk model-roles: resolves the model and reasoning pair for a profile or key from the role layers, checks it against
// the live inventory, and prints the session-adapter setting with the layer it came from; a layer's old launch-approval
// key is named on standard error as ignored (K2 D11)
// (framework.md, command model-roles; design D2, D3). Read-only. Names no harness: the adapter asks the inventory.
// Usage: osgk model-roles --profile <profile> [--key <key>] [--tier <tier>] [--target "<change <name> | idea <slug>>"]
//        [--model <provider/id> --thinking <level>] [--json]
// Exit codes: 0 resolved and available; 1 refused (no usable profile, or the pair is not in the inventory); 2 bad call.
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {withContract} from './lib/contract.mjs';
import {git} from './lib/git-store.mjs';
import {loadRoles, roleFor, resolvePair, adapterSetting, TIERS, KEYS, IGNORED_KEY_NOTE} from './lib/model-roles.mjs';
import {inventoryHas, detectedAdapter} from './lib/session-adapter.mjs';
import {PROFILES} from './lib/session-ops.mjs';
import {didYouMean} from './lib/suggest.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NAME = process.env.OSGK_COMMAND ? `osgk ${process.env.OSGK_COMMAND}` : 'node bin/model-roles.mjs';
export const USAGE = `usage: ${NAME} --profile <profile> [--key <${KEYS.join('|')}>] [--tier <${TIERS.join('|')}>] ` +
  `[--target "<change <name> | idea <slug>>"] [--model <provider/id> --thinking <level>] [--json] (--help prints this)`;
const VALUED = ['--profile', '--key', '--tier', '--target', '--model', '--thinking'];

export function resolveRoles({profile, key, tier = 'default', target, model, thinking, repo, kit = KIT, env = process.env, inventory = inventoryHas, layers}) {
  const change = /^change /.test(target ?? '') ? target.slice(7) : null;
  const loaded = loadRoles({kit, repo, change, env, layers});
  const settings = {adapter: adapterSetting(loaded, detectedAdapter(env))};
  let r;
  if (model || thinking) r = {ok: true, pair: {model, thinking}, role: null, tier, layer: 'named in the call'};
  else r = resolvePair(loaded, roleFor(loaded, key ?? profile), tier);
  const inv = r.ok ? inventory(r.pair, env) : null;
  return {profile, key: key ?? null, tier, role: r.role ?? null, pair: r.pair ?? null, layer: r.layer ?? null,
    problem: r.ok ? null : {code: r.reason, detail: r.detail}, inventory: inv, settings, ignored: loaded.ignored, layers: loaded.layers};
}

export function show(x) {
  const lines = [`profile: ${x.profile}${x.key ? ` (key ${x.key})` : ''}`, `tier: ${x.tier}`, `role: ${x.role ?? 'none'}`];
  if (x.problem) lines.push(`no-profile (stop): ${x.problem.detail}; set the role in a settings layer, or name a pair (--model, --thinking)`);
  else lines.push(`pair: ${x.pair.model} ${x.pair.thinking}`, `from: ${x.layer}`,
    `in the live inventory: ${x.inventory.ok ? 'yes' : `no (${x.inventory.reason}${x.inventory.detail ? `: ${x.inventory.detail}` : ''})`}`);
  const ad = x.settings.adapter;
  lines.push(`session-adapter: ${ad.adapter ?? 'none'} (${ad.how})`,
    `layers read: ${x.layers.join('; ')}`);
  return lines.join('\n');
}

function main() {
  const argv = process.argv.slice(2), json = argv.includes('--json'), o = {};
  if (!argv.length || argv[0] === 'help' || argv.includes('--help')) { console.log(withContract(USAGE, 'model-roles')); process.exit(argv.length ? 0 : 2); }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') continue;
    if (!VALUED.includes(a) || argv[i + 1] === undefined || argv[i + 1].startsWith('--')) {
      console.error(`${VALUED.includes(a) ? 'missing-option' : 'unknown-option'} (retry-safe): ${a}${VALUED.includes(a) ? ' needs a value' : ' is not an option' + didYouMean(a, [...VALUED, '--json'])}\n${USAGE}`); process.exit(2);
    }
    o[a.slice(2)] = argv[++i];
  }
  const bad = !o.profile ? 'missing-option (retry-safe): --profile is required'
    : !PROFILES.includes(o.profile) ? `bad-profile (retry-safe): "${o.profile}" is not a profile (${PROFILES.join(', ')})`
    : o.key && !KEYS.includes(o.key) ? `bad-option (retry-safe): --key is one of ${KEYS.join(', ')}`
    : o.tier && !TIERS.includes(o.tier) ? `bad-option (retry-safe): --tier is one of ${TIERS.join(', ')}`
    : o.target && !/^(idea|change) [^\s/]+$/.test(o.target) ? `bad-target (retry-safe): "${o.target}" is not "idea <slug>" or "change <name>"`
    : !!o.model !== !!o.thinking ? 'missing-option (retry-safe): --model and --thinking go together' : null;
  if (bad) { console.error(`${bad}\n${USAGE}`); process.exit(2); }
  const repo = git(process.cwd(), ['rev-parse', '--show-toplevel'], {soft: true})?.trim() ?? null;
  const x = resolveRoles({...o, repo});
  if (x.ignored?.length) console.error(`${IGNORED_KEY_NOTE}: set in the ${x.ignored.join(', ')} layer`);
  console.log(json ? JSON.stringify(x, null, 2) : show(x));
  process.exit(x.problem || !x.inventory?.ok ? 1 : 0);
}
main();
