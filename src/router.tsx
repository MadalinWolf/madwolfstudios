import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

/* =========================================================
   Minimal client-side router (no dependencies).
   Clean URLs: /, /projects, /projects/wolfcani, /games, ...
   In production every route is a real prerendered HTML file
   (scripts/prerender.mjs); unknown paths get a real 404 page.
   Trailing-slash and /index.html variants are normalized.
   ========================================================= */

/**
 * Deployment base path (always ends with '/'): '/' on a domain root, or
 * '/madwolfstudios/' on the temporary GitHub Pages project URL while the
 * migration is verified (see vite.config.ts).
 */
const BASE: string = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`

/** Site path → browser URL (base-prefixed). No-op when BASE is '/'. */
function withBase(path: string): string {
  return BASE === '/' ? path : `${BASE}${path.replace(/^\/+/, '')}`
}

function readPath(): string {
  if (typeof window === 'undefined') return '/'
  let pathname = window.location.pathname
  // Strip the deployment base path (see vite.config.ts) so route matching
  // always works on site-relative paths: '/madwolfstudios/projects/' → '/projects'.
  if (BASE !== '/') {
    if (pathname === BASE.slice(0, -1)) pathname = '/'
    else if (pathname.startsWith(BASE)) pathname = `/${pathname.slice(BASE.length)}`
  }
  const raw = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  return raw === '' ? '/' : raw
}

/**
 * Routes served by a static file in public/ instead of the SPA shell
 * (currently /projects/cofretabs — the full CofreTabs product page, a
 * hand-written document with its own styles and theme picker). Navigating to
 * one must be a real page load so the server returns that document.
 */
const STATIC_ROUTES = new Set(['/projects/cofretabs'])

interface RouterValue {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterValue | null>(null)

export function RouterProvider({
  children,
  initialPath,
}: {
  children: ReactNode
  /** Build-time prerendered path — the browser default is window.location. */
  initialPath?: string
}) {
  const [path, setPath] = useState(() => initialPath ?? readPath())

  useEffect(() => {
    const onPopState = () => setPath(readPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to: string) => {
    const hashIndex = to.indexOf('#')
    const targetPath = (hashIndex >= 0 ? to.slice(0, hashIndex) : to).replace(/\/+$/, '') || '/'
    const hash = hashIndex >= 0 ? to.slice(hashIndex + 1) : ''

    // Static route: full page load so the server serves the static document
    // (the SPA shell must not replace it with client-side rendering).
    if (STATIC_ROUTES.has(targetPath)) {
      window.location.assign(`${withBase(`${targetPath}/`)}${hash ? `#${hash}` : ''}`)
      return
    }

    if (targetPath !== readPath()) {
      window.history.pushState({}, '', withBase(targetPath) + (hash ? `#${hash}` : ''))
      setPath(readPath())
      window.scrollTo({ top: 0 })
      return
    }

    // Same page: handle in-page anchors.
    if (hash) {
      const el = document.getElementById(hash)
      if (el) {
        window.history.replaceState({}, '', `#${hash}`)
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export function useRoute(): RouterValue {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useRoute must be used within <RouterProvider>')
  return ctx
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
}

/** Internal link — plain <a href> semantics, client-side navigation on click. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRoute()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented) return
    // Let the browser handle modified clicks (new tab / window / download).
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={withBase(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
