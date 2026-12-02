import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { prerenderHome, prerenderExplore, prerenderBook, prerenderTerms, prerenderPrivacy } from './src/seo/prerender.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8'
};

const DEFAULT_PORT = parseInt(process.env.PORT || '3000', 10);

// ---------------------------------------------------------------------------
// In-memory HTML cache — avoids re-rendering on every request
// ---------------------------------------------------------------------------
const htmlCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function getCachedHtml(key, renderFn) {
  const entry = htmlCache.get(key);
  if (entry && (Date.now() - entry.ts) < CACHE_TTL_MS) return entry.html;

  const html = renderFn();
  if (html !== null) htmlCache.set(key, { html, ts: Date.now() });
  return html;
}

// ---------------------------------------------------------------------------
// Static file helper with gzip compression and high-performance caching
// ---------------------------------------------------------------------------
function serveFile(req, res, filePath, ext) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 Internal Server Error');
      return;
    }
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Long-lived cache for immutable assets (images/fonts: 1 yr, css/js: 1 day), no-cache for HTML/XML
    const isImageOrFont = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.ico', '.woff', '.woff2', '.ttf'].includes(ext);
    const cacheControl = isImageOrFont ? 'public, max-age=31536000, immutable' : 'public, max-age=86400';

    const acceptEncoding = (req && req.headers && req.headers['accept-encoding']) || '';
    const isCompressible = ['.html', '.css', '.js', '.mjs', '.json', '.xml', '.svg'].includes(ext);

    if (isCompressible && acceptEncoding.includes('gzip') && data.length > 512) {
      zlib.gzip(data, (zErr, gzipped) => {
        if (zErr) {
          res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': data.length,
            'Cache-Control': cacheControl,
            'X-Content-Type-Options': 'nosniff'
          });
          res.end(data);
          return;
        }
        res.writeHead(200, {
          'Content-Type': contentType,
          'Content-Length': gzipped.length,
          'Content-Encoding': 'gzip',
          'Cache-Control': cacheControl,
          'X-Content-Type-Options': 'nosniff'
        });
        res.end(gzipped);
      });
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': data.length,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(data);
  });
}

// ---------------------------------------------------------------------------
// Serve prerendered HTML response with gzip compression
// ---------------------------------------------------------------------------
function serveHtml(req, res, html, statusCode = 200) {
  const buf = Buffer.from(html, 'utf-8');
  const acceptEncoding = (req && req.headers && req.headers['accept-encoding']) || '';

  if (acceptEncoding.includes('gzip') && buf.length > 512) {
    zlib.gzip(buf, (err, gzipped) => {
      if (err) {
        res.writeHead(statusCode, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': buf.length,
          'Cache-Control': 'no-cache',
          'X-Content-Type-Options': 'nosniff'
        });
        res.end(buf);
        return;
      }
      res.writeHead(statusCode, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': gzipped.length,
        'Content-Encoding': 'gzip',
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff'
      });
      res.end(gzipped);
    });
    return;
  }

  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': buf.length,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(buf);
}

// ---------------------------------------------------------------------------
// Main request handler
// ---------------------------------------------------------------------------
function handleRequest(req, res) {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  // Normalize trailing slashes (but keep '/')
  if (pathname !== '/' && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  // -----------------------------------------------------------------------
  // Route 1: Homepage  /
  // -----------------------------------------------------------------------
  if (pathname === '/' || pathname === '') {
    const html = getCachedHtml('home', prerenderHome);
    serveHtml(req, res, html);
    return;
  }

  // -----------------------------------------------------------------------
  // Route 2: Explore page  /explore
  // -----------------------------------------------------------------------
  if (pathname === '/explore') {
    const html = getCachedHtml('explore', prerenderExplore);
    serveHtml(req, res, html);
    return;
  }

  // -----------------------------------------------------------------------
  // Route 2b: Terms & Conditions  /terms, /terms-and-conditions
  // -----------------------------------------------------------------------
  if (pathname === '/terms' || pathname === '/terms-and-conditions') {
    const html = getCachedHtml('terms', prerenderTerms);
    serveHtml(req, res, html);
    return;
  }

  // -----------------------------------------------------------------------
  // Route 2c: Privacy Policy  /privacy, /privacy-policy
  // -----------------------------------------------------------------------
  if (pathname === '/privacy' || pathname === '/privacy-policy') {
    const html = getCachedHtml('privacy', prerenderPrivacy);
    serveHtml(req, res, html);
    return;
  }

  // -----------------------------------------------------------------------
  // Route 2d: Profile & Library routes  /profile, /library
  // -----------------------------------------------------------------------
  if (pathname === '/profile' || pathname === '/library' || pathname === '/sanctuary') {
    const html = getCachedHtml('home', prerenderHome);
    serveHtml(req, res, html);
    return;
  }

  // -----------------------------------------------------------------------
  // Route 3: Book pages  /book/:bookId
  // -----------------------------------------------------------------------
  // Handle relative asset fallbacks from /book/* if any client requests /book/assets/* etc.
  if (pathname.startsWith('/book/')) {
    const sub = pathname.slice(6);
    if (sub.startsWith('assets/') || sub.startsWith('styles/') || sub.startsWith('src/')) {
      pathname = '/' + sub;
    }
  }

  const bookMatch = pathname.match(/^\/book\/([a-zA-Z0-9_-]+)$/);
  if (bookMatch) {
    const bookId = bookMatch[1];
    const html = getCachedHtml(`book:${bookId}`, () => prerenderBook(bookId));
    if (html) {
      serveHtml(req, res, html);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 — Book Not Found');
    }
    return;
  }

  // -----------------------------------------------------------------------
  // Static files (CSS, JS, images, robots.txt, sitemap.xml, etc.)
  // -----------------------------------------------------------------------
  let safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  let fullPath = path.join(__dirname, safePath);

  fs.stat(fullPath, (err, stats) => {
    if (!err && stats.isDirectory()) {
      fullPath = path.join(fullPath, 'index.html');
      fs.stat(fullPath, (innerErr, innerStats) => {
        if (!innerErr && innerStats.isFile()) {
          serveFile(req, res, fullPath, '.html');
        } else {
          // SPA fallback
          serveFile(req, res, path.join(__dirname, 'index.html'), '.html');
        }
      });
      return;
    }

    if (!err && stats.isFile()) {
      const ext = path.extname(fullPath).toLowerCase();
      serveFile(req, res, fullPath, ext);
      return;
    }

    // If no extension → SPA fallback (for client-side-only routes like /library, /profile)
    if (!path.extname(safePath)) {
      serveFile(req, res, path.join(__dirname, 'index.html'), '.html');
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  });
}

// ---------------------------------------------------------------------------
// Server start
// ---------------------------------------------------------------------------
function startServer(port) {
  const server = http.createServer(handleRequest);

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is in use, trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });

  server.listen(port, '0.0.0.0', () => {
    console.log(`\n======================================================`);
    console.log(`  ✦ BO2K — Premium Mobile-First Reading Platform`);
    console.log(`  ✦ Localhost server active: http://localhost:${port}`);
    console.log(`  ✦ SEO prerendering: ACTIVE`);
    console.log(`======================================================\n`);
  });
}

startServer(DEFAULT_PORT);
