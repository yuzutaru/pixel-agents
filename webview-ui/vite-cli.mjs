// The core asset modules imported by vite.config.ts are ESM source loaded
// through Vite's bundled config loader. Marking them as ESM for the native
// loader would break the repo's CJS TypeScript build (Node16 resolution), so
// silence the forward-compat warning until the native loader can handle them.
process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = 'true';

import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const viteRoot = path.dirname(require.resolve('vite/package.json'));
await import(pathToFileURL(path.join(viteRoot, 'bin/vite.js')).href);
