import { spawnSync } from 'node:child_process';
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';
const run = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['exec','--yes','--package=esbuild@0.25.5','--','esbuild','src/app.jsx','--bundle','--minify','--jsx=automatic','--target=es2020','--outfile=dist/Asset/dist/app.js'], {stdio:'inherit',shell:process.platform==='win32'});
if (run.status !== 0) process.exit(run.status || 1);
mkdirSync('dist',{recursive:true});
copyFileSync('index.html','dist/index.html');
