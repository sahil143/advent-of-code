import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import url from 'node:url';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts', 'in.js');

test('runs a command inside a package directory', async () => {
  const { stdout } = await execFileAsync('node', [
    script,
    'advents/2026',
    'node',
    '-e',
    'console.log(process.cwd())',
  ]);
  assert.equal(stdout.trim(), path.join(root, 'advents', '2026'));
});

test('rejects paths outside the repository', async () => {
  await assert.rejects(
    execFileAsync('node', [script, '..', 'node', '-e', 'console.log("should not run")']),
    /must stay inside the repository/
  );
});
