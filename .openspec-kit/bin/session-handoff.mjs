#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { sessionHandoff, handoffResult } from '../lib/session-handoff/index.mjs';

export async function main(args = process.argv.slice(2)) {
  const [operation, ...rest] = args;
  const options = {};
  let packet = '';
  try {
    for (let i = 0; i < rest.length; i += 2) {
      const name = rest[i];
      if (!['--implementation', '--packet-file', '--request-file'].includes(name) || !rest[i + 1]) {
        throw new Error('Usage: session-handoff.mjs <start|wait|collect|end|detach> --implementation manual --packet-file <path> | start --implementation paseo|paseo-review --request-file <json>');
      }
      if (Object.hasOwn(options, name)) throw new Error(`duplicate-option: ${name}`);
      options[name] = rest[i + 1];
    }
    const implementation = options['--implementation'] ?? 'manual';
    // Paseo packets are composed from --request-file fields; only manual takes a free packet.
    if (!options['--packet-file'] && implementation === 'manual') throw new Error('packet-file-required');
    if (options['--packet-file']) packet = await readFile(options['--packet-file'], 'utf8');
    const request = options['--request-file'] ? JSON.parse(await readFile(options['--request-file'], 'utf8')) : {};
    return await sessionHandoff(operation, { ...request, implementation: options['--implementation'] ?? 'manual', packet });
  } catch (error) {
    return handoffResult(options['--implementation'] ?? 'manual', 'refused', error.message, packet);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await main();
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (result.status === 'refused') process.exitCode = 1;
}
