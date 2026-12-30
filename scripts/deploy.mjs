import { execFileSync, execSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

/** Run tests, build dist/, and force-push static output to origin/gh-pages. */
function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, { stdio: 'inherit', ...opts });
}

function readGit(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

execSync('npm test && npm run build', { stdio: 'inherit' });

const sha = readGit(['rev-parse', '--short', 'HEAD']);
const remoteUrl = readGit(['remote', 'get-url', 'origin']);
const tmpDir = mkdtempSync(path.join(tmpdir(), 'tarotdeck-gh-pages-'));

try {
  cpSync(path.resolve('dist'), tmpDir, { recursive: true });
  writeFileSync(path.join(tmpDir, '.nojekyll'), '');

  run('git', ['init', '-b', 'gh-pages'], { cwd: tmpDir });
  run('git', ['add', '-A'], { cwd: tmpDir });
  run('git', ['commit', '-m', `Deploy dist (${sha})`], { cwd: tmpDir });
  run('git', ['remote', 'add', 'origin', remoteUrl], { cwd: tmpDir });
  run('git', ['push', '--force', 'origin', 'gh-pages'], { cwd: tmpDir });
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}
