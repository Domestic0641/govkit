#!/usr/bin/env node
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadManifest, normalizedContract, stableJson, renderCatalog, CONTRACT_PATH, CATALOG_PATH } from '../lib/governance-qualification/manifest.mjs';

const check = process.argv.includes('--check');
const root = resolve(process.cwd());
const { manifest } = await loadManifest(root);
const outputs = [[CONTRACT_PATH, stableJson(normalizedContract(manifest))],[CATALOG_PATH, renderCatalog(manifest)]];
for (const [path, expected] of outputs) {
  const absolute = resolve(root, path);
  if (check) {
    let actual = ''; try { actual = await readFile(absolute, 'utf8'); } catch {}
    if (actual !== expected) { console.error(`generated projection drift: ${path}`); process.exitCode = 1; }
  } else { await mkdir(new URL('.', `file://${absolute}`), { recursive: true }); await writeFile(absolute, expected); }
}
