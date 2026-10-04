import { useEffect } from 'react'

const DEFAULT_TITLE = 'Sonia Travels – Pilgrimage & Group Tour Operator New Delhi'
const DEFAULT_DESC  = 'Book fixed departure pilgrimage & leisure group tours from New Delhi. Char Dham Yatra, Nepal Muktinath, Gujarat Jyotirlinga, Kashmir Special & more. Call +91 88820 27219.'
const DEFAULT_URL   = 'https://soniatravels.com'

export default function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESC,
  keywords = 'Sonia Travels, Pilgrimage tours Delhi, Char Dham Yatra, Nepal Muktinath tour, Gujarat Jyotirlinga, Kashmir tour package',
  canonical = '',
  image = 'https://soniatravels.com/logo.png',
  schema = null,
}) {
  useEffect(() => {
    // 1. Update Title
    document.title = title

    // 2. Helper to set or create meta tag
    const setMeta = (attrName, attrVal, contentVal) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attrName, attrVal)
        document.head.appendChild(element)
      }
      element.setAttribute('content', contentVal)
    }

    // Standard meta tags
    setMeta('name', 'description', description)
    setMeta('name', 'keywords', keywords)

    // Open Graph meta tags
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', image)
    const fullUrl = canonical ? `${DEFAULT_URL}${canonical}` : window.location.href
    setMeta('property', 'og:url', fullUrl)

    // Twitter card meta tags
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    // Canonical link tag
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', fullUrl)

    // Page JSON-LD schema injection
    let scriptTag = document.getElementById('dynamic-jsonld-schema')
    if (schema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script')
        scriptTag.id = 'dynamic-jsonld-schema'
        scriptTag.type = 'application/ld+json'
        document.head.appendChild(scriptTag)
      }
      scriptTag.textContent = JSON.stringify(schema)
    } else if (scriptTag) {
      scriptTag.remove()
    }
  }, [title, description, keywords, canonical, image, schema])

  return null
}
