import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

process.env.ASTRO_BASE = '/magnificat';
const res = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit', shell: true });
if (res.status !== 0) process.exit(res.status ?? 1);

writeFileSync('dist/.nojekyll', '');
console.log('Build para GitHub Pages concluido (base: /magnificat, dist/.nojekyll criado).');
