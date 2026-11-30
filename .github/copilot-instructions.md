# Trustor Studio repository guide

## Project shape

- This is a Next.js App Router site using React 19, TypeScript, Tailwind CSS 4, and npm.
- Routes and layouts live in `src/app/`; shared UI lives in `src/components/`.
- Content and navigation data live in `src/databases/` and `src/constants/`.
- Use the `~/*` alias for imports from `src/`.
- The site currently has no backend, database, or test framework. Do not invent integrations or add dependencies without a task requirement.

## Engineering rules

- Keep changes focused on the request and preserve existing page behavior.
- Prefer Server Components. Add `"use client"` only when browser APIs, state, or event handlers require it.
- Follow existing Tailwind and component patterns. Use semantic HTML, accessible names, keyboard support, and responsive layouts.
- Use `next/image` for images and provide meaningful alternative text.
- Keep TypeScript strict; avoid `any`, unsafe casts, and silent error handling.
- Do not commit credentials or environment files. Never overwrite unrelated work in a dirty worktree.

## Delivery checks

- Install from the lockfile with `npm ci`.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` for application changes.
- Report the files changed, checks run, and any check that could not be completed.
- Do not claim a deployment occurred: this repository's workflow validates changes but does not deploy them.
