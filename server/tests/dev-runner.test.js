import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));

test('app:dev points to an existing local dev runner', () => {
  assert.equal(packageJson.scripts['app:dev'], 'node server/scripts/dev.js');
  assert.equal(existsSync('server/scripts/dev.js'), true);
});

test('Vite dev server proxies API requests to the backend port', () => {
  const viteConfig = readFileSync('vite.config.ts', 'utf8');
  assert.match(viteConfig, /server:\s*{/);
  assert.match(viteConfig, /proxy:\s*{/);
  assert.match(viteConfig, /['"]\/api['"]:/);
});
