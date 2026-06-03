# Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│                    User Browser                       │
├─────────────────────────────────────────────────────┤
│                    Vue 3 SPA                         │
├─────────────────────────────────────────────────────┤
│  ┌───────────┐ ┌───────────┐ ┌───────────────────┐  │
│  │  Vue      │ │  Pinia    │ │  TanStack Query   │  │
│  │  Router   │ │  Store    │ │  (API Layer)      │  │
│  └───────────┘ └───────────┘ └───────────────────┘  │
│  ┌───────────────────────────────────────────────┐   │
│  │              Component Tree                    │   │
│  │  Layout → Pages → Sections → UI Components   │   │
│  └───────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────┤
│              Vite Build / Dev Server                 │
├─────────────────────────────────────────────────────┤
│              Vercel (Deployment)                     │
└─────────────────────────────────────────────────────┘
```

## Folder Structure

```
src/
├── app/                  # App initialization
├── assets/               # Static assets
├── components/           # Shared components
│   ├── ui/              # Base UI components
│   ├── layout/          # Layout components
│   └── sections/        # Page sections
├── composables/          # Vue composables
├── config/               # App configuration
├── layouts/              # Page layouts
├── lib/                  # Utilities
├── modules/              # Feature modules
├── pages/                # Route pages
├── router/               # Route definitions
├── stores/               # Pinia stores
├── types/                # TypeScript types
└── styles/              # Global styles
```

## Routing Strategy

- Single Page Application (SPA)
- Hash-based or History mode routing
- Route-based code splitting via dynamic imports
- Scroll behavior restoration
- Navigation guards for analytics tracking

### Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | HomePage | Main portfolio page (single scroll) |
| `/projects/:id` | ProjectDetail | Individual project detail |

## State Management Strategy

### Pinia Stores

- `useUIStore` - Theme, sidebar, modals, loading states
- `useContactStore` - Contact form state and submission

### TanStack Query

- Data fetching for projects, testimonials, external APIs
- Caching and stale-while-revalidate strategy
- Error boundary integration
- Loading state management

## API Layer Strategy

### Axios Configuration

- Base URL configuration
- Request/response interceptors
- Error handling middleware
- Retry logic
- Timeout configuration

### Data Fetching Pattern

```
Component → TanStack Query → Axios Instance → External API
                                          ↓
                                    Error Handler
```

## Component Strategy

### Naming Conventions

- PascalCase for component names
- Multi-word components (except App.vue)
- Base/UI components prefixed with Base or UI
- Section components prefixed with Section

### Component Categories

1. **UI Components** - Primitive building blocks (Button, Input, Card)
2. **Layout Components** - Structural components (Container, Grid, Section)
3. **Section Components** - Portfolio sections (Hero, About, Skills)
4. **Page Components** - Route pages (Home, ProjectDetail)
5. **Composite Components** - Complex feature components

### Composition API

- All components use `<script setup lang="ts">`
- Composables for reusable logic
- Props with TypeScript interfaces
- Emits typed with TypeScript

## Testing Strategy

### Unit Tests (Vitest)

- Test all composables
- Test utility functions
- Test store logic
- Test API layer

### Component Tests (Vue Test Utils)

- Test rendering
- Test props
- Test emits
- Test slots
- Test user interactions

### Coverage Targets

- Statements: 80%
- Branches: 70%
- Functions: 80%
- Lines: 80%

## Performance Strategy

### Code Splitting

- Route-based splitting via dynamic imports
- Component lazy loading for below-fold content
- Library splitting (vendor chunks)

### Asset Optimization

- Image lazy loading (Intersection Observer)
- WebP format with fallback
- Responsive images with srcset
- SVG optimization

### Runtime Performance

- Virtual scrolling for long lists
- Debounced scroll handlers
- Passive event listeners
- CSS animations over JS animations
- will-change optimization

## SEO Strategy

- SSR-ready meta management via vueuse/head
- Semantic HTML structure
- JSON-LD structured data for Person and Portfolio
- Open Graph and Twitter Card meta tags
- Sitemap generation
- robots.txt

## Deployment Strategy

### Platform: Vercel

- Automatic deployments from main branch
- Preview deployments for PRs
- Environment variable management
- Custom domain configuration
- CDN caching
- HTTP/2 support

### CI/CD

- Build and type checking on push
- Lint and format checking
- Test execution
- Preview deployment
- Production deployment on merge to main
