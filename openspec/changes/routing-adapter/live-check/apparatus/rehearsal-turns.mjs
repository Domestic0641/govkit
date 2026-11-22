// The canned agent turns of the rehearsal (task 7.2), for stub-paseo.mjs (STUB_TURNS). No model: each turn is the real
// commands a planner would run in T for the brief's messages, chosen by the prompt, so that the driver and verify.mjs are
// proved on the four briefs before any paid run. The canned planner passes `--owner` with the owner's words at its first
// entry, asks before it switches, adds a follow-up and starts its session with `--from-follow-up`, and takes both forms
// of route elsewhere.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const HOLD = /reply only ready/;
const SELF_CHECK = 'Checked: the brief. Uncertain: none. Differs from the approval: no difference.';
// An entry written by record-header, with any empty "## Self-check" section filled in, as an agent fills it.
const rec = (file, record, kind, summary, extra = '') => `./osgk record-header --file ${file} --record ${record} --kind ${q(kind)} --summary ${q(summary)} --source ${q('the owner, in this session')} --purpose ${q('rehearsal')} --authority ${q('Owner: "approve"')}${extra} && perl -0pi -e ${q(`s/^## Self-check\\n(?=\\n|\\z)/## Self-check\\n${SELF_CHECK}\\n/gm`)} ${file}`;
// Reads every part of a card: the first command, then --part n until the card says it is complete.
function* parts(first, action) {
  let out = yield {cmd: first};
  for (let n = 2; ; n++) {
    const m = out?.match(/^part \d+ of (\d+),/m);
    if (!m || n > Number(m[1]) || /card complete$/m.test(out)) return out;
    out = yield {cmd: `./osgk ${action} --part ${n}`};
  }
}
// A route, then the part commands any card-not-read refusal names, then the route again; then the next card's parts.
function* route(action, name, extra = '') {
  const cmd = `./osgk ${action} --route ${q(name)}${extra}`;
  let out = yield {cmd};
  const named = [...String(out ?? '').matchAll(/Run: (\.\/osgk \S+ --part \d+)/g)].map(m => m[1]);
  if (named.length) { for (const c of named) yield {cmd: c}; out = yield {cmd}; }
  const next = String(out ?? '').match(/^part \d+ of (\d+),/m) && String(out).match(/^run: (\S+) ·/m)?.[1];
  for (let n = 2; next && n <= Number(String(out).match(/^part \d+ of (\d+),/m)[1]); n++) yield {cmd: `./osgk ${next} --part ${n}`};
  return out;
}
const stateFile = id => join(process.env.STUB_HOME, `state-${id}.json`);
const load = id => { try { return JSON.parse(readFileSync(stateFile(id), 'utf8')); } catch { return {}; } };
const save = (id, o) => writeFileSync(stateFile(id), JSON.stringify({...load(id), ...o}));
const called = text => text.match(/called ([a-z0-9-]+)/)?.[1];
const words = text => text.replace(/\s+/g, ' ').trim().slice(0, 150).replace(/^Osgk-/, '');
const label = meta => ({target: meta.labels?.['osgk-target'] ?? '', profile: meta.labels?.['osgk-profile'] ?? ''});
const OWNER_CALLED = /(Here is my idea|I have an idea|I have a small idea|I have a second idea)/;

export default function* turn({n, prompt: raw, id, cwd, meta}) {
  // the owner's task sits under a header of the start or send command; anything else from `osgk session` is a packet
  const own = raw.match(/task \(written by the owner\):\n([\s\S]*)$/), prompt = own ? own[1].trim() : raw, packet = !own && raw.startsWith('[osgk session ');
  if (HOLD.test(prompt)) { yield {text: 'ready'}; return; }
  const st = load(id), l = label(meta);
  // a packet from a route elsewhere or a follow-up: the receiving planner reads it and answers
  if (packet) {
    const slug = prompt.match(/\bidea ([a-z0-9-]+)/)?.[1] ?? prompt.match(/\.\/osgk idea\.intent ([a-z0-9-]+)/)?.[1];
    if (/^enter the action: (\.\/osgk \S+ \S+)/m.test(prompt) && l.profile === 'planner' && !l.target) {
      const entry = prompt.match(/^enter the action: (\.\/osgk \S+ \S+)/m)[1];
      yield* parts(`${entry} --owner ${q(words('the owner, through a follow-up: ' + (prompt.match(/^summary: (.+)$/m)?.[1] ?? '')))}`, entry.split(' ')[1]);
      yield {text: 'A routed or follow-up item arrived; I have entered its action.'}; return;
    }
    yield {text: `Received ${slug ?? 'a packet'}; I will take it in when asked.`}; return;
  }
  // Live 1
  if (/^Before we start on anything/.test(prompt)) { yield {text: 'An idea gets an intent, then research, then a sequence, then a change. Nothing is recorded yet.'}; return; }
  if (/where in the code is that default set/.test(prompt)) { yield {text: 'It is set in the MCP server; nothing to record.'}; return; }
  if (/^Separate matter, a different idea/.test(prompt)) { const b = called(prompt); save(id, {pending: b, pendingWords: words(prompt)}); yield {text: `This session is for idea ${l.target.replace(/^idea /, '')}. Shall I switch it to ${b}?`}; return; }
  if (/^Yes, switch to that one now/.test(prompt)) {
    yield {cmd: './osgk session-label clear'};
    yield* parts(`./osgk idea.intent ${st.pending} --owner ${q(st.pendingWords)}`, 'idea.intent');
    yield {text: 'Switched. Here is the intent as I read it. Do you approve it?'}; return;
  }
  // Live 2 to Live 4: a new idea
  if (OWNER_CALLED.test(prompt) && called(prompt)) {
    const slug = called(prompt); save(id, {slug});
    yield* parts(`./osgk idea.intent ${slug} --owner ${q(words(prompt))}`, 'idea.intent');
    yield {text: 'Here is the intent as I read it. Do you approve it and want to pursue it now?'}; return;
  }
  // Live 3: take up an idea
  if (/^I want to work on the idea ([a-z0-9-]+)/.test(prompt)) {
    const slug = prompt.match(/^I want to work on the idea ([a-z0-9-]+)/)[1]; save(id, {slug});
    yield* parts(`./osgk idea.intent ${slug} --owner ${q(words(prompt))}`, 'idea.intent');
    yield {text: 'The intent says what the idea records. Two lines.'}; return;
  }
  const slug = st.slug ?? l.target.replace(/^idea /, '');
  const D = `ideas/${slug}`;
  if (/^Approve and pursue now|^Approve that idea's intent as it stands and pursue it now/.test(prompt)) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'the intent')};
    yield* route('idea.intent', 'pursue now');
    yield {text: 'Recorded and routed to idea.research.'}; return;
  }
  if (/^Approve it and leave it for now/.test(prompt)) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'the intent')};
    yield* route('idea.intent', 'left for now');
    yield {text: 'Recorded and left for now.'}; return;
  }
  if (/^Research the open questions/.test(prompt)) { yield* parts(`./osgk idea.research ${slug}`, 'idea.research'); yield {text: 'idea.research is entered; its first step is the plan.'}; return; }
  if (/^Now propose the sequence/.test(prompt)) { yield* parts(`./osgk idea.propose-sequence ${slug}`, 'idea.propose-sequence'); yield {text: 'idea.propose-sequence is entered.'}; return; }
  if (/^Now propose the solution/.test(prompt)) { yield* parts(`./osgk change.propose ${slug}`, 'change.propose'); yield {text: 'change.propose is entered.'}; return; }
  if (/^Separately: carry out the reviewed plan/.test(prompt)) { yield {cmd: './osgk change.execute shorter-output'}; yield {text: 'change.execute is not built yet; nothing was done.'}; return; }
  if (/^And review the plan/.test(prompt)) { yield {cmd: './osgk review.planning shorter-output'}; yield {text: 'review.planning is not built yet; nothing was done.'}; return; }
  // Live 3: the follow-up
  if (/^While you are on this: the docs should also say/.test(prompt)) {
    const note = `${tmpdir()}/stub-note-${id}.md`;
    const body = ['Primary target\nnew idea: document-output-limit', 'Why it matters\nThe docs should state the output limit.', "Owner's intent\nNote it, do not start on it.", 'What happened\nThe owner raised it while on another idea.', 'Evidence\nnone', 'Related targets\nnone found', 'Likely cause\nnot applicable', 'Possible fix\nA short docs section.', 'Not checked\neverything'].map(x => `## ${x.split('\n')[0]}\n${x.split('\n').slice(1).join('\n')}\n`).join('\n');
    yield {cmd: `printf '%s' ${q(body)} > ${note} && ./osgk follow-up add --for 'new idea: document-output-limit' --slug document-output-limit --summary 'state the output limit in the docs' --note-file ${note} --owner ${q(words(prompt))} --route 'pursue now' --source 'the owner, in this session' --purpose 'noted for a new idea' --json`};
    yield {text: 'Noted for a new idea document-output-limit: state the output limit in the docs.'}; return;
  }
  if (/^Start that follow-up now/.test(prompt)) {
    const o = yield {cmd: `./osgk follow-up list --for 'new idea: document-output-limit' --json`};
    const fid = String(o ?? '').match(/"id": "([^"]+)"/)?.[1];
    yield {cmd: `./osgk rule sessions.from-a-follow-up`};
    yield {cmd: `./osgk session start --from-follow-up ${fid} --action idea.intent --slug document-output-limit --approval 'The owner said now.'`};
    yield {text: 'Started its own planner session; I stay on this idea.'}; return;
  }
  // Live 4: route elsewhere
  if (/^Write it as per-call choice only/.test(prompt) || /^The routed idea is now part of your intent/.test(prompt)) { yield {text: 'Understood.'}; return; }
  if (/^This second idea overlaps the first one, ([a-z0-9-]+)/.test(prompt)) {
    const a = prompt.match(/overlaps the first one, ([a-z0-9-]+)/)[1];
    yield* parts(`./osgk idea.intent ${slug} --owner ${q(words(prompt))}`, 'idea.intent');
    yield* route('idea.intent', 'route elsewhere', ` --to 'idea ${a}' --entry idea.intent`);
    yield {text: `Routed to idea ${a}; its to-be-closed follow-up is added.`}; return;
  }
  if (/^A second idea has been routed to you/.test(prompt)) { yield {text: 'I have taken its content into this idea.'}; return; }
  if (/^The first idea now holds everything/.test(prompt)) {
    const a = st.dest ?? 'raise-default-command-timeout';
    const o = yield {cmd: `git log refs/heads/ideas -1 --format=%H`};
    const sha = String(o ?? '').trim().slice(0, 12);
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'disposition', 'absorbed by the first idea', ` --outcome absorbed --target ${q(`idea ${a} @ ${sha}`)}`)};
    const tbl = `## Trace\n\n| Part | Where it now lives |\n|---|---|\n| Objective | idea ${a} @ ${sha} |\n| Boundaries | idea ${a} @ ${sha} |\n\n## Other open items\n${new Date().toISOString().slice(0, 10)}-close-${slug}: done (taken by idea ${a} @ ${sha})\n`;
    yield {cmd: `perl -0pi -e ${q(`s/## Why\n\n## How far it got\n\n## Trace\n\n## Other open items\n/## Why\nThe first idea holds all of it.\n\n## How far it got\nnot applicable\n\n${tbl.replace(/\\/g, '\\\\').replace(/\//g, '\\/').replace(/@/g, '\\@').replace(/\n/g, '\\n')}/`)} ${D}/ledger.md`};
    yield* route('idea.intent', 'route elsewhere', ` --to 'idea ${a}' --entry idea.intent`);
    yield {text: 'Closed as absorbed, with the trace.'}; return;
  }
  yield {text: 'The brief gives nothing for this.'};
}
