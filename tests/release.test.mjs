import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { nextVersion } from '../tools/publish.mjs';

test('version increments from the published copy, including retries and rollover', () => {
  assert.equal(nextVersion(null), 'v001');
  assert.equal(nextVersion("const RELEASE = 'v001';"), 'v002');
  assert.equal(nextVersion("const RELEASE = 'v001';"), 'v002');
  assert.equal(nextVersion("const RELEASE = 'v099';"), 'v100');
  assert.equal(nextVersion("const RELEASE = 'v999';"), 'v1000');
  assert.throws(() => nextVersion('bad version'));
});

test('two pushes to a temporary local remote yield v001 then v002, a retry does nothing', t => {
  const root = resolve(tmpdir());
  const folder = mkdtempSync(join(root, 'webtimer-test-'));
  t.after(() => {
    if (dirname(resolve(folder)) === root) rmSync(folder, { recursive: true, force: true });
  });
  const cwd = join(folder, 'work');
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  // Only local Git paths are used in this fixture.
  env.GIT_ALLOW_PROTOCOL = 'file';
  const options = { cwd, env, encoding: 'utf8', stdio: 'pipe' };
  const git = (...args) => execFileSync('git', args, options).trim();
  const publish = () => execFileSync(process.execPath,
    [fileURLToPath(new URL('../tools/publish.mjs', import.meta.url))], options);
  execFileSync('git', ['init', '-q', '--bare', '-b', 'main', join(folder, 'remote.git')], { env });
  execFileSync('git', ['init', '-q', '-b', 'main', cwd], { env });
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'commit.gpgsign', 'false');
  git('remote', 'add', 'origin', '../remote.git');
  git('commit', '--allow-empty', '-m', 'before versioning');
  git('push', '-u', 'origin', 'main');
  writeFileSync(join(cwd, 'version.js'), "const RELEASE = 'v001';\n");
  for (const file of ['index.html', 'style.css', 'locales.js', 'home-names.js', 'timer.js', 'app.js', 'LICENSE']) {
    copyFileSync(new URL('../' + file, import.meta.url), join(cwd, file));
  }
  for (const dir of ['history','tools']) mkdirSync(join(cwd,dir));
  writeFileSync(join(cwd,'history/index.json'),'[]\n');
  writeFileSync(join(cwd,'tools/blocked-versions.json'),'[]\n');
  git('add', '.');
  git('commit', '-m', 'first');
  publish();
  assert.equal(git('show', 'origin/main:version.js'), "const RELEASE = 'v001';");
  const first = git('rev-parse', 'HEAD');
  publish();
  assert.equal(git('rev-parse', 'HEAD'), first);
  git('commit', '--allow-empty', '-m', 'second');
  publish();
  assert.equal(git('show', 'origin/main:version.js'), "const RELEASE = 'v002';");
  assert.match(git('show','origin/main:history/v001.html'),/archive:webTimer:v001/);
  assert.match(git('show', 'origin/main:webTimer.html'), /const RELEASE = 'v002'/);
  assert.equal(git('rev-parse', 'HEAD'), git('rev-parse', 'origin/main'));
});
