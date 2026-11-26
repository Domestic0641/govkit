#!/usr/bin/env node
// The self-test of the session-file fallback (task 8.1 wrote it; Change Review round 1, finding 4 adds this case): a session with no
// `osgk.session` entry (every v1 session, and a v2 `review.worker`) is matched to its pi file by place and time. No model, no Paseo.
//   node session-file-test.mjs     prints one line per case and "0 problems", or the failures; exit 1 on a failure
import {mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const tmp = mkdtempSync(join(tmpdir(), 'c7a-sessfile-')), problems = [];
process.env.PI_CODING_AGENT_DIR = tmp;
const {v1SessionFile} = await import('./driver.mjs');
const cwd = join(tmp, 'work', 'wt'); mkdirSync(cwd, {recursive: true});
const dir = join(tmp, 'sessions', `--${cwd.replace(/^[\\/]/, '').replace(/[\\/:]/g, '-')}--`); mkdirSync(dir, {recursive: true});
const file = (name, ts, c = cwd) => { const p = join(dir, name); writeFileSync(p, JSON.stringify({type: 'session', timestamp: ts, cwd: c}) + '\n'); return p; };
const near = file('near.jsonl', '2026-11-26T07:45:21.000Z'), far = file('far.jsonl', '2026-11-26T07:47:00.000Z'), other = file('other.jsonl', '2026-11-26T07:45:20.000Z', join(tmp, 'elsewhere'));
const check = (name, got, want) => { const ok = got === want; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); if (!ok) problems.push(`${name}: got ${got}, want ${want}`); };
const used = new Set();
check('the nearest file by header time, within 60 s', v1SessionFile({Cwd: cwd, CreatedAt: '2026-11-26T07:45:22.000Z'}, used), near);
check('a file already taken by another session is not used again', v1SessionFile({Cwd: cwd, CreatedAt: '2026-11-26T07:45:22.000Z'}, new Set([near])), null);
check('a file more than 60 s away is not matched', v1SessionFile({Cwd: cwd, CreatedAt: '2026-11-26T07:50:00.000Z'}, used), null);
check('a file whose header names another folder is not matched', v1SessionFile({Cwd: cwd, CreatedAt: '2026-11-26T07:45:20.000Z'}, new Set([near])) === other, false);
check('no folder, no match', v1SessionFile({Cwd: join(tmp, 'nowhere'), CreatedAt: '2026-11-26T07:45:21.000Z'}, used), null);
rmSync(tmp, {recursive: true, force: true});
console.log(`${problems.length} problems`); for (const p of problems) console.log(p); process.exit(problems.length ? 1 : 0);
