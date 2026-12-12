import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve('C:/Users/HP/.gemini/antigravity/scratch/one-stroke-neon');
const dist = path.join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// Ordered module list (dependencies before dependents)
const modules = [
  'src/i18n.js',
  'src/graph.js',
  'src/generator.js',
  'src/audio.js',
  'src/bridge.js',
  'src/renderer.js',
  'src/main.js',
];

function stripModuleSyntax(code) {
  return code
    // Remove import statements (single and multi-line)
    .replace(/^import\s+(?:[\s\S]*?)\s+from\s+['"][^'"]+['"];?\s*$/gm, '')
    // Convert `export const/let/function/class` -> `const/let/function/class`
    .replace(/^export\s+(const|let|var|function|class)\s+/gm, '$1 ')
    // Remove standalone `export { ... };`
    .replace(/^export\s+\{[^}]*\};?\s*$/gm, '');
}

const bundledJs = [
  '/* One Line Neon - Production Bundle */',
  '(function () {',
  '  "use strict";',
  ...modules.map((rel) => {
    const src = readFileSync(path.join(root, rel), 'utf8');
    return `\n// --- ${rel} ---\n${stripModuleSyntax(src)}`;
  }),
  '})();',
].join('\n');

writeFileSync(path.join(dist, 'app.js'), bundledJs, 'utf8');

const css = readFileSync(path.join(root, 'src/styles.css'), 'utf8');
writeFileSync(path.join(dist, 'styles.css'), css, 'utf8');

const bridgeConfig = readFileSync(path.join(root, 'playgama-bridge-config.json'), 'utf8');
writeFileSync(path.join(dist, 'playgama-bridge-config.json'), bridgeConfig, 'utf8');

const html = readFileSync(path.join(root, 'index.html'), 'utf8')
  .replace('href="./src/styles.css"', 'href="./styles.css"')
  .replace('<script type="module" src="./src/main.js"></script>', '<script src="./app.js"></script>');

writeFileSync(path.join(dist, 'index.html'), html, 'utf8');

console.log('Built dist/ successfully:', ['index.html', 'app.js', 'styles.css', 'playgama-bridge-config.json'].join(', '));
