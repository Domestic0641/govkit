import { spawn } from 'node:child_process';

function shellQuote(value) { return `'${String(value).replaceAll("'", "'\\''")}'`; }

export async function runAtPrompt(command, args, { cwd, prompt, response, timeoutMs = 10_000, env = process.env, pseudoTty = false } = {}) {
  return await new Promise((resolve, reject) => {
    const executable = pseudoTty ? 'script' : command;
    const executableArgs = pseudoTty ? ['-qfec', [command, ...args].map(shellQuote).join(' '), '/dev/null'] : args;
    const child = spawn(executable, executableArgs, { cwd, env, detached: process.platform !== 'win32', stdio: ['pipe', 'pipe', 'pipe'] });
    let output = ''; let responded = false; let settled = false; let timedOut = false;
    const finish = (callback, value) => { if (settled) return; settled = true; clearTimeout(timer); callback(value); };
    const inspect = (chunk) => { output += chunk; if (!responded && output.includes(prompt)) { responded = true; child.stdin.end(`${response}\n`); } };
    child.stdout.on('data', (chunk) => inspect(String(chunk))); child.stderr.on('data', (chunk) => inspect(String(chunk)));
    child.on('error', (error) => finish(reject, Object.assign(error, { output })));
    child.on('close', (status, signal) => timedOut ? finish(reject, Object.assign(new Error('prompt-timeout'), { output, cleanup: 'process-group-exited' })) : finish(resolve, { status, signal, output, responded }));
    const timer = setTimeout(() => {
      timedOut = true;
      try { process.kill(process.platform === 'win32' ? child.pid : -child.pid, 'SIGKILL'); } catch {}
    }, timeoutMs);
  });
}
