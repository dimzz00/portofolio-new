import { onMounted } from 'vue'
import { seoConfig, structuredData } from '@/config/seo'

interface MetaOptions {
  title?: string
  description?: string
  image?: string
  url?: string
}

export function useMeta(options: MetaOptions = {}) {
  onMounted(() => {
    const title = options.title
      ? `${options.title} | ${seoConfig.defaultTitle}`
      : seoConfig.defaultTitle

    const description = options.description ?? seoConfig.defaultDescription

    document.title = title

    setMetaTag('description', description)
    setMetaTag('og:title', title)
    setMetaTag('og:description', description)
    setMetaTag('og:image', options.image ?? '')
    setMetaTag('og:url', options.url ?? window.location.href)
    setMetaTag('twitter:title', title)
    setMetaTag('twitter:description', description)
    setMetaTag('twitter:image', options.image ?? '')

    addStructuredData()
  })
}

function setMetaTag(name: string, content: string) {
  if (!content) return

  const selector = name.startsWith('og:') || name.startsWith('twitter:')
    ? `meta[property="${name}"]`
    : `meta[name="${name}"]`

  let element = document.querySelector(selector) as HTMLMetaElement | null

  if (!element) {
    element = document.createElement('meta')
    if (name.startsWith('og:') || name.startsWith('twitter:')) {
      element.setAttribute('property', name)
    } else {
      element.setAttribute('name', name)
    }
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function addStructuredData() {
  const existing = document.querySelector('script[type="application/ld+json"]')
  if (existing) return

  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(structuredData)
  document.head.appendChild(script)
}
