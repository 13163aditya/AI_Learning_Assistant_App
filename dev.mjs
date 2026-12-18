import { spawn } from 'node:child_process';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWindows = process.platform === 'win32';

const services = [
  { name: 'backend', cwd: path.join(__dirname, 'backend') },
  {
    name: 'frontend',
    cwd: path.join(__dirname, 'frontend', 'ai-learning-assistant'),
  },
];

const pipeOutput = (stream, prefix, target) => {
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
  rl.on('line', (line) => {
    target.write(`[${prefix}] ${line}\n`);
  });
};

const children = services.map(({ name, cwd }) => {
  const command = isWindows ? 'cmd.exe' : 'npm';
  const args = isWindows ? ['/c', 'npm', 'run', 'dev'] : ['run', 'dev'];

  const child = spawn(command, args, {
    cwd,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  pipeOutput(child.stdout, name, process.stdout);
  pipeOutput(child.stderr, name, process.stderr);

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });

  return child;
});

const shutdown = () => {
  for (const child of children) {
    if (!child.killed) {
      if (isWindows && child.pid) {
        spawn('taskkill', ['/pid', String(child.pid), '/t', '/f'], {
          stdio: 'ignore',
        });
      } else {
        child.kill('SIGTERM');
      }
    }
  }
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
