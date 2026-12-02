import { spawn } from 'node:child_process';
import { statSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const [packagePath, command, ...args] = process.argv.slice(2);

if (!packagePath || !command) {
  console.error('Usage: yarn in <package-path> <command> [args...]');
  process.exit(1);
}

const root = process.cwd();
const target = path.resolve(root, packagePath);

if (target !== root && !target.startsWith(root + path.sep)) {
  console.error('Package path must stay inside the repository');
  process.exit(1);
}

let isDirectory;
try {
  isDirectory = statSync(target).isDirectory();
} catch {
  isDirectory = false;
}

if (!isDirectory) {
  console.error(`Package path is not a directory: ${packagePath}`);
  process.exit(1);
}

const child = spawn(command, args, {
  cwd: target,
  stdio: 'inherit',
});

child.on('error', (error) => {
  console.error(error.message);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
