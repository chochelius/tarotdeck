import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/** Sync compiled static output from dist/ to the repository root for GitHub Pages (main /). */
const distDir = path.resolve('dist');
const rootDir = path.resolve('.');
const syncDirs = ['assets', 'cards', 'cards-marseille'];

for (const dir of syncDirs) {
  const dest = path.join(rootDir, dir);
  const src = path.join(distDir, dir);
  rmSync(dest, { recursive: true, force: true });
  if (existsSync(src)) {
    cpSync(src, dest, { recursive: true });
  }
}

cpSync(path.join(distDir, 'index.html'), path.join(rootDir, 'index.html'));
writeFileSync(path.join(rootDir, '.nojekyll'), '');
