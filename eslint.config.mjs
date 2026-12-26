import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const requireFromHere = createRequire(import.meta.url);

async function loadFromEnv(name) {
  const nodeModules = process.env.GOVKIT_NODE_MODULES;
  if (!nodeModules) {
    return (await import(name)).default;
  }
  const resolved = requireFromHere.resolve(name, { paths: [dirname(nodeModules)] });
  return (await import(pathToFileURL(resolved).href)).default;
}

const js = await loadFromEnv('@eslint/js');
const globals = await loadFromEnv('globals');

export default [
  {
    ignores: ['node_modules/**', '.govkit/**', 'tests/govkit/host-config/**'],
  },
  {
    files: [
      'govkit/bin/**/*.mjs',
      'govkit/examples/*.mjs',
      'tools/**/*.mjs',
      'tests/**/*.mjs',
    ],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
    },
    rules: {
      ...js.configs.recommended.rules,
      complexity: ['error', 10],
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
];
