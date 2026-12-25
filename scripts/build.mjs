import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(projectRoot, 'dist');

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(resolve(projectRoot, 'index.html'), resolve(output, 'index.html'));
cpSync(resolve(projectRoot, 'details'), resolve(output, 'details'), { recursive: true });

console.log('Static invitation built in dist/.');
