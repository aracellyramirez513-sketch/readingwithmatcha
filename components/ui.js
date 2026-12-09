import Link from 'next/link'
import { useState } from 'react'

export function Stars({ n, size = 13 }) {
  const num = Number(n) || 0
  const full = Math.floor(num)
  const half = num % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="stars" style={{ fontSize: size }}>
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(empty)}
    </span>
  )
}

// One color per subgenre. The key is the Notion category in lowercase.
// Use <Pill cat>...</Pill> to color a category pill.
const CAT_COLORS = {
  'dark romance':         { bg: '#e7d0d6', color: '#67323f' },
  'romantasy':            { bg: '#e0d0e7', color: '#573267' },
  'mafia romance':        { bg: '#e7d9d0', color: '#674832' },
  'mafia':                { bg: '#e7d9d0', color: '#674832' },
  'contemporary romance': { bg: '#d0e7d3', color: '#326739' },
  'alien romance':        { bg: '#d0e2e7', color: '#325b67' },
  'monsters':             { bg: '#d0e2e7', color: '#325b67' },
  'alien / sci-fi romance': { bg: '#d0e2e7', color: '#325b67' },
  'alien/sci-fi romance': { bg: '#d0e2e7', color: '#325b67' },
}

export function Pill({ children, bg, color, border, cat }) {
  const c = cat ? CAT_COLORS[String(children ?? '').trim().toLowerCase()] : null
  return (
    <span style={{
      background: bg || (c ? c.bg : 'var(--bg-tag)'),
      color: color || (c ? c.color : 'var(--text-accent)'),
      border: `1px solid ${border || (c ? 'transparent' : 'var(--border)')}`,
      fontSize: 11, padding: '2px 10px',
      borderRadius: 20, fontFamily: 'sans-serif',
      whiteSpace: 'nowrap', display: 'inline-block',
    }}>
      {children}
    </span>
  )
}

const igSvg = <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x={2} y={2} width={20} height={20} rx={5}/><circle cx={12} cy={12} r={5}/><circle cx={17.5} cy={6.5} r={1} fill="currentColor" stroke="none"/></svg>
const ttSvg = <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>
const grSvg = <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm.44 14.77c-2.07 0-3.5-1.06-3.6-2.93h1.18c.13 1.09 1.06 1.87 2.43 1.87 1.6 0 2.55-1 2.55-2.77V11.8h-.04a3.07 3.07 0 0 1-2.77 1.55c-2.28 0-3.73-1.76-3.73-4.08 0-2.4 1.5-4.2 3.76-4.2 1.17 0 2.2.57 2.77 1.57h.03V5.25h1.12v7.62c0 2.35-1.3 3.9-3.7 3.9zm.1-5.38c1.73 0 2.62-1.38 2.62-2.97 0-1.65-.9-3.07-2.62-3.07-1.66 0-2.57 1.4-2.57 3.08 0 1.62.9 2.96 2.57 2.96z"/></svg>
const amSvg = <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor"><path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.699-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.076-1.048-.872-1.236-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.642-4.731-4.928 0-2.567 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095v-.41c0-.753.06-1.642-.384-2.295-.385-.579-1.124-.82-1.775-.82-1.205 0-2.277.618-2.54 1.897-.054.285-.261.566-.549.58l-3.076-.333c-.259-.056-.545-.266-.47-.66C5.96 1.848 8.807.785 11.354.785c1.303 0 3.004.346 4.031 1.332C16.618 3.23 16.5 5.103 16.5 7.139v4.806c0 1.445.599 2.08 1.163 2.86.197.277.239.606-.01.81l-2.509 2.18z"/></svg>

const socialLinks = [
  { label: 'Instagram', url: 'https://www.instagram.com/readingwithmatcha/', svg: igSvg },
  { label: 'TikTok',   url: 'https://www.tiktok.com/@readingwithmatcha',    svg: ttSvg },
  { label: 'Goodreads',url: 'https://www.goodreads.com/ariramirez',     svg: grSvg },
  { label: 'Amazon',   url: 'https://www.amazon.com/gp/profile/amzn1.account.AF45XGBVNW75DS3DJIVHUIHJF67Q', svg: amSvg },
]

export function SocialBtn({ label, url, svg }) {
  const [hover, setHover] = useState(false)
  return (
    <a href={url} title={label} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: 36, height: 36, borderRadius: 8,
        border: `1px solid ${hover ? 'var(--btn-bg)' : 'var(--border)'}`,
        background: hover ? 'var(--btn-bg)' : 'var(--bg-tag)',
        color: hover ? '#fff' : 'var(--text-accent)',
        textDecoration: 'none', transition: 'all 0.15s',
      }}>
      {svg}
    </a>
  )
}

export function SiteHeader() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 1rem 2rem', borderBottom: '1px solid var(--border)' }}>
      <p style={{ fontSize: 12, letterSpacing: '0.14em', color: 'var(--text-muted)', margin: '0 0 0.75rem', fontFamily: 'sans-serif', textTransform: 'uppercase' }}>
        Reviews · Matcha · Recommendations
      </p>
      <Link href="/">
        <h1 style={{ fontSize: 'clamp(28px,6vw,46px)', fontWeight: 700, margin: 0, lineHeight: 1.2, color: 'var(--text-dark)', whiteSpace: 'nowrap', cursor: 'pointer' }}>
          Reading <span style={{ color: 'var(--text-accent)' }}>with Matcha</span>
        </h1>
      </Link>
    </div>
  )
}

export function Profile() {
  return (
    <div className="perfil-grid">
      <div style={{ width: 135, height: 135, borderRadius: '50%', border: '3px solid var(--border)', overflow: 'hidden', flexShrink: 0 }}>
        <img src="https://www.entreletrasymatcha.com/covers/perfil-ari.webp" alt="Ari" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 0.5rem', color: 'var(--text-dark)' }}>Hi, I'm Ari</h2>
        <p style={{ fontSize: 15, color: 'var(--text-body)', lineHeight: 1.75, margin: '0 0 1rem' }}>
          Welcome to my reading blog. I love reading, and having a space to share it is something I truly enjoy. Here you'll find romance books with all kinds of tropes, but always with a little spice and, of course, a happy ending. Every book here is one I loved in some way, and I hope you find your next read.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {socialLinks.map(s => <SocialBtn key={s.label} {...s} />)}
        </div>
        <SisterSiteBox />
      </div>
    </div>
  )
}

// Sister site: Entre Letras y Matcha (Spanish). Shown under the profile on the home.
export const SISTER_SITE = { name: 'Entre Letras y Matcha', url: 'https://www.entreletrasymatcha.com' }

const langSvg = <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h7"/><path d="M9 3v2c0 4.418 -2.239 8 -5 8"/><path d="M5 9c0 2.144 2.952 3.908 6.7 4"/><path d="M12 20l4 -9l4 9"/><path d="M19.1 18h-6.2"/></svg>

export function SisterSiteBox() {
  const [hover, setHover] = useState(false)
  return (
    <a href={SISTER_SITE.url} target="_blank" rel="noopener" lang="es" hrefLang="es"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 14,
        background: 'var(--bg-tag)', border: `1px solid ${hover ? 'var(--btn-bg)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-sm)', padding: '10px 14px', textDecoration: 'none',
        color: 'var(--text-body)', fontSize: 13, fontFamily: 'sans-serif', lineHeight: 1.4,
        transition: 'border-color 0.15s',
      }}>
      <span style={{ color: 'var(--text-accent)', display: 'flex', flexShrink: 0 }}>{langSvg}</span>
      <span>¿Lees en español? Visita mi sitio hermano <strong style={{ color: 'var(--text-accent)', fontWeight: 600 }}>{SISTER_SITE.name}</strong> →</span>
    </a>
  )
}

export function Sidebar({ reading, search, setSearch, activeTag, allTags, handleTag }) {
  return (
    <div style={{ background: 'var(--bg-sidebar)', border: '1px solid var(--border)', borderRadius: 12, padding: '1rem', position: 'sticky', top: 16 }}>

      {/* 🌌 Literary Universes — always at the top */}
      <div style={{ marginBottom: '1.25rem' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 0.75rem', fontFamily: 'sans-serif' }}>🌌 Literary universes</p>
        <Link href="/literary-universes" style={{ textDecoration: 'none' }}>
          <div style={{
            background: '#EEEDFE',
            border: '1px solid #AFA9EC',
            borderRadius: 10,
            padding: '0.75rem',
            cursor: 'pointer',
            transition: 'transform 0.15s, box-shadow 0.15s'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 3px 10px rgba(60, 52, 137, 0.12)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
            <p style={{ fontSize: 12, color: '#26215C', lineHeight: 1.5, margin: '0 0 8px' }}>
              Explore the worlds where series connect with each other.
            </p>
            <span style={{ fontSize: 11, color: '#3C3489', fontFamily: 'sans-serif', fontWeight: 600 }}>
              View all →
            </span>
          </div>
        </Link>
        <div style={{ borderTop: '1px solid var(--border)', margin: '1rem 0 0.75rem' }} />
      </div>

      {reading?.length > 0 && (
        <div style={{ marginBottom: '1.25rem' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 0.75rem', fontFamily: 'sans-serif' }}>Currently reading</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {reading.map((book, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <img src={book.cover} alt={book.title}
                  style={{ width: 44, height: 62, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--border-warm)', flexShrink: 0 }}
                  onError={e => { e.target.style.background = 'var(--bg-tag)'; e.target.src = '' }} />
                <div>
                  <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-dark)', margin: '0 0 2px', lineHeight: 1.3, fontFamily: 'Georgia,serif' }}>{book.title}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0, fontFamily: 'sans-serif' }}>{book.author}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--border)', margin: '1rem 0 0.75rem' }} />
        </div>
      )}
      <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 0.5rem', fontFamily: 'sans-serif' }}>Search</p>
      <input type="text" placeholder="Title, author or tag..." value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid var(--border)', background: '#fff', color: 'var(--text-dark)', fontSize: 13, fontFamily: 'sans-serif', marginBottom: '1rem' }} />
      <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 0.75rem', fontFamily: 'sans-serif' }}>Browse by tag</p>
      {allTags.length === 0
        ? <p style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>Tags will appear here.</p>
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {allTags.map(tag => (
              <button key={tag} onClick={() => handleTag(tag)}
                style={{ textAlign: 'left', padding: '6px 10px', borderRadius: 8, fontSize: 13,
                  border: `1px solid ${activeTag === tag ? 'var(--btn-bg)' : 'var(--border)'}`,
                  background: activeTag === tag ? 'var(--btn-bg)' : 'transparent',
                  color: activeTag === tag ? '#fff' : 'var(--text-body)', cursor: 'pointer', fontFamily: 'sans-serif' }}>
                {tag}
              </button>
            ))}
          </div>
        )
      }
      {(activeTag || search) && (
        <button onClick={() => { handleTag(null); setSearch(''); }}
          style={{ marginTop: 12, width: '100%', padding: 5, fontSize: 11, borderRadius: 8, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'sans-serif' }}>
          Clear filters ✕
        </button>
      )}
    </div>
  )
}

export function Newsletter() {
  return (
    <div className="newsletter">
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 0.5rem', color: 'var(--text-light)' }}>Enjoy what I read?</h2>
      <p style={{ fontSize: 14, color: 'var(--text-lighter)', margin: '0 0 1.25rem', lineHeight: 1.6 }}>
        Subscribe and I'll let you know when I publish a new review. No spam, just books and matcha.
      </p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        <input type="email" placeholder="your@email.com"
          style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #3d5038', background: '#333d30', color: 'var(--text-light)', fontSize: 14, width: 220, fontFamily: 'sans-serif' }} />
        <button style={{ padding: '10px 20px', borderRadius: 8, background: 'var(--btn-bg)', border: 'none', color: '#fff', fontSize: 14, cursor: 'pointer', fontFamily: 'sans-serif', fontWeight: 500 }}>
          Subscribe
        </button>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: '2rem', fontFamily: 'sans-serif' }}>
      <p style={{ margin: '0 0 8px', color: 'var(--text-accent)' }}>
        Also in Spanish:{' '}
        <a href={SISTER_SITE.url} target="_blank" rel="noopener" hrefLang="es" style={{ color: 'var(--text-accent)', textDecoration: 'underline' }}>
          {SISTER_SITE.name}
        </a>
      </p>
      <p style={{ margin: 0 }}>Reading with Matcha · Made with love by Ari</p>
      <p style={{ margin: '6px 0 0', fontSize: 11, opacity: 0.85 }}>
        As an Amazon Associate I earn from qualifying purchases.
      </p>
    </footer>
  )
}
