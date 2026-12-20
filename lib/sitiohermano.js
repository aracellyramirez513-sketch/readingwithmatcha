// ─── SISTER SITE (Entre Letras y Matcha, in Spanish) ────────────────────────
// For each RWM page, finds its version on ELYM so we can tell Google they are
// the same page in two languages (hreflang).
//
// How it pairs:
//  1. If the page has the same path on both sites (e.g. /orden/twisted),
//     it pairs automatically.
//  2. If the path changes, it uses the DIFFERENT_PATHS list below.
//  3. It only pairs if the ELYM page is in ELYM's sitemap (published).
//     If ELYM doesn't respond, the page just has no hreflang, as before.
//
// When you publish a new entry whose slug differs between sites, add the line
// here and the reverse line in lib/sitioHermano.js on ELYM.

export const SITE_BASE = 'https://www.readingwithmatcha.com'
export const SISTER_BASE = 'https://www.entreletrasymatcha.com'

// Path on RWM: path on ELYM
const DIFFERENT_PATHS = {
  '/literary-universes': '/universos-literarios',

  '/orden/crescent-city': '/orden/ciudad-medialuna',
  '/orden/ice-planet-barbarians': '/orden/orden-ice-planet-barbarians',
  '/orden/icehome': '/orden/orden-icehome',
  '/orden/perfectly-imperfect-mafia': '/orden/perfecta-imperfeccion',
  '/orden/throne-of-glass': '/orden/trono-de-cristal',

  '/resena/kiss-an-angel': '/resena/besar-a-un-angel',
  '/resena/shield-of-sparrows': '/resena/shield-of-sparrow',

  '/rincon/reading-what-they-never-taught-us': '/rincon/leer-lo-que-nunca-nos-ensenaron',

  '/universe/coraverse': '/universo/coraverse',
  '/universe/evaverse': '/universo/evaverso',
  '/universe/laurann-dohner': '/universo/laurann-dohner',
  '/universe/maasverse': '/universo/maasverse',
  '/universe/nevaverse': '/universo/nevaverse',
  '/universe/rinaverse': '/universo/rinaverse',
  '/universe/rubyverse': '/universo/rubyverse',
  '/universe/the-empyrean': '/universo/the-empyrean',
  '/universe/ana-huang-universe': '/universo/universo-ana-huang',
  '/universe/briar-universe': '/universo/universo-briar',
}

// ELYM's sitemap is read once and reused for 10 minutes, so the build
// doesn't request it for every page.
let cache = { at: 0, promise: null }

function getSisterPaths() {
  const now = Date.now()
  if (cache.promise && now - cache.at < 10 * 60 * 1000) return cache.promise
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 5000)
  const promise = fetch(`${SISTER_BASE}/sitemap.xml`, { signal: controller.signal })
    .then(r => (r.ok ? r.text() : ''))
    .then(xml => {
      const paths = new Set()
      for (const m of xml.matchAll(/<loc>\s*https?:\/\/[^/<]+(\/[^<\s]*)?\s*<\/loc>/g)) {
        paths.add(clean(m[1] || '/'))
      }
      return paths
    })
    .catch(() => new Set())
    .finally(() => clearTimeout(timer))
  cache = { at: now, promise }
  return promise
}

function clean(path) {
  const p = String(path || '/').split(/[?#]/)[0].replace(/\/+$/, '')
  return p === '' ? '/' : p
}

// Returns the full URL of the Spanish version, or null if there isn't one.
// Never throws: if anything fails, the page just has no hreflang.
export async function getSisterUrl(path) {
  try {
    const own = clean(path)
    const onElym = DIFFERENT_PATHS[own] || own
    const paths = await getSisterPaths()
    return paths.has(onElym) ? SISTER_BASE + (onElym === '/' ? '/' : onElym) : null
  } catch (e) {
    return null
  }
}
