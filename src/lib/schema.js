import { site } from '../data/site'

const absolute = (path = '/') => `${site.origin}${path.startsWith('/') ? path : `/${path}`}`

export function breadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.to || item.path || '/'),
    })),
  }
}

export function faqSchema(faqs = []) {
  if (!faqs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function productSchema(product) {
  if (!product) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.summary,
    category: product.category,
    url: absolute(`/products/${product.slug}`),
    brand: { '@type': 'Brand', name: 'Pralcka' },
    manufacturer: {
      '@type': 'Organization',
      name: site.legalName,
      url: site.origin,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Madurai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
    },
    additionalProperty: (product.specs || []).slice(0, 8).map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: spec.value,
    })),
  }
}

export function itemListSchema({ name, items = [] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absolute(item.to),
    })),
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.legalName,
    alternateName: 'Pralcka',
    url: site.origin,
    foundingDate: '2009',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Madurai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: site.phone.sales,
        email: site.email.sales,
        areaServed: 'IN',
      },
    ],
  }
}
