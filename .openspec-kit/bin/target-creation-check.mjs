#!/usr/bin/env node
import {readFile} from 'node:fs/promises';
import {inspectTargetCreation, createCreationApiReader, renderCreationCheck} from '../lib/target-creation-check.mjs';

export async function runCreationCheck(args, root) {
  if (args.length === 1 && args[0] === '--help') return {renderedAgent: 'Usage: ./osgk target-creation-check --repository OWNER/REPO --kind change|improvement|roadmap --identity slug [--previous observation.json] [--json]\nRead-only creation evidence; no fetch, checkout, target write or permission grant.\n'};
  const options = {}, seen = new Set();
  for (let i = 0; i < args.length; i++) {
    const option = args[i];
    if (seen.has(option) || !['--repository','--kind','--identity','--previous','--json'].includes(option)) throw Error('creation-option-invalid');
    seen.add(option);
    if (option === '--json') continue;
    if (!args[i + 1] || args[i + 1].startsWith('--')) throw Error('creation-value-missing');
    options[option.slice(2)] = args[++i];
  }
  if (options.previous) {
    const raw = await readFile(options.previous);
    if (raw.length > 8 * 1024 * 1024) throw Error('previous-evidence-too-large');
    options.previous = JSON.parse(raw);
  }
  const observation = await inspectTargetCreation({...options, request: createCreationApiReader({cwd: root})});
  return {observation, renderedAgent: renderCreationCheck(observation)};
}
