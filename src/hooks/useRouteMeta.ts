import { useEffect } from 'react'
import { site } from '../content/site'
import { findRouteMeta, normalisePath, notFoundMeta } from '../seo/routes'

function upsert(selector: string, create: () => HTMLElement, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLElement>(selector)
  if (!element) {
    element = create()
    document.head.appendChild(element)
  }
  element.setAttribute(attribute, value)
}

function setMeta(key: 'name' | 'property', name: string, content: string) {
  upsert(
    `meta[${key}="${name}"]`,
    () => {
      const meta = document.createElement('meta')
      meta.setAttribute(key, name)
      return meta
    },
    'content',
    content,
  )
}

/** Keeps title, description, canonical and Open Graph tags in sync during client-side navigation. */
export function useRouteMeta(pathname: string) {
  useEffect(() => {
    const route = findRouteMeta(pathname) ?? notFoundMeta
    const url = `${site.url}${normalisePath(pathname)}`

    document.title = route.title
    setMeta('name', 'description', route.description)
    setMeta('property', 'og:title', route.title)
    setMeta('property', 'og:description', route.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', route.ogType)
    setMeta('name', 'twitter:title', route.title)
    setMeta('name', 'twitter:description', route.description)
    upsert(
      'link[rel="canonical"]',
      () => {
        const link = document.createElement('link')
        link.rel = 'canonical'
        return link
      },
      'href',
      url,
    )

    const structured = document.getElementById('structured-data')
    if (route.jsonLd[0]) {
      const script = structured ?? Object.assign(document.createElement('script'), { type: 'application/ld+json', id: 'structured-data' })
      script.textContent = JSON.stringify(route.jsonLd[0])
      if (!structured) document.head.appendChild(script)
    } else {
      structured?.remove()
    }
  }, [pathname])
}
