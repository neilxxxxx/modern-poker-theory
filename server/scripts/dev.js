import { spawn } from 'node:child_process';

const backend = spawn(process.execPath, ['server/index.js'], {
  env: { ...process.env, PORT: process.env.PORT ?? '3000' },
  stdio: 'inherit',
});

const frontend = spawn('npm', ['run', 'dev', '--', '--host', '127.0.0.1'], {
  env: process.env,
  stdio: 'inherit',
});

function stop(signal) {
  backend.kill(signal);
  frontend.kill(signal);
}

backend.on('exit', code => {
  frontend.kill('SIGTERM');
  process.exitCode = code ?? 1;
});

frontend.on('exit', code => {
  backend.kill('SIGTERM');
  process.exitCode = code ?? 1;
});

process.on('SIGINT', () => stop('SIGINT'));
process.on('SIGTERM', () => stop('SIGTERM'));
