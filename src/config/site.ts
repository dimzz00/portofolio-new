import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
  name: 'Dimas Fiqh Puskoaji',
  title: 'Frontend Developer',
  subtitle:
    'Results-driven Frontend Developer with over 4 years of professional experience specializing in building responsive, high-performance web applications using Vue.js, React.js, and modern CSS frameworks.',
  location: 'Kota Mojokerto, Indonesia',
  email: 'dimasfiqh@gmail.com',
  phone: '082321388454',
  socials: [
    {
      platform: 'GitHub',
      url: 'https://github.com/dimasfiqh',
      label: 'GitHub Profile',
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/dimas-fiqh',
      label: 'LinkedIn Profile',
    },
    {
      platform: 'Email',
      url: 'dimasfiqh@gmail.com',
      label: 'Send Email',
    },
  ],
  skills: [
    { name: 'HTML/CSS', category: 'frontend', level: 'expert' },
    { name: 'JavaScript', category: 'frontend', level: 'expert' },
    { name: 'Python', category: 'backend', level: 'intermediate' },
    { name: 'React.js', category: 'frontend', level: 'advanced' },
    { name: 'Vue.js', category: 'frontend', level: 'expert' },
    { name: 'Nuxt.js', category: 'frontend', level: 'advanced' },
    { name: 'jQuery', category: 'frontend', level: 'advanced' },
    { name: 'Express.js', category: 'backend', level: 'advanced' },
    { name: 'MongoDB', category: 'backend', level: 'advanced' },
  ],
  projects: [
    {
      id: 'luxury-fashion-store',
      title: 'Luxury Fashion Store',
      liveUrl: 'https://frontend-e-commerce-sage.vercel.app/',
      isHidden: false,
      description:
        'A high-end fashion e-commerce platform featuring virtual try-on, personalized recommendations, and seamless checkout experience.',
      technologies: [
        'Vue 3',
        'TypeScript',
        'Pinia',
        'TanStack Query',
        'TailwindCSS',
      ],
      challenges: [
        'Complex product variant management',
        'High-resolution image optimization',
        'Smooth animations for luxury feel',
      ],
      solutions: [
        'Implemented normalized product variant system',
        'Used progressive image loading with blur placeholders',
        'Leveraged Web Animations API for 60fps animations',
      ],
      results: [
        '40% increase in conversion rate',
        '55% improvement in page load speed',
        '25% reduction in bounce rate',
      ],
    },
    {
      id: 'multi-vendor-marketplace',
      title: 'Multi-Vendor Marketplace',
      isHidden: true,
      description:
        'A scalable marketplace platform connecting independent fashion brands with customers, featuring vendor dashboards and real-time inventory.',
      technologies: [
        'React',
        'TypeScript',
        'Redux Toolkit',
        'RTK Query',
        'Styled Components',
      ],
      challenges: [
        'Real-time inventory synchronization',
        'Vendor-specific routing and theming',
        'Complex order management system',
      ],
      solutions: [
        'Implemented WebSocket-based real-time sync',
        'Created vendor-scoped route system with dynamic themes',
        'Built composable order state machine',
      ],
      results: [
        'Supported 500+ active vendors',
        '99.9% inventory accuracy',
        '3x growth in vendor onboarding',
      ],
    },
    {
      id: 'px-vw-vh-converter',
      title: 'PX/VW/VH Converter',
      isHidden: false,
      liveUrl: 'https://px-vw-vh-converter.vercel.app/',
      description:
        'A responsive unit conversion tool built with Vue 3, TypeScript, and Vite for quick and accurate pixel-to-viewport conversions.',
      technologies: [
        'Vue 3',
        'TypeScript',
        'Vite',
        'TailwindCSS',
      ],
      challenges: [
        'Precise and instant conversion calculations',
        'Responsive design for all device sizes',
        'Clean and minimal UI for developer tooling',
      ],
      solutions: [
        'Implemented reactive computed properties for real-time conversion',
        'Used CSS clamp() and viewport units for adaptive layout',
        'Designed distraction-free interface with instant feedback',
      ],
      results: [
        'Zero-latency conversion updates',
        'Fully responsive across mobile, tablet, and desktop',
        'Lightweight bundle with fast load times',
      ],
    },
  ],
  experiences: [
    {
      company: 'Tamtech International',
      role: 'Frontend Developer',
      duration: 'Dec 2021 - Present',
      location: 'Sleman Regency, Yogyakarta, Indonesia',
      responsibilities: [
        'Develop and maintain responsive, high-performance web applications using Vue.js, CSS, and modern frontend technologies.',
        'Collaborate cross-functionally with teams to deliver feature enhancements and optimize the overall user experience.',
      ],
      achievements: [],
    },
    {
      company: 'PT. Indosat Tbk',
      role: 'Software Programmer (Internship)',
      duration: 'May 2018 - Jul 2018',
      location: 'Bandung, West Java, Indonesia (Hybrid)',
      responsibilities: [
        'Developed a desktop application to calculate the distance of Base Transceiver Station locations, improving network troubleshooting and signal monitoring capabilities.',
      ],
      achievements: [],
    },
    {
      company: 'PT Pos Indonesia (Persero)',
      role: 'Information Technology Service Desk (Internship)',
      duration: 'May 2016 - Jul 2016',
      location: 'Surabaya, East Java, Indonesia (On-site)',
      responsibilities: [
        'Provided technical support, resolving IT service tickets related to hardware and software issues to minimize downtime.',
        'Performed hardware maintenance, diagnostic checks, and operating system installations across the infrastructure.',
      ],
      achievements: [],
    },
  ],
  education: [
    {
      institution: 'CAMP404',
      degree: 'React Javascript Fullstack (Grade: A)',
      year: '2021',
    },
    {
      institution: 'Telkom University',
      degree: 'Bachelor of Computer Engineering (GPA: 2.97)',
      year: '2019',
    },
    {
      institution: 'Digital Talent Scholarship',
      degree: 'Artificial Intelligence',
      year: '2019',
    },
  ],
  certifications: [],
  caseStudies: [
    {
      id: 'ecommerce-architecture',
      title: 'E-Commerce Architecture',
      description:
        'A deep dive into the architecture decisions, performance strategies, and business impact across 8 core e-commerce features for a luxury fashion platform.',
      items: [
        {
          feature: 'Homepage',
          businessProblem: 'Low engagement and high bounce rate on homepage',
          technicalSolution:
            'Implemented dynamic content sections with personalized recommendations using TanStack Query for efficient data fetching',
          architectureDecision:
            'Server-driven UI pattern allowing marketing team to compose homepage sections without deployments',
          performanceConsideration:
            'Lazy-loaded below-fold sections with IntersectionObserver, progressive image loading',
          businessImpact:
            '35% increase in engagement, 28% reduction in bounce rate',
        },
        {
          feature: 'Product Listing Page',
          businessProblem: 'Slow filtering and sorting with 10,000+ products',
          technicalSolution:
            'Server-side filtering with debounced search, optimistic UI updates',
          architectureDecision:
            'URL-driven state for filters/sort enabling shareable links and browser back/forward support',
          performanceConsideration:
            'Virtual scrolling for product grid, batch API calls, response caching',
          businessImpact:
            '50% faster product discovery, 22% increase in add-to-cart rate',
        },
        {
          feature: 'Product Detail Page',
          businessProblem:
            'High product page abandonment due to slow image loading',
          technicalSolution:
            'Responsive images with WebP/AVIF, blur-up placeholder technique',
          architectureDecision:
            'Image CDN with on-the-fly transformations, srcset for all breakpoints',
          performanceConsideration:
            'Preloaded critical images, lazy-loaded secondary images, CDN caching',
          businessImpact: '40% faster LCP, 18% increase in time spent on page',
        },
        {
          feature: 'Collection Page',
          businessProblem: 'Curated collections not driving expected engagement',
          technicalSolution:
            'Dynamic collection pages with editor-picked items and lookbook integration',
          architectureDecision:
            'Headless CMS integration for collection management, static generation for SEO',
          performanceConsideration:
            'ISR (Incremental Static Regeneration) for collection pages',
          businessImpact: '45% increase in collection click-through rate',
        },
        {
          feature: 'Search Experience',
          businessProblem:
            'Users struggling to find products, high search abandonment',
          technicalSolution:
            'Typeahead search with debounced API calls, faceted search with instant filters',
          architectureDecision:
            'Dedicated search microservice with Elasticsearch, query deduplication',
          performanceConsideration:
            'Debounced input (300ms), cached recent searches, preloaded trending searches',
          businessImpact:
            '60% improvement in search success rate, 30% decrease in search abandonment',
        },
        {
          feature: 'Wishlist',
          businessProblem: 'Low wishlist adoption, cross-device sync issues',
          technicalSolution:
            'Persistent wishlist with optimistic updates and background sync',
          architectureDecision:
            'Optimistic updates with TanStack Query mutations, localStorage fallback',
          performanceConsideration:
            'Batch sync operations, minimal localStorage writes, IndexedDB for large lists',
          businessImpact:
            '55% increase in wishlist adoption, 25% higher conversion from wishlist',
        },
        {
          feature: 'Cart',
          businessProblem:
            'Cart abandonment at 70%, performance issues with large carts',
          technicalSolution:
            'Optimistic cart updates with undo functionality, batch API calls',
          architectureDecision:
            'Single source of truth in Pinia store, persisted to localStorage, synced on mutation',
          performanceConsideration:
            'Debounced sync to server, batched line item updates, lazy-loaded cart preview',
          businessImpact:
            'Reduced cart abandonment by 15%, 20% faster cart interactions',
        },
        {
          feature: 'Checkout Flow',
          businessProblem: 'Multi-step checkout has 35% drop-off rate',
          technicalSolution:
            'Single-page checkout with accordion sections, saved shipping/payment info',
          architectureDecision:
            'State machine pattern for checkout steps, each step as isolated component',
          performanceConsideration:
            'Preloaded next step data, lazy-loaded payment iframe, optimistic address validation',
          businessImpact:
            '30% reduction in checkout drop-off, 20% increase in completed purchases',
        },
      ],
    },
  ],
}
