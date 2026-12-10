// Loads TypeScript modules from a Tessera checkout by transpiling them to CommonJS in memory.
// The `typescript` package comes from this repository's node_modules (Quartz depends on it) or, failing
// that, from the Tessera checkout's node_modules. Nothing is installed or written.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function requireTypeScript(tesseraRoot) {
  const docsRoot = path.resolve(__dirname, '..');
  try {
    return require(require.resolve('typescript', { paths: [docsRoot, tesseraRoot] }));
  } catch {
    throw new Error(
      `Cannot find the "typescript" package in ${docsRoot}/node_modules or ${tesseraRoot}/node_modules. ` +
        'Run "npm ci" in one of the two folders.',
    );
  }
}

// Returns { ts, loadTS(relativePath) }. loadTS transpiles one module and its relative imports; a bare
// import (a package) is an error, so only dependency-free modules of the app load.
function createLoader(tesseraRoot) {
  const root = path.resolve(tesseraRoot);
  const ts = requireTypeScript(root);
  const cache = {};
  function loadTS(rel) {
    const file = path.join(root, rel);
    if (cache[file]) return cache[file].exports;
    const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: 'CommonJS', target: 'ES2022' } }).outputText;
    const mod = { exports: {} };
    cache[file] = mod;
    const req = (r) => {
      if (!r.startsWith('.')) throw new Error('unexpected import ' + r + ' in ' + rel);
      const p = path.resolve(path.dirname(file), r);
      for (const ext of ['.ts', '.tsx', '/index.ts']) if (fs.existsSync(p + ext)) return loadTS(path.relative(root, p + ext));
      throw new Error('cannot resolve ' + r);
    };
    vm.runInNewContext(js, { module: mod, exports: mod.exports, require: req, console, Array, Object, Set, Map });
    return mod.exports;
  }
  return { ts, loadTS };
}

module.exports = { createLoader };
