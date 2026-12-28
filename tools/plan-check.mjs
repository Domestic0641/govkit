// Counts the scenarios capabilities/ would hold after a plan's capability deltas are applied in memory. Writes nothing.
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {requirementChanges} from '../govkit/bin/lib/complete-core.mjs';
import {binAllowance} from '../govkit/bin/lib/deliver-core.mjs';
import {namedFilesIn} from '../govkit/bin/lib/gates-core.mjs';
import {parsePlan} from '../govkit/bin/lib/plan.mjs';
import {parseReadableYaml} from '../govkit/bin/lib/yaml.mjs';

const ROOT = join(import.meta.dirname, '..');
const CAP_DIR = join(ROOT, 'capabilities');
const ALLOWANCE_FORM = '- Code size: govkit/bin/ +<n> lines: <why>';
const count = text => (String(text).match(/^#### Scenario:/gm) ?? []).length;

export function codeSizeAllowanceProblem(plan) {
  const writes = (plan?.tasks ?? []).flatMap(t => (t.write ?? []).map(x => typeof x === 'string' ? x : x.path));
  if (!namedFilesIn(writes, ['govkit/bin/']).length) return null;
  const parsed = binAllowance(plan?.meaning?.['Executive summary']);
  if (!parsed) return `a task writes under govkit/bin/, so the Executive summary needs its allowance in this form: ${ALLOWANCE_FORM}`;
  if (!parsed.reason) return `the govkit/bin/ allowance needs a reason after the figure: ${ALLOWANCE_FORM}`;
  return null;
}

function main() {
  const file = process.argv[2];
  if (!file || !existsSync(file)) throw new Error(file ? `no such file: ${file}` : 'usage: node tools/plan-check.mjs <change.md>');
  const plan = parsePlan(readFileSync(file, 'utf8'));
  const allowance = codeSizeAllowanceProblem(plan);
  if (allowance) throw new Error(allowance);
  const limit = parseReadableYaml(readFileSync(join(ROOT, 'govkit/config/gates.yaml'), 'utf8')).complexity_caps.max_scenarios;
  const texts = new Map(readdirSync(CAP_DIR).filter(f => f.endsWith('.md')).map(f => [f.slice(0, -3), readFileSync(join(CAP_DIR, f), 'utf8')]));
  const changes = requirementChanges(plan.capabilities, name => texts.get(name) ?? '', 'plan-check');
  const problems = changes.flatMap(r => r.problems.map(p => `${r.capability}: ${p}`));
  if (problems.length) throw new Error(problems.join('\n'));
  for (const r of changes) texts.set(r.capability, r.text);
  const total = [...texts.values()].reduce((sum, text) => sum + count(text), 0);
  if (total > limit) throw new Error(`capabilities/ would hold ${total} scenarios after this change; the limit is ${limit} (max_scenarios in govkit/config/gates.yaml). Merge or remove ${total - limit} scenario(s).`);
  console.log(`scenarios: ${total} / ${limit}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (err) { console.error(err.message); process.exitCode = 1; }
}
