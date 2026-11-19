// Probe 1 driver: starts one session in T2, polls `paseo inspect` every half second, and runs the steps of
// live-check.md section 5. Output under R/probe1.
import {execFileSync, spawn} from 'node:child_process';
import {appendFileSync, writeFileSync, existsSync} from 'node:fs';
const OUT = '/home/ubuntu/.cache/osgk-work/sa-live/probe1';
const T2 = '/home/ubuntu/Dev/remote-exec-sessions', WS = process.argv[2];
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI|PASEO|OSGK)_/.test(k)));
const paseo = (...a) => execFileSync('paseo', a, {env, encoding: 'utf8', timeout: 900000});
const note = o => appendFileSync(`${OUT}/driver.jsonl`, JSON.stringify({t: Date.now(), ...o}) + '\n');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = JSON.parse(paseo('run', '--background', '--json', '--workspace', WS, '--cwd', T2, '--provider', 'pi',
  '--model', 'claude-bridge/claude-sonnet-5-5', '--thinking', 'low', '--title', 'probe one',
  '[osgk session start] from probe-driver\nReply with the single word ok.'));
const id = run.agentId ?? run.id; note({step: 'started', run});
const poller = spawn('bash', ['-c', `while true; do s=$(paseo inspect ${id} --json 2>&1 | tr -d '\\n' | grep -oE '"status": *"[a-z]+"'); echo "$(date +%s%3N) $s" >> ${OUT}/status.txt; sleep 0.5; done`], {env, stdio: 'ignore', detached: true});
await sleep(3000);
let t = Date.now(); paseo('wait', id, '--timeout', '600'); note({step: 'wait-1 returned', ms: Date.now() - t});
await sleep(15000);
t = Date.now(); paseo('wait', id, '--timeout', '600'); note({step: 'wait-2 returned', ms: Date.now() - t});
paseo('send', '--no-wait', id, 'Run `sleep 60` in bash, then reply with the word done.');
note({step: 'sent sleep'}); await sleep(15000);
writeFileSync(`${OUT}/deliver-1.json`, JSON.stringify({text: '[osgk session return] from probe-driver\nReply with the single word delivered.'}));
note({step: 'wrote deliver-1'});
await sleep(5000);
t = Date.now(); paseo('wait', id, '--timeout', '600'); note({step: 'wait-3 returned', ms: Date.now() - t});
await sleep(20000);
paseo('wait', id, '--timeout', '600'); note({step: 'wait-4 returned'});
writeFileSync(`${OUT}/inspect-final.json`, paseo('inspect', id, '--json'));
writeFileSync(`${OUT}/logs.txt`, paseo('logs', id));
process.kill(-poller.pid); note({step: 'done', id});
