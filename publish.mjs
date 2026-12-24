// GitHub Pages serves the main branch root. Replace only generated files.
import { copyFileSync, cpSync, readdirSync, unlinkSync } from 'node:fs';
const dir = '.build/release';
cpSync(`${dir}/app`, 'app', { recursive: true });
copyFileSync(`${dir}/site.html`, 'index.html');
const current = new Set(readdirSync(`${dir}/app`));
for (const name of readdirSync('app')) {
  if (!current.has(name) && /^site-[\w-]+\.(js|css)$/.test(name)) unlinkSync(`app/${name}`);
}
