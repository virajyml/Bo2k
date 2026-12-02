/**
 * BO2K — Production Static Site Generator (SSG) for Netlify / Static CDN
 * Generates a clean, standalone, self-contained `dist/` directory.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARCHIVE_BOOKS } from './src/data/books.js';
import { prerenderHome, prerenderExplore, prerenderBook, prerenderTerms, prerenderPrivacy } from './src/seo/prerender.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('🚀 Building BO2K static distribution into ./dist/ ...');

// 1. Prepare clean dist/
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
ensureDir(distDir);

// 2. Prerender Homepage
const homeHtml = prerenderHome();
fs.writeFileSync(path.join(distDir, 'index.html'), homeHtml, 'utf8');
fs.writeFileSync(path.join(__dirname, 'index.html'), homeHtml, 'utf8');
console.log('  ✓ dist/index.html & ./index.html (Prerendered Homepage)');

// 3. Prerender Explore Page
const exploreDist = path.join(distDir, 'explore');
ensureDir(exploreDist);
const exploreHtml = prerenderExplore();
fs.writeFileSync(path.join(exploreDist, 'index.html'), exploreHtml, 'utf8');
const rootExploreDir = path.join(__dirname, 'explore');
ensureDir(rootExploreDir);
fs.writeFileSync(path.join(rootExploreDir, 'index.html'), exploreHtml, 'utf8');
console.log('  ✓ dist/explore/index.html & ./explore/index.html (Prerendered Curated Library)');

// 3b. Prerender Terms & Conditions Page
const termsDist = path.join(distDir, 'terms');
ensureDir(termsDist);
const termsHtml = prerenderTerms();
fs.writeFileSync(path.join(termsDist, 'index.html'), termsHtml, 'utf8');
const rootTermsDir = path.join(__dirname, 'terms');
ensureDir(rootTermsDir);
fs.writeFileSync(path.join(rootTermsDir, 'index.html'), termsHtml, 'utf8');
console.log('  ✓ dist/terms/index.html & ./terms/index.html (Prerendered Terms & Conditions)');

// 3c. Prerender Privacy Policy Page
const privacyDist = path.join(distDir, 'privacy');
ensureDir(privacyDist);
const privacyHtml = prerenderPrivacy();
fs.writeFileSync(path.join(privacyDist, 'index.html'), privacyHtml, 'utf8');
const rootPrivacyDir = path.join(__dirname, 'privacy');
ensureDir(rootPrivacyDir);
fs.writeFileSync(path.join(rootPrivacyDir, 'index.html'), privacyHtml, 'utf8');
console.log('  ✓ dist/privacy/index.html & ./privacy/index.html (Prerendered Privacy Policy)');

// 4. Prerender All Book Pages
let bookCount = 0;
for (const book of ARCHIVE_BOOKS) {
  const bookDist = path.join(distDir, 'book', book.id);
  ensureDir(bookDist);
  const html = prerenderBook(book.id);
  if (html) {
    fs.writeFileSync(path.join(bookDist, 'index.html'), html, 'utf8');
    // Also sync to root book/ directory for static serving
    const rootBookDir = path.join(__dirname, 'book', book.id);
    ensureDir(rootBookDir);
    fs.writeFileSync(path.join(rootBookDir, 'index.html'), html, 'utf8');
    bookCount++;
  }
}
console.log(`  ✓ dist/book/:id/index.html (Generated ${bookCount} Static Book Pages)`);

// 5. Copy Static Directories
copyDirRecursive(path.join(__dirname, 'assets'), path.join(distDir, 'assets'));
console.log('  ✓ dist/assets/');
copyDirRecursive(path.join(__dirname, 'styles'), path.join(distDir, 'styles'));
console.log('  ✓ dist/styles/');
copyDirRecursive(path.join(__dirname, 'src'), path.join(distDir, 'src'));
console.log('  ✓ dist/src/');

// 6. Copy Static Root Files
const rootFiles = [
  'favicon.ico',
  'manifest.json',
  'robots.txt',
  'sitemap.xml',
  '_redirects'
];

for (const file of rootFiles) {
  const src = path.join(__dirname, file);
  const dest = path.join(distDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`  ✓ dist/${file}`);
  }
}

console.log('\n✨ Build complete! Self-contained `dist/` directory ready for Netlify deployment.');
