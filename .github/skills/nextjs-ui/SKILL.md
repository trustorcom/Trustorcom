---
name: nextjs-ui
description: Build or modify Trustor Studio pages and components using its Next.js App Router, React, TypeScript, and Tailwind conventions.
---

Use this skill when implementing routes, layouts, shared components, or responsive UI.

1. Inspect the target route, layout, component, and nearby styles before changing them.
2. Keep routes in `src/app/`, shared presentation in `src/components/`, and reusable content data in `src/databases/` or `src/constants/`.
3. Use Server Components by default. Add `"use client"` only for state, browser APIs, or event handlers.
4. Follow existing Tailwind CSS 4 patterns and the `~/*` alias. Prefer existing dependencies and components.
5. Use semantic elements, keyboard-operable controls, visible focus states, and descriptive alt text. Use `next/image` for images.
6. Preserve responsive behavior and avoid unrelated redesigns.
7. Run `npm run lint`, `npm run typecheck`, and `npm run build`; report any failure explicitly.
