import { useEffect } from 'react'
import { site } from '../data/site'

const absolute = (path = '/') => `${site.origin}${path.startsWith('/') ? path : `/${path}`}`

function upsertMeta(selector, attrs) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value))
  return element
}

/**
 * Client-side metadata for the SPA.
 * On a production deployment, mirror these values in server-rendered tags or a
 * prerender step so crawlers and social scrapers receive them in the HTML.
 */
export function useSeo({ title, description, path = '/', jsonLd = [], robots = 'index,follow' }) {
  const json = JSON.stringify(jsonLd)

  useEffect(() => {
    const fullTitle = title?.includes('Pralcka') ? title : `${title} | Pralcka`
    document.title = fullTitle

    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: absolute(path) })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', absolute(path))

    const scripts = []
    const payloads = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
    payloads.filter(Boolean).forEach((payload) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo', 'page')
      script.textContent = JSON.stringify(payload)
      document.head.appendChild(script)
      scripts.push(script)
    })

    return () => {
      scripts.forEach((script) => script.remove())
    }
  }, [title, description, path, json, robots])
}
