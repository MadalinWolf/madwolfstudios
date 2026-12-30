/**
 * Local preview that mimics how the site is served in production (GitHub Pages).
 *
 * `vite preview` falls back to index.html for unknown paths (SPA mode), which
 * would hide soft-404s. This server replicates the production rules instead:
 *
 *   - exact file                        → 200
 *   - /dir (no slash, dir/index.html)   → 301 → /dir/
 *   - /dir/                             → 200 dir/index.html
 *   - anything else                     → 404.html with HTTP 404
 *   - conservative security headers locally (GitHub Pages itself cannot set
 *     custom headers — this keeps the markup exercisable under a strict CSP)
 *
 * Usage: npm run build && npm run preview:dist   → http://localhost:4180
 */
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'
import process from 'node:process'

const DIST = path.resolve(process.cwd(), 'dist')
const PORT = Number(process.env.PORT || 4180)

// Local-only hardening — production (GitHub Pages) serves no custom headers.
//
// The framing directives below (X-Frame-Options / frame-ancestors) exist to
// keep HTML pages of the preview unfakeable. They must NOT apply to .pdf
// files: /servidet/ previews its document in an <iframe>, GitHub Pages sends
// no framing headers at all, and a stricter preview would hide a real
// production breakage behind a local-only one.
const CSP_DIRECTIVES =
  "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com; form-action 'self'"

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': CSP_DIRECTIVES,
}

/** Same CSP, but the document may be framed by this origin (PDF viewer). */
const CSP_SAME_ORIGIN_FRAMED = CSP_DIRECTIVES.replace(
  "frame-ancestors 'none';",
  "frame-ancestors 'self';",
)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json',
}

async function fileInfo(target) {
  try {
    const info = await stat(target)
    if (info.isFile()) return { type: 'file', info }
    if (info.isDirectory()) return { type: 'dir' }
  } catch {
    /* missing */
  }
  return null
}

function send(res, status, filePath, extraHeaders = {}) {
  const ext = path.extname(filePath).toLowerCase()
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    ...SECURITY_HEADERS,
    ...extraHeaders,
  }
  // .pdf is previewed in-page (see note on CSP_DIRECTIVES): drop the
  // framing denial so the local preview matches production behaviour.
  if (ext === '.pdf') {
    delete headers['X-Frame-Options']
    headers['Content-Security-Policy'] = CSP_SAME_ORIGIN_FRAMED
  }
  if (filePath.startsWith(path.join(DIST, 'assets'))) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable'
  }
  res.writeHead(status, headers)
  createReadStream(filePath).pipe(res)
}

function redirect(res, location) {
  res.writeHead(301, { Location: location, ...SECURITY_HEADERS })
  res.end()
}

const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    // Refuse anything that escapes dist/ (path traversal).
    const target = path.resolve(DIST, '.' + path.posix.normalize(pathname))
    if (!target.startsWith(DIST)) {
      res.writeHead(403, SECURITY_HEADERS)
      return res.end('Forbidden')
    }

    const found = await fileInfo(target)

    if (found?.type === 'file') {
      return send(res, 200, target)
    }

    if (found?.type === 'dir') {
      const indexFile = path.join(target, 'index.html')
      if ((await fileInfo(indexFile))?.type === 'file') {
        // Trailing-slash normalization: /dir → 301 → /dir/
        if (!pathname.endsWith('/')) return redirect(res, pathname + '/')
        return send(res, 200, indexFile)
      }
    }

    // No match → real 404 with the prerendered 404 page.
    const notFoundPage = path.join(DIST, '404.html')
    if ((await fileInfo(notFoundPage))?.type === 'file') {
      return send(res, 404, notFoundPage, { 'Cache-Control': 'no-store' })
    }
    res.writeHead(404, SECURITY_HEADERS)
    res.end('404 — dist/404.html missing (run `npm run build`)')
  } catch (err) {
    res.writeHead(500, SECURITY_HEADERS)
    res.end(String(err))
  }
})

server.listen(PORT, () => {
  console.log(`Production-like preview: http://localhost:${PORT}`)
  console.log(`Serving ${DIST}`)
})
