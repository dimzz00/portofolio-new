# Project Structure

```
e-commerce-portfolio/
├── .env                          # Environment variables
├── .env.example                  # Environment variables example
├── .eslintrc.cjs                 # ESLint configuration
├── .gitignore                    # Git ignore rules
├── .prettierrc                   # Prettier configuration
├── Procfile                      # Vercel serverless config
├── README.md                     # Project documentation
├── architecture.md               # Architecture documentation
├── decision-log.md               # Decision log
├── index.html                    # Entry HTML
├── package.json                  # Dependencies and scripts
├── phase-summary.md              # Phase summary tracker
├── progress.md                   # Progress tracker
├── project-structure.md          # This file
├── requirements.md               # Requirements documentation
├── roadmap.md                    # Development roadmap
├── tsconfig.json                 # TypeScript configuration
├── tsconfig.node.json            # TypeScript node config
├── vite.config.ts                # Vite configuration
├── vitest.config.ts              # Vitest configuration
│
├── public/
│   ├── favicon.ico               # Favicon
│   ├── robots.txt                # Robots exclusion
│   ├── sitemap.xml               # XML sitemap
│   └── images/
│       ├── og-image.png          # Open Graph image
│       └── resume.pdf            # Downloadable resume
│
├── src/
│   ├── App.vue                   # Root component
│   ├── main.ts                   # App entry point
│   ├── env.d.ts                  # Type declarations
│   │
│   ├── assets/
│   │   ├── fonts/               # Local font files
│   │   └── images/              # Image assets
│   │       ├── projects/        # Project screenshots
│   │       ├── experience/      # Company logos
│   │       └── certificates/    # Certificate images
│   │
│   ├── components/
│   │   ├── ui/                  # Base UI components
│   │   │   ├── AppButton.vue
│   │   │   ├── AppCard.vue
│   │   │   ├── AppContainer.vue
│   │   │   ├── AppHeading.vue
│   │   │   ├── AppImage.vue
│   │   │   ├── AppInput.vue
│   │   │   ├── AppSection.vue
│   │   │   ├── AppTag.vue
│   │   │   └── AppTextarea.vue
│   │   │
│   │   ├── layout/              # Layout components
│   │   │   ├── AppFooter.vue
│   │   │   ├── AppHeader.vue
│   │   │   ├── AppMobileNav.vue
│   │   │   └── AppNavLink.vue
│   │   │
│   │   ├── sections/            # Section components
│   │   │   ├── HeroSection.vue
│   │   │   ├── AboutSection.vue
│   │   │   ├── SkillsSection.vue
│   │   │   ├── ProjectsSection.vue
│   │   │   ├── CaseStudySection.vue
│   │   │   ├── ExperienceSection.vue
│   │   │   ├── EducationSection.vue
│   │   │   ├── CertificationsSection.vue
│   │   │   └── ContactSection.vue
│   │   │
│   │   └── shared/              # Shared composite components
│   │       ├── ProjectCard.vue
│   │       ├── SkillCategory.vue
│   │       ├── TimelineItem.vue
│   │       ├── CaseStudyCard.vue
│   │       └── SocialLinks.vue
│   │
│   ├── composables/             # Vue composables
│   │   ├── useIntersectionObserver.ts
│   │   ├── useScrollTo.ts
│   │   ├── useMeta.ts
│   │   ├── useLazyLoad.ts
│   │   └── useAnimateOnScroll.ts
│   │
│   ├── config/
│   │   ├── constants.ts         # App constants
│   │   ├── seo.ts               # SEO configuration
│   │   └── site.ts              # Site configuration
│   │
│   ├── layouts/
│   │   └── DefaultLayout.vue    # Default layout wrapper
│   │
│   ├── lib/
│   │   ├── api.ts               # Axios instance
│   │   ├── formatters.ts        # Data formatters
│   │   └── validators.ts        # Form validators
│   │
│   ├── modules/
│   │   └── contact/
│   │       ├── api.ts           # Contact API calls
│   │       └── types.ts         # Contact types
│   │
│   ├── pages/
│   │   ├── HomePage.vue         # Main portfolio page
│   │   └── ProjectDetailPage.vue
│   │
│   ├── router/
│   │   └── index.ts             # Vue Router setup
│   │
│   ├── stores/
│   │   ├── uiStore.ts           # UI state (theme, nav)
│   │   └── contactStore.ts      # Contact form state
│   │
│   ├── styles/
│   │   ├── animations.css       # Animation keyframes
│   │   ├── base.css             # Base styles
│   │   ├── fonts.css            # Font-face declarations
│   │   ├── main.css             # Main CSS entry
│   │   └── variables.css        # CSS custom properties
│   │
│   └── types/
│       ├── api.ts               # API-related types
│       ├── components.ts        # Component prop types
│       ├── content.ts           # Content data types
│       └── store.ts             # Store state types
│
└── tests/
    ├── components/              # Component tests
    ├── composables/             # Composable tests
    ├── stores/                  # Store tests
    └── utils/                   # Utility tests
```

## Key Files

### Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build configuration |
| `tsconfig.json` | TypeScript configuration |
| `vitest.config.ts` | Test configuration |
| `.eslintrc.cjs` | ESLint rules |
| `.prettierrc` | Prettier formatting |

### Entry Points

| File | Purpose |
|------|---------|
| `index.html` | HTML entry point |
| `src/main.ts` | JavaScript entry point |
| `src/App.vue` | Root Vue component |

### Routing

| File | Purpose |
|------|---------|
| `src/router/index.ts` | Route definitions |

### Stores

| File | Purpose |
|------|---------|
| `src/stores/uiStore.ts` | UI state management |
| `src/stores/contactStore.ts` | Contact form state |

### API

| File | Purpose |
|------|---------|
| `src/lib/api.ts` | Axios configuration |
| `src/modules/contact/api.ts` | Contact API integration |

### Types

| File | Purpose |
|------|---------|
| `src/types/content.ts` | Content data interfaces |
| `src/types/components.ts` | Component prop interfaces |
| `src/types/store.ts` | Store state interfaces |
| `src/types/api.ts` | API response interfaces |
