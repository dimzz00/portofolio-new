export const seoConfig = {
  defaultTitle: 'Dimas Fiqh Puskoaji - Frontend Developer',
  titleTemplate: '%s | Dimas Fiqh Puskoaji',
  defaultDescription:
    'Results-driven Frontend Developer with over 4 years of professional experience specializing in building responsive, high-performance web applications using Vue.js, React.js, and modern CSS frameworks.',
  openGraph: {
    type: 'website' as const,
    locale: 'en_US',
    siteName: 'Dimas Fiqh Puskoaji - Frontend Developer',
  },
  twitter: {
    card: 'summary_large_image' as const,
  },
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dimas Fiqh Puskoaji',
  jobTitle: 'Frontend Developer',
  url: '-',
  email: 'dimasfiqh@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kota Mojokerto',
    addressCountry: 'ID',
  },
  knowsAbout: [
    'HTML/CSS',
    'JavaScript',
    'Python',
    'React.js',
    'Vue.js',
    'Nuxt.js',
    'jQuery',
    'Express.js',
    'MongoDB',
  ],
  sameAs: ['https://github.com/dimasfiqh', 'https://linkedin.com/in/dimas-fiqh'],
}
