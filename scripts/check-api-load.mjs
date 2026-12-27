// Loads the Node.js functions in api/ the way Vercel does: each file compiled on its own, not bundled,
// and without Node guessing the module format. The local build bundles these files, so it hides a missing
// .js extension or a missing "type": "module", which once took the contact form down (CHG-0037).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
// Inside the project, so packages and package.json are found as they are on Vercel.
const outDir = path.join(root, '.api-check');

function compile(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      compile(file);
    } else if (entry.name.endsWith('.ts')) {
      const { outputText } = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
      });
      const target = path.join(outDir, file.replace(/\.ts$/, '.js'));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, outputText);
    }
  }
}

let failed = false;
try {
  compile('api');
  for (const name of fs.readdirSync(path.join(root, 'api')).filter((file) => file.endsWith('.ts'))) {
    // Edge functions are bundled by Vercel, so only the Node.js ones need this check.
    if (!/runtime:\s*'nodejs'/.test(fs.readFileSync(path.join(root, 'api', name), 'utf8'))) continue;
    const url = pathToFileURL(path.join(outDir, 'api', name.replace(/\.ts$/, '.js'))).href;
    const script = `const { default: api } = await import(${JSON.stringify(url)});
      const { status } = await api.fetch(new Request('http://localhost/'));
      if (status !== 405) throw new Error('expected 405 for GET, got ' + status);`;
    const run = spawnSync(process.execPath, ['--no-experimental-detect-module', '--input-type=module', '-e', script], { encoding: 'utf8' });
    if (run.status === 0) {
      console.log(`ok   api/${name}`);
    } else {
      failed = true;
      console.error(`FAIL api/${name}\n${run.stderr}`);
    }
  }
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}
process.exitCode = failed ? 1 : 0;
