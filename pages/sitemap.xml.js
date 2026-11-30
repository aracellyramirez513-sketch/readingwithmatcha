import { getBooks, getOrders, getUniverses, getCorner, getComics } from '../lib/notion'

// Automatic sitemap: built from what is published in Notion every time Google asks for it.
const SITE_URL = 'https://www.readingwithmatcha.com'

function validDate(d) {
  if (!d) return null
  const date = new Date(d)
  return isNaN(date) ? null : date.toISOString().slice(0, 10)
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function urlXml({ path, date }) {
  const lastmod = validDate(date)
  return [
    '  <url>',
    `    <loc>${escapeXml(SITE_URL + path)}</loc>`,
    lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
    '  </url>',
  ].filter(Boolean).join('\n')
}

async function safe(fn) {
  try { return await fn() } catch (e) { console.error('sitemap:', e.message); return [] }
}

export async function getServerSideProps({ res }) {
  const [books, orders, universes, posts, comics] = await Promise.all([
    safe(getBooks),
    safe(getOrders),
    safe(getUniverses),
    safe(getCorner),
    safe(getComics),
  ])

  const entries = [
    { path: '/' },
    { path: '/literary-universes' },
    ...books.map(b => ({ path: `/resena/${b.slug}`, date: b.date, slug: b.slug })),
    ...orders.map(o => ({ path: `/orden/${o.slug}`, date: o.date, slug: o.slug })),
    ...universes.map(u => ({ path: `/universe/${u.slug}`, slug: u.slug })),
    ...posts.map(p => ({ path: `/rincon/${p.slug}`, date: p.date, slug: p.slug })),
    ...comics.map(c => ({ path: `/vineta/${c.slug}`, date: c.date, slug: c.slug })),
  ]

  // Skip entries without a slug and duplicates
  const seen = new Set()
  const all = entries.filter(e => {
    if ('slug' in e && !e.slug) return false
    if (seen.has(e.path)) return false
    seen.add(e.path)
    return true
  })

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...all.map(urlXml),
    '</urlset>',
  ].join('\n')

  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  // Vercel caches it for 1 hour and refreshes it in the background
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
  res.write(xml)
  res.end()

  return { props: {} }
}

export default function Sitemap() {
  return null
}
