/**
 * scripts/build.js
 *
 * Scopre ricorsivamente tutti i file .html sorgente e per ognuno:
 *  1. Sostituisce i link relativi interni .html → .min.html
 *     (solo href con percorso relativo, NON tocca URL assolute)
 *  2. Aggiorna il riferimento CSS: style.css → style.min.css
 *  3. Minifica l'HTML e scrive il file .min.html corrispondente
 *
 * Per aggiungere nuove pagine non serve modificare questo script:
 * basta creare il file .html sorgente e il build lo rileverà in automatico.
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const { minify } = require('html-minifier-terser');

const ROOT = path.resolve(__dirname, '..');

// Cartelle da ignorare durante la scansione ricorsiva
const IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  '.vercel',
  'scripts',
]);

// File HTML da escludere dalla build (template, scaffolding, ecc.)
const EXCLUDE_FILES = new Set([
  'template.html',
]);

/**
 * Restituisce tutti i file .html sorgente (non .min.html) trovati
 * ricorsivamente a partire da `dir`, con percorso relativo rispetto a ROOT.
 * @param {string} dir
 * @param {string[]} results
 * @returns {string[]}
 */
function findHtmlFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) {
        findHtmlFiles(path.join(dir, entry.name), results);
      }
    } else if (
      entry.name.endsWith('.html') &&
      !entry.name.endsWith('.min.html') &&
      !EXCLUDE_FILES.has(entry.name)
    ) {
      results.push(path.relative(ROOT, path.join(dir, entry.name)));
    }
  }
  return results;
}

const MINIFY_OPTIONS = {
  collapseWhitespace:            true,
  removeComments:                true,
  removeRedundantAttributes:     true,
  removeScriptTypeAttributes:    true,
  removeStyleLinkTypeAttributes: true,
  useShortDoctype:               false,
  minifyCSS:                     true,
  // false per non alterare i blocchi JSON-LD (application/ld+json)
  minifyJS:                      false,
};

async function build() {
  const srcFiles = findHtmlFiles(ROOT);

  if (srcFiles.length === 0) {
    console.log('Nessun file HTML sorgente trovato.');
    return;
  }

  for (const srcRel of srcFiles) {
    const srcPath  = path.join(ROOT, srcRel);
    const destRel  = srcRel.replace(/\.html$/, '.min.html');
    const destPath = path.join(ROOT, destRel);

    let content = fs.readFileSync(srcPath, 'utf8');

    // Sostituisce href con percorso relativo che punta a .html → .min.html
    // Cattura solo percorsi che iniziano con . (relativi), NON URL assolute
    content = content.replace(
      /href="(\.[^"]*?)\.html"/g,
      'href="$1.min.html"'
    );

    // Aggiorna il riferimento CSS: style.css → style.min.css
    content = content.replace(
      /href="(\.[^"]*?)style\.css"/g,
      'href="$1style.min.css"'
    );

    const minified = await minify(content, MINIFY_OPTIONS);
    fs.writeFileSync(destPath, minified, 'utf8');
    console.log(`  ✓  ${srcRel} → ${destRel}`);
  }

  console.log(`\nBuild HTML completata. (${srcFiles.length} file processati)`);
}

build().catch((err) => {
  console.error('\nErrore durante la build:', err.message);
  process.exit(1);
});
