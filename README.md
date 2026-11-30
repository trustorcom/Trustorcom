# Trustorcom

<div align="center">

**A modern Web3-facing platform by Trustor Studio, shaped by a game-oriented origin and built for transparent digital collaboration.**

[![Next.js](https://img.shields.io/badge/Next.js-15.4-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)

</div>

## Table of contents

- [Overview](#overview)
- [Project status](#project-status)
- [Key features](#key-features)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Application structure](#application-structure)
- [Routes](#routes)
- [Content and configuration](#content-and-configuration)
- [Development workflow](#development-workflow)
- [Continuous integration](#continuous-integration)
- [Deployment](#deployment)
- [AI-assisted development](#ai-assisted-development)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Overview

**Trustorcom** is the official web application for **Trustor Studio**, a platform focused on trust infrastructure for decentralized identity, access control, and verifiable credentials.

The project began with a game-oriented vision. That origin continues to influence its emphasis on participation, progression, community, and accessible digital experiences, while the current implementation presents a broader Web3 and decentralized-work identity. The website introduces Trustor Studio's purpose, ecosystem, projects, learning initiatives, and the principles behind trust in distributed communities.

Built with the Next.js App Router, Trustorcom combines a server-first architecture with focused client-side interactions for navigation and motion. The result is a responsive, visually distinctive platform that is designed to grow from an informational experience into a more complete product ecosystem.

At present, the application is primarily a public-facing Next.js website. It does not include a database, authentication service, or application backend unless those capabilities are added as part of a future phase.

## Project status

Trustorcom is currently in an active presentation and development phase.

The existing site includes:

- A polished landing experience
- Trust, participation, and proof concepts
- Information about decentralized protocols and Cardano
- An about page describing the organization's vision
- A projects and editorial-style content page
- Responsive desktop and mobile navigation
- Shared layout, header, footer, and reusable UI components

Some navigation items may represent planned areas of the product or lead to routes that are not fully implemented. These features should be treated as an evolving roadmap rather than completed functionality.

## Key features

### Trust-oriented storytelling

The interface explains trust as a layered concept built around:

- **Trust:** establishing confidence in the relationship
- **Participation:** onboarding people and enabling role-based contribution
- **Proof:** making abilities and credentials portable and verifiable

### Modern landing experience

The home page uses:

- Responsive App Router layouts
- Framer Motion entrance animations
- Next.js optimized images
- Tailwind CSS utility classes
- Lucide iconography
- A dark, gradient-rich visual system

### Decentralized ecosystem information

The site highlights:

- Cardano-based infrastructure
- Trust protocols for distributed work
- Contributor credentials
- Learning and development opportunities
- Project and ecosystem updates

### Responsive navigation

The header provides both:

- A compact navigation bar for desktop screens
- A mobile menu with accessible open, close, and expanded states

### Reusable presentation components

Shared components keep the interface consistent across pages. Examples include:

- Page titles
- Calls to action
- Timeline elements
- Protocol and project cards
- About-section cards
- Global header and footer

## Technology stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15.4 App Router |
| UI library | React 19.1 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Motion | Framer Motion |
| Icons | Lucide React |
| UI primitives | Radix UI Slot |
| Package manager | npm |
| Validation | ESLint and TypeScript |
| CI | GitHub Actions |

## Getting started

### Prerequisites

Install the following tools:

- **Node.js 20 or newer**
- **npm**, included with a standard Node.js installation
- **Git**

Using Node.js 20 is recommended because it matches the version configured in the repository's CI workflow.

### Clone the repository

```bash
git clone https://github.com/trustorcom/Trustorcom.git
cd Trustorcom
```

If you already have the repository locally, open a terminal at the project root before continuing.

### Install dependencies

Use the lockfile for a reproducible installation:

```bash
npm ci
```

The project includes a `package-lock.json`, so `npm ci` is preferred for clean or CI installations. `npm install` may be used when intentionally changing dependencies.

### Start the development server

```bash
npm run dev
```

The Next.js development server will use Turbopack and is normally available at:

```text
http://localhost:3000
```

After startup, open that address in a browser. Application changes should be reflected by the development server without requiring a manual restart.

## Available scripts

Run the following commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the previously built application |
| `npm run lint` | Runs the configured Next.js ESLint checks |
| `npm run typecheck` | Runs TypeScript without emitting JavaScript |

### Recommended local validation

Before opening a pull request or merging changes, run:

```bash
npm run lint
npm run typecheck
npm run build
```

These checks catch different classes of issues:

- **Linting** evaluates code quality and framework conventions.
- **Type checking** verifies TypeScript correctness.
- **Building** confirms that Next.js can generate the production application.

## Application structure

```text
Trustorcom/
├── .github/                 # Repository automation, issues, and contribution guidance
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── public/
│   └── images/              # Publicly served logos, projects, and landing assets
├── src/
│   ├── app/                 # App Router layouts, pages, and global styles
│   │   └── (landing)/       # Public landing-page route group
│   ├── assets/              # Imported source assets
│   ├── components/          # Shared and domain-oriented UI components
│   ├── constants/           # Navigation and route definitions
│   └── databases/           # Static content collections
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies and project scripts
├── tsconfig.json            # TypeScript configuration
└── README.md
```

### Routing

Next.js file-system routing is located in `src/app`. A route is created by placing a `page.tsx` file in a route directory. The `(landing)` directory is a route group, not a URL segment.

### Components

Reusable interface elements live in `src/components`. Components should remain focused, typed, and consistent with the existing Tailwind and accessibility patterns.

### Static content

Navigation links and editorial or project content currently live in `src/constants` and `src/databases`. This approach is suitable for static presentation but should be replaced or supplemented with a CMS or database as the content volume and editorial workflow grow.

## Routes

The primary public routes currently include:

| Route | Description |
| --- | --- |
| `/` | Main Trustor Studio landing page |
| `/about` | Organization mission, information, and related links |
| `/projects` | Project and article overview |

Additional navigation entries exist for areas such as blogs and roadmaps. If a destination does not yet exist, it should be implemented or hidden until it is ready for publication.

## Content and configuration

### Global metadata

Primary page metadata is defined in `src/app/layout.tsx`. Update the title and description there for site-wide metadata such as the browser title and basic search description.

### Fonts

The global layout loads the Geist Sans and Geist Mono font families through `next/font/google`. These fonts are exposed through CSS variables for use by the application's Tailwind styles.

### Images

Static images are stored in `public/images`. When adding application assets:

- Prefer `next/image` for optimized rendering
- Use descriptive alternative text for meaningful images
- Use empty alternative text for decorative images
- Set appropriate sizes or fill behavior
- Keep source assets organized by purpose

### Imports

The repository uses the `~/*` alias to import files from `src`. Prefer the alias for application code instead of deeply nested relative paths.

## Development workflow

1. Create a focused branch from `main`.
2. Make a small, cohesive set of changes.
3. Keep Server Components as the default.
4. Add `"use client"` only when browser APIs, state, effects, or event handlers require it.
5. Use existing components and data patterns where practical.
6. Keep TypeScript strict and avoid unsafe casts or `any`.
7. Verify responsive behavior at mobile and desktop sizes.
8. Run lint, type checking, and a production build.
9. Open a pull request with a clear description and testing evidence.

Before submitting a change, confirm that:

- The change matches the visual and technical style of the existing site
- Navigation and external links remain valid
- Images have the correct dimensions and alternative text
- The layout does not introduce horizontal overflow
- The page remains usable with keyboard navigation
- No credentials or secrets have been committed

## Continuous integration

GitHub Actions validates pull requests and pushes that target `main`.

The CI workflow:

1. Checks out the repository
2. Configures Node.js 20
3. Restores npm dependencies
4. Runs `npm ci`
5. Runs linting
6. Runs type checking
7. Creates a production build

The workflow is configured in `.github/workflows/cicd.yml`.

CI validates application quality but does not currently publish or deploy the website. Deployment must be performed manually or through a separate deployment workflow.

## Deployment

For an initial deployment, Trustorcom can be hosted on a platform that supports Next.js, such as Vercel or another Node.js-compatible environment.

A typical build process is:

```bash
npm ci
npm run build
npm run start
```

Deployment-specific requirements may include:

- Selecting Node.js 20
- Installing dependencies with `npm ci`
- Running `npm run build`
- Serving the application on the platform's configured Node.js runtime
- Adding environment variables before build or runtime when integrations are introduced

No environment variables are required by the current static application.

## AI-assisted development

Repository-wide guidance is available in `.github/copilot-instructions.md`. VS Code project agents and reusable procedures can also be found in the repository's `.github` configuration.

AI-assisted contributors should:

- Follow existing repository conventions
- Make focused changes
- Avoid introducing unrequested infrastructure
- Preserve the existing application behavior
- Run the relevant validation commands
- Report checks that could not be completed

The repository configuration assists development but does not itself grant AI systems access or permissions. For unattended work on GitHub, maintainers must still create a scoped issue, configure repository or organization policies, and assign work through a GitHub Copilot plan that is available to the account.

## Troubleshooting

### Dependencies fail to install

Remove an incomplete installation and restore from the lockfile:

```bash
npm ci
```

If the error persists, verify that Node.js is version 20 or a compatible supported version and inspect npm's output for package-specific conflicts.

### The development server cannot start

Common checks include:

- Confirming that port `3000` is available
- Re-running `npm ci`
- Checking for a syntax or module-resolution error in TypeScript files
- Restarting the terminal and development server

### TypeScript errors appear after a dependency change

Reinstall dependencies and rerun:

```bash
npm ci
npm run typecheck
```

Dependency updates should be intentional and accompanied by validation of the related application code.

### A build succeeds locally but fails in CI

Compare the Node.js version, package installation process, and environment. CI uses Node.js 20 and `npm ci`, while local machines may resolve dependencies or environment settings differently.

## Contributing

Contributions are welcome in the form of bug fixes, visual improvements, content updates, accessibility improvements, and focused feature work.

For a useful contribution:

1. Search existing issues before creating a new one.
2. Use the repository issue templates for bugs or feature requests.
3. Describe the problem and expected behavior.
4. Keep the scope focused and measurable.
5. Include screenshots or reproducible steps for UI changes.
6. Update directly related documentation.
7. Run and report validation commands.

Recommended pull request information includes:

- What changed
- Why the change is needed
- Which routes or components are affected
- What was tested
- Any known limitations or follow-up work

## License

A license file is not currently included in this repository. Until an explicit license is added, the source should not be assumed to be licensed for reuse, redistribution, modification, or commercial use.
