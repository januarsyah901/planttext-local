# Technology Stack

**Analysis Date:** 2026-04-24

## Languages

**Primary:**
- TypeScript 5.x - Full codebase, strict mode enabled
- JavaScript (ESM) - Build configuration files (ESLint, PostCSS)

## Runtime

**Environment:**
- Node.js 20+ (required, specified in `package.json` engines)

**Package Manager:**
- npm (v10+ bundled with Node 20+)
- Lockfile: `package-lock.json` present (v3 lockfile format)

## Frameworks

**Core:**
- Next.js 16.2.1 - React framework with App Router, server components
- React 19.2.4 - UI library and component framework
- React DOM 19.2.4 - React rendering for DOM

**UI & Styling:**
- Tailwind CSS 4.x - Utility-first CSS framework with PostCSS
- @tailwindcss/postcss 4.x - PostCSS plugin for Tailwind
- shadcn/ui 4.1.0 - Pre-built Radix UI components with Tailwind styling
- @base-ui/react 1.3.0 - Unstyled, accessible UI primitives
- class-variance-authority 0.7.1 - CSS class composition utility
- clsx 2.1.1 - Utility for constructing className strings
- tailwind-merge 3.5.0 - Utility to merge Tailwind CSS classes intelligently

**Icons:**
- Lucide React 1.6.0 - Icon library with 450+ SVG icons

**Editors & Editors:**
- react-ace 14.0.1 - React wrapper for Ace editor
- ace-builds 1.43.6 - Ace code editor with syntax highlighting and modes

**Compression & Encoding:**
- pako 2.1.0 - JavaScript implementation of zlib for compression/decompression

**Animation:**
- tw-animate-css 1.4.0 - Tailwind CSS animation utilities

## Build & Development Tools

**Bundler & Dev Server:**
- Next.js 16 built-in - Handles bundling, dev server, optimized production builds

**Linting:**
- ESLint 9.x - JavaScript/TypeScript linter
- eslint-config-next 16.2.1 - Next.js ESLint configuration preset

**Type Checking:**
- TypeScript 5.x - Static type checker and transpiler

**Component CLI:**
- shadcn-ui CLI - Component scaffolding (installed as dev convenience)

**Testing/Automation:**
- Puppeteer 24.40.0 - Headless browser automation (available for scripts)

## Configuration Files

**TypeScript:**
- `tsconfig.json` - Compiler options with ES2017 target, strict mode, path aliases (`@/*` → `src/*`)

**Next.js:**
- `next.config.ts` - Next.js configuration including image remote patterns for Strapi CMS and external domains

**PostCSS:**
- `postcss.config.mjs` - PostCSS configuration with Tailwind CSS plugin

**ESLint:**
- `eslint.config.mjs` - ESLint configuration with Next.js Core Web Vitals and TypeScript presets

**Tailwind CSS:**
- Configured in `tailwind` field of `components.json` with CSS variables enabled
- `src/app/globals.css` - Global CSS entry point

**Component Registry:**
- `components.json` - shadcn/ui configuration with:
  - Style: base-nova
  - Icon library: lucide
  - Path aliases for components, utils, ui, lib, hooks
  - CSS variables enabled for theming

## Platform Requirements

**Development:**
- Docker (for PlantUML server container)
- Node.js 20+
- npm or compatible package manager

**Production:**
- Node.js 20+ runtime
- Docker container for PlantUML rendering engine
- Can deploy to Vercel (Next.js first-party support)

**Browser Support:**
- Modern browsers (ES2017+ baseline)
- Mobile-first responsive design

## Key Versions Summary

| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.2.1 | React framework & dev server |
| react | 19.2.4 | UI library |
| typescript | ^5 | Type checking |
| tailwindcss | ^4 | CSS framework |
| shadcn | 4.1.0 | UI component library |
| lucide-react | 1.6.0 | Icon set |
| react-ace | 14.0.1 | Code editor |
| pako | 2.1.0 | Compression library |

---

*Stack analysis: 2026-04-24*
