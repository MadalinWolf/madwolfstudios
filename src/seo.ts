import { DEV_LOG, getLatestEntries } from './data/devLog'
import { GAMES, getGame } from './data/games'
import { PROJECTS, getProject, type Project } from './data/projects'
import { SITE } from './data/site'

/* =========================================================
   ROUTE METADATA  —  the single source of truth for SEO.
   ---------------------------------------------------------
   Used in two places:
     - src/entry-server.tsx → static <head> tags written into
       every prerendered HTML file at build time (what
       crawlers and social scrapers read)
     - src/App.tsx → keeps those tags in sync after
       client-side navigation
   Add a route by extending PRERENDER_PATHS / the data files;
   titles and descriptions live next to their data.
   ========================================================= */

export interface RouteMeta {
  /** Router path (no trailing slash, '/' for home). */
  path: string
  /** Full <title> text. */
  title: string
  description: string
  /**
   * 'index'          → indexable, followed, listed in the sitemap.
   * 'noindex'        → kept out of search results (unfinished pages).
   * 'noindex,nofollow' → unlisted delivery page reachable only by its direct
   *                     URL (/servidet/): not indexed, not followed, and
   *                     never written into sitemap.xml.
   */
  robots: 'index' | 'noindex' | 'noindex,nofollow'
}

/** Exact robots directive for a route ('index, follow' when indexable). */
function robotsContent(robots: RouteMeta['robots']): string {
  return robots === 'index' ? 'index, follow' : robots
}

const NAME = SITE.namePlain

/**
 * Social share image (1200×630). Generated at build time by
 * scripts/og-image.mjs — a real studio card built from the brand (monogram,
 * name, tagline, domain), never a fake screenshot — and written to
 * dist/og-image.png. og:image + twitter:image come from this value.
 */
export const OG_IMAGE: string | null = '/og-image.png'

/** Output size of OG_IMAGE — must match OG_IMAGE_SIZE in scripts/og-image.mjs. */
const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const

/** Canonical site origin (no trailing slash). */
export const SITE_URL = SITE.domain

/**
 * Canonical URL for a route.
 * GitHub Pages serves folder routes as /path/ (a request without the trailing
 * slash is 301'd), so canonical URLs carry the trailing slash.
 * The router tolerates both.
 */
export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`
}

const NOT_FOUND: RouteMeta = {
  path: '/',
  title: `Page Not Found — ${NAME}`,
  description: 'The route you requested does not exist or has been moved.',
  robots: 'noindex',
}

/** Static section routes. Detail routes (/projects/:slug, /games/:slug) derive from data. */
const SECTION_META: RouteMeta[] = [
  {
    path: '/',
    title: `${NAME} — Independent Software & Game Studio`,
    description: SITE.description,
    robots: 'index',
  },
  {
    path: '/projects',
    title: `Projects — ${NAME}`,
    description:
      'Projects from MadalinWolf: CofreTabs, a privacy-first tab-saving browser extension, WOLFCANI, an OnFocus Workspace for students, MadScope, a released open-source responsive testing tool, and Peaceletto, a game in development.',
    robots: 'index',
  },
  {
    path: '/games',
    title: `Games — ${NAME}`,
    description:
      'Games by MadalinWolf. In development: Peaceletto — concept, screenshots and links will be published as they are announced.',
    robots: 'index',
  },
  {
    path: '/about',
    title: `About — ${NAME}`,
    description:
      'MadalinWolf is a one-person studio run by Madalin Dinu, building apps, games and software from idea to reality.',
    robots: 'index',
  },
  {
    path: '/dev-log',
    title: `Dev Log — ${NAME}`,
    description:
      "Development journal from MadalinWolf — what changed, what was learned and what's next on CofreTabs, MadScope, WOLFCANI and Peaceletto.",
    // No entries published yet → keep the empty page out of search results.
    // Flips back to 'index' automatically on the next build after the first
    // entry is added to src/data/devLog.ts.
    robots: DEV_LOG.length > 0 ? 'index' : 'noindex',
  },
  {
    path: '/contact',
    title: `Contact — ${NAME}`,
    description:
      'Ways to reach MadalinWolf. More channels open as the studio grows.',
    robots: 'index',
  },
  {
    path: '/privacy',
    title: `Privacy — ${NAME}`,
    description:
      'Privacy policy for madwolfstudios.com: no cookies, no analytics, no tracking scripts — plus the data policies of CofreTabs and MadScope.',
    robots: 'index',
  },
  {
    // Página de entrega del proyecto SecureWatch (prácticas DAM en Servidet).
    // Solo accesible por su URL directa: sin enlaces desde el resto del sitio,
    // noindex/nofollow y excluida del sitemap por buildSitemapXml().
    path: '/servidet',
    title: 'SecureWatch — Proyecto final FCT',
    description:
      'Presentación y entrega final de SecureWatch: demostración técnica, características, arquitectura, resultados de la demostración y memoria técnica en PDF. Proyecto final FCT de Madalin Dinu (DAM) — UNIVERSAE y Servidet Soluciones Avanzadas S.L.',
    robots: 'noindex,nofollow',
  },
]

/**
 * Every route rendered to static HTML at build time.
 * Derived from the data files so a new project/game is picked up automatically.
 */
export const PRERENDER_PATHS: string[] = [
  '/',
  '/projects',
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
  '/games',
  ...GAMES.map((g) => `/games/${g.slug}`),
  '/about',
  '/dev-log',
  '/contact',
  '/privacy',
  // Entrega de SecureWatch — se prerenderiza a dist/servidet/index.html pero
  // su metadato robots es noindex,nofollow, así que buildSitemapXml() la
  // excluye del sitemap (accesible solo por URL directa).
  '/servidet',
]

interface DetailEntry {
  slug: string
  name: string
  tagline: string
  seoTitle?: string
  seoDescription?: string
}

function detailMeta(kind: 'project' | 'game', entry: DetailEntry): RouteMeta {
  const base = entry.seoTitle ?? entry.name
  const title = base.includes(NAME) ? base : `${base} | ${NAME}`
  const description =
    entry.seoDescription ?? `${entry.name} — ${entry.tagline} Currently in development at ${NAME}.`
  return { path: `/${kind}s/${entry.slug}`, title, description, robots: 'index' }
}

/** Metadata for any path — exact routes, data-driven detail routes, or 404. */
export function getRouteMeta(path: string): RouteMeta {
  const exact = SECTION_META.find((r) => r.path === path)
  if (exact) return exact

  const projectSlug = path.startsWith('/projects/')
    ? path.slice('/projects/'.length)
    : null
  if (projectSlug !== null) {
    const project = getProject(projectSlug)
    if (!project) return NOT_FOUND
    return detailMeta('project', project)
  }

  const gameSlug = path.startsWith('/games/') ? path.slice('/games/'.length) : null
  if (gameSlug !== null) {
    const game = getGame(gameSlug)
    if (!game) return NOT_FOUND
    return detailMeta('game', game)
  }

  return NOT_FOUND
}

/* ---------------------------------------------------------
   Head tag generation (build time)
   --------------------------------------------------------- */

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function metaTag(name: string, content: string): string {
  return `<meta name="${name}" content="${escapeAttr(content)}" />`
}

function ogTag(property: string, content: string): string {
  return `<meta property="${property}" content="${escapeAttr(content)}" />`
}

type Thing = Record<string, unknown>

const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#madalin-dinu`
const SITE_ID = `${SITE_URL}/#website`

/** Studio identity — same node is referenced from every page's graph. */
function organization(): Thing {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.namePlain,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    founder: { '@id': PERSON_ID },
  }
}

function person(): Thing {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.founder.name,
    sameAs: ['https://github.com/MadalinWolf'],
  }
}

/** WebSite node for the homepage (no SearchAction — the site has no search). */
function website(): Thing {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: SITE.namePlain,
    url: `${SITE_URL}/`,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  }
}

/** WebPage node every indexable route carries — ties the page to the site. */
function webPage(meta: RouteMeta, url: string): Thing {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en',
    isPartOf: { '@id': SITE_ID },
  }
}

function breadcrumb(trail: { name: string; url: string }[]): Thing {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: step.name,
      item: step.url,
    })),
  }
}

/**
 * SoftwareApplication for a project that actually ships downloads, built from
 * the data in src/data/projects.ts (version, installers, screenshots) so it can
 * never drift from what the page says. Only emitted when the project has real
 * release artifacts — no schema for pages that have nothing concrete to describe.
 */
function softwareApplication(project: Project): Thing | null {
  const downloads = project.downloads ?? []
  if (downloads.length === 0 || !project.releaseVersion) return null
  const operatingSystem = [...new Set(downloads.map((d) => d.os))].join(', ')
  const data: Thing = {
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl(`/projects/${project.slug}`)}#software`,
    name: project.name,
    description: project.seoDescription ?? project.tagline,
    url: canonicalUrl(`/projects/${project.slug}`),
    inLanguage: 'en',
    operatingSystem,
    softwareVersion: project.releaseVersion.replace(/^v/, ''),
    license: 'https://spdx.org/licenses/MIT.html',
    isAccessibleForFree: true,
    downloadUrl: downloads.map((d) => d.url),
    publisher: { '@id': ORG_ID },
  }
  if (project.hero?.src) data.screenshot = `${SITE_URL}${project.hero.src}`
  if (project.applicationCategory) data.applicationCategory = project.applicationCategory
  return data
}

/**
 * FAQPage from the factual Q&A in src/data/projects.ts — mirrors the visible
 * "Quick Answers" section on the project page. Emitted only when the project
 * really has FAQ entries on the page.
 */
function faqPage(project: Project, url: string): Thing | null {
  const faqs = project.faq ?? []
  if (faqs.length === 0) return null
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/**
 * Blog + BlogPosting nodes for /dev-log (only when entries exist — the route
 * is noindex otherwise, and structuredData returns nothing for noindex pages).
 * Each entry anchors at /dev-log#<id>, which is the real on-page id.
 */
function blogNodes(): Thing[] {
  if (DEV_LOG.length === 0) return []
  const url = canonicalUrl('/dev-log')
  const posts = getLatestEntries()
  return [
    {
      '@type': 'Blog',
      '@id': `${url}#blog`,
      name: `Dev Log — ${NAME}`,
      description:
        "Development journal from MadalinWolf — what changed, what was learned and what's next.",
      url,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
      blogPost: posts.map((entry) => ({ '@id': `${url}#${entry.id}` })),
    },
    ...posts.map(
      (entry): Thing => ({
        '@type': 'BlogPosting',
        '@id': `${url}#${entry.id}`,
        url: `${url}#${entry.id}`,
        headline: entry.title,
        description: entry.summary,
        datePublished: entry.date,
        inLanguage: 'en',
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': `${url}#blog` },
        mainEntityOfPage: { '@id': `${url}#${entry.id}` },
      }),
    ),
  ]
}

/** Breadcrumb trail for the two-level section pages ('/projects', '/games', …). */
const SECTION_NAMES: Record<string, string> = {
  '/projects': 'Projects',
  '/games': 'Games',
  '/about': 'About',
  '/dev-log': 'Dev Log',
  '/contact': 'Contact',
}

/**
 * Structured data for a route — plain objects, serialised into
 * <script type="application/ld+json"> by buildHeadHtml (build time) and by
 * applyDocumentMeta (after client-side navigation). Every value comes from the
 * same data files that render the page, so the schema cannot claim anything
 * the visible page does not.
 */
export function structuredData(path: string): Thing[] {
  const meta = getRouteMeta(path)
  // No schema for pages that should not appear in search at all.
  if (meta.robots !== 'index') return []

  const url = canonicalUrl(meta.path)
  const project = meta.path.startsWith('/projects/')
    ? getProject(meta.path.slice('/projects/'.length))
    : null
  const game = meta.path.startsWith('/games/') ? getGame(meta.path.slice('/games/'.length)) : null

  const graph: Thing[] = [organization(), person()]
  if (meta.path === '/') graph.push(website())
  graph.push(webPage(meta, url))

  // Breadcrumbs mirror the visible navigation on every indexable page.
  if (project) {
    graph.push(
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Projects', url: canonicalUrl('/projects') },
        { name: project.name, url },
      ]),
    )
  } else if (game) {
    graph.push(
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Games', url: canonicalUrl('/games') },
        { name: game.name, url },
      ]),
    )
  } else if (SECTION_NAMES[meta.path]) {
    graph.push(
      breadcrumb([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: SECTION_NAMES[meta.path], url },
      ]),
    )
  }

  if (project) {
    const software = softwareApplication(project)
    if (software) graph.push(software)
    const faq = faqPage(project, url)
    if (faq) graph.push(faq)
  }

  if (meta.path === '/dev-log') graph.push(...blogNodes())

  return [{ '@context': 'https://schema.org', '@graph': graph }]
}

/** One JSON-LD script tag per graph — '<' escaped so JSON cannot end the tag early. */
function jsonLdScripts(path: string): string {
  return structuredData(path)
    .map(
      (data) =>
        `<script type="application/ld+json" data-seo-jsonld>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ')
}

/** Full static <head> block for a prerendered page. */
export function buildHeadHtml(path: string): string {
  const meta = getRouteMeta(path)
  const url = canonicalUrl(meta.path)
  const tags: string[] = [
    `<title>${escapeAttr(meta.title)}</title>`,
    metaTag('description', meta.description),
    metaTag('robots', robotsContent(meta.robots)),
  ]

  if (meta.robots === 'index') {
    tags.push(`<link rel="canonical" href="${escapeAttr(url)}" />`)
  }

  // Webmaster-tool verification (Bing, Brave, Yandex, Google) — configured in
  // src/data/site.ts; a null slot emits nothing.
  const verification: [name: string, content: string | null][] = [
    ['google-site-verification', SITE.verification.google],
    ['msvalidate.01', SITE.verification.bing],
    ['yandex-verification', SITE.verification.yandex],
    ['brave-search-site-verification', SITE.verification.brave],
  ]
  for (const [name, content] of verification) {
    if (content) tags.push(metaTag(name, content))
  }

  // Dev-log RSS feed — discovery path for aggregators and Bing.
  tags.push(
    `<link rel="alternate" type="application/rss+xml" title="${escapeAttr(
      `${NAME} — Dev Log`,
    )}" href="${escapeAttr(`${SITE_URL}/feed.xml`)}" />`,
  )

  tags.push(
    ogTag('og:type', 'website'),
    ogTag('og:site_name', SITE.namePlain),
    ogTag('og:title', meta.title),
    ogTag('og:description', meta.description),
    ogTag('og:url', url),
    ogTag('og:locale', 'en_US'),
    metaTag('twitter:card', OG_IMAGE ? 'summary_large_image' : 'summary'),
    metaTag('twitter:title', meta.title),
    metaTag('twitter:description', meta.description),
  )
  if (OG_IMAGE) {
    const image = `${SITE_URL}${OG_IMAGE}`
    tags.push(
      ogTag('og:image', image),
      ogTag('og:image:width', `${OG_IMAGE_SIZE.width}`),
      ogTag('og:image:height', `${OG_IMAGE_SIZE.height}`),
      ogTag('og:image:alt', `${NAME} — independent software & game studio`),
      metaTag('twitter:image', image),
    )
  }

  // JSON-LD for routes that have something concrete to describe (homepage
  // identity, released software, detail-page breadcrumbs). Routes without
  // accurate schema get none — never markup that overstates the page.
  const jsonLd = jsonLdScripts(meta.path)
  if (jsonLd) tags.push(jsonLd)

  return tags.join('\n    ')
}

/* ---------------------------------------------------------
   Sitemap (build time)
   --------------------------------------------------------- */

/**
 * Newest dev-log date that genuinely reflects a route's content, or null when
 * no reliable date exists. Only real entry dates are emitted — a <lastmod>
 * that guesses is worse than no <lastmod> at all.
 *   /                 → newest entry (the home page shows the latest updates)
 *   /dev-log          → newest entry
 *   /projects/<slug>  → newest entry tagged with that slug
 *   /games/<slug>     → newest entry tagged with that slug
 *   static sections   → no date (content changes without a dated signal)
 */
function lastModifiedFor(path: string): string | null {
  if (DEV_LOG.length === 0) return null
  const entries = getLatestEntries()
  if (path === '/' || path === '/dev-log') return entries[0].date

  const slug = path.startsWith('/projects/')
    ? path.slice('/projects/'.length)
    : path.startsWith('/games/')
      ? path.slice('/games/'.length)
      : null
  if (slug === null) return null

  const own = entries.find((entry) => entry.projectSlug === slug)
  return own ? own.date : null
}

/** sitemap.xml covering every indexable prerendered route. */
export function buildSitemapXml(): string {
  const urls = PRERENDER_PATHS.filter(
    (path) => getRouteMeta(path).robots === 'index',
  )
    .map((path) => {
      const lastmod = lastModifiedFor(path)
      return `  <url><loc>${escapeAttr(canonicalUrl(path))}</loc>${
        lastmod ? `<lastmod>${lastmod}</lastmod>` : ''
      }</url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

/* ---------------------------------------------------------
   RSS feed (build time) — dist/feed.xml
   --------------------------------------------------------- */

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * RSS 2.0 feed of the development journal, written to dist/feed.xml by
 * scripts/prerender.mjs. Item links point at the real on-page anchors
 * (/dev-log#<id>); the channel link is the /dev-log page itself.
 */
export function buildFeedXml(): string {
  const channelUrl = canonicalUrl('/dev-log')
  const feedUrl = `${SITE_URL}/feed.xml`
  const entries = getLatestEntries()
  const toUtc = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString()
  const channelDescription = SECTION_META.find((r) => r.path === '/dev-log')?.description ?? SITE.description

  const items = entries
    .map((entry) => {
      const url = `${channelUrl}#${entry.id}`
      const description = [entry.summary, ...entry.details].join('\n• ')
      return [
        '    <item>',
        `      <title>${xmlEscape(entry.title)}</title>`,
        `      <link>${xmlEscape(url)}</link>`,
        `      <guid isPermaLink="true">${xmlEscape(url)}</guid>`,
        `      <pubDate>${toUtc(entry.date)}</pubDate>`,
        `      <dc:creator>${xmlEscape(SITE.founder.name)}</dc:creator>`,
        `      <description>${xmlEscape(description)}</description>`,
        '    </item>',
      ].join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${xmlEscape(`${NAME} — Dev Log`)}</title>`,
    `    <link>${xmlEscape(channelUrl)}</link>`,
    `    <description>${xmlEscape(channelDescription)}</description>`,
    '    <language>en-us</language>',
    `    <lastBuildDate>${entries[0] ? toUtc(entries[0].date) : new Date(0).toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${xmlEscape(feedUrl)}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')
}

/* ---------------------------------------------------------
   Client-side sync (after SPA navigation)
   --------------------------------------------------------- */

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Keeps document metadata in sync after client-side navigation.
 * Crawlers read the static prerendered tags; this keeps the live DOM
 * accurate for the current page.
 */
export function applyDocumentMeta(meta: RouteMeta): void {
  if (typeof document === 'undefined') return
  const url = canonicalUrl(meta.path)

  document.title = meta.title
  upsertMeta('name', 'description', meta.description)
  upsertMeta('name', 'robots', robotsContent(meta.robots))

  // Canonical only for indexable pages — removed when navigating to a noindex page.
  const canonicalSelector = 'link[rel="canonical"]'
  const existingCanonical = document.head.querySelector<HTMLLinkElement>(canonicalSelector)
  if (meta.robots === 'index') {
    let canonical = existingCanonical
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  } else {
    existingCanonical?.remove()
  }

  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:site_name', SITE.namePlain)
  upsertMeta('property', 'og:title', meta.title)
  upsertMeta('property', 'og:description', meta.description)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:locale', 'en_US')
  upsertMeta('name', 'twitter:card', OG_IMAGE ? 'summary_large_image' : 'summary')
  upsertMeta('name', 'twitter:title', meta.title)
  upsertMeta('name', 'twitter:description', meta.description)

  // JSON-LD follows the current route too, so the live DOM never carries a
  // previous page's schema after an SPA navigation (crawlers get the
  // prerendered tags; this keeps client-rendered state truthful).
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove())
  for (const data of structuredData(meta.path)) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-seo-jsonld', '')
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c')
    document.head.appendChild(script)
  }
}
