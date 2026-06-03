# Decision Log

## Phase 0: Planning & Documentation

| Date | Decision | Reason | Impact |
|------|----------|--------|--------|
| 2026-06-02 | Store site data in `config/site.ts` rather than fetching from API | Portfolio is static, no backend needed — keeps it deployable anywhere | Simpler deployment, no API dependencies |
| 2026-06-02 | Remove `satisfies` from Pinia stores | Pinia unwraps refs in return, `satisfies` expects unwrapped types | Cleaner store typing |
| 2026-06-02 | defineAsyncComponent for below-fold sections | Lazy-load non-critical sections to reduce initial bundle | 7 separate async chunks (1KB-7KB each) |
| 2026-06-02 | RAF-throttled scroll spy | Prevent layout thrashing on scroll | Smooth scroll tracking without jank |
| 2026-06-02 | Static site config in config/site.ts | No backend API needed for portfolio | Simple deployment, no external dependencies |
| 2026-06-02 | Gold accent (#c6a962) for luxury feel | Aligns with luxury fashion e-commerce branding | Premium visual identity |

## Decision Template

When adding a decision, use the following format:

```
| YYYY-MM-DD | Decision made | Rationale behind decision | Expected impact |
```
