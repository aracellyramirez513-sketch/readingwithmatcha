import '../styles/globals.css'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { Analytics } from '@vercel/analytics/next'

// Official address of the site, always with www.
const SITE_URL = 'https://www.readingwithmatcha.com'

export default function App({ Component, pageProps }) {
  const router = useRouter()

  // Clean path: no ?parameters or #anchors, so Google sees a single version
  const path = (router.asPath || '/').split(/[?#]/)[0]
  const canonical = SITE_URL + (path === '/' ? '/' : path.replace(/\/+$/, ''))

  // Spanish version of this page on Entre Letras y Matcha, if there is one.
  // Each page's getStaticProps finds it with getSisterUrl (lib/sitioHermano.js).
  // This tells Google they are the same page in two languages, not copies.
  const sisterUrl = pageProps && pageProps.sisterUrl

  return (
    <>
      <Head>
        <link rel="canonical" href={canonical} key="canonical" />
        <meta property="og:url" content={canonical} key="og:url" />
        {sisterUrl && <link rel="alternate" hrefLang="en" href={canonical} key="hreflang-en" />}
        {sisterUrl && <link rel="alternate" hrefLang="es" href={sisterUrl} key="hreflang-es" />}
      </Head>
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
