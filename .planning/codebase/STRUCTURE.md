# Codebase Structure

**Analysis Date:** 2026-04-24

## Directory Layout

```
planttext-local/
├── src/                    # Application source code
│   ├── app/               # Next.js App Router routes and layouts
│   │   ├── layout.tsx     # Root HTML layout with fonts & metadata
│   │   ├── page.tsx       # Primary application page (PlantUML editor)
│   │   ├── globals.css    # Global styles, design tokens, Tailwind config
│   │   └── favicon.ico    # Browser favicon
│   ├── components/        # Reusable React components
│   │   ├── ui/            # shadcn/ui primitive components
│   │   │   └── button.tsx # Button component with CVA variants
│   │   ├── Header.tsx     # Navigation header with logo and menu
│   │   ├── Hero.tsx       # Full-height hero section with background image
│   │   ├── Footer.tsx     # Footer with contact info and social links
│   │   ├── DescriptionSection.tsx # Long-form text section about Desa Gaya Baru
│   │   └── VideoSection.tsx       # YouTube video embed section
│   ├── lib/               # Utility functions and helpers
│   │   ├── plantuml-encoder.ts   # PlantUML text → compressed URL encoding
│   │   └── utils.ts              # CSS class utility (cn function)
│   ├── hooks/             # Custom React hooks (placeholder)
│   └── types/             # TypeScript type definitions (placeholder)
├── public/                # Static assets served by Next.js
│   ├── images/            # Image files
│   │   ├── kabBusel.svg   # Cabinet logo
│   │   └── marker-icon.png, marker-shadow.png  # Map markers
│   ├── videos/            # Video storage (placeholder)
│   └── seo/               # SEO metadata (favicon, manifest, OG images)
├── scripts/               # Utility and automation scripts
│   ├── sync-agent-rules.sh        # Sync AI agent configuration
│   ├── sync-skills.mjs            # Sync skill definitions
│   ├── extract-design-tokens.mjs  # Parse design tokens from CSS
│   ├── extract-sections.mjs       # Extract page sections
│   ├── extract-all-pages.mjs      # Full page extraction
│   ├── browser-extract.mjs        # Puppeteer-based web scraping
│   └── download-assets.mjs        # Download images/media
├── docs/                  # Project documentation
│   └── research/          # Design research and inspection notes
├── .next/                 # Next.js build output (generated)
├── node_modules/          # Dependencies (generated)
├── .planning/             # GSD planning documents
│   └── codebase/          # Codebase analysis (this location)
├── package.json           # NPM dependencies and scripts
├── tsconfig.json          # TypeScript compiler configuration
├── next.config.ts         # Next.js configuration
├── postcss.config.mjs     # PostCSS configuration for Tailwind
├── components.json        # shadcn/ui component registry
└── eslint.config.mjs      # ESLint configuration
```

## Directory Purposes

**`src/app/`:**
- Purpose: Next.js App Router routes and global layout
- Contains: Page components, layouts, global styles, static assets metadata
- Key files: `page.tsx` (main editor), `layout.tsx` (root wrapper), `globals.css` (Tailwind + design tokens)

**`src/components/`:**
- Purpose: Reusable React components organized by scope
- Contains: Presentational components with Tailwind styling
- Key files: `Header.tsx`, `Footer.tsx`, `Hero.tsx` (marketing sections), `ui/button.tsx` (design system primitive)

**`src/lib/`:**
- Purpose: Shared utility functions and encoding logic
- Contains: Pure functions for encoding, CSS class merging
- Key files: `plantuml-encoder.ts` (compression and Base64 encoding), `utils.ts` (cn function for Tailwind)

**`src/hooks/`:**
- Purpose: Custom React hooks for stateful logic (currently unused)
- Contains: Placeholder directory with `.gitkeep`
- Future use: Extract `useState` and `useEffect` logic from page.tsx into reusable hooks

**`src/types/`:**
- Purpose: TypeScript type definitions and interfaces (currently unused)
- Contains: Placeholder directory with `.gitkeep`
- Future use: Define types for PlantUML encoding parameters, editor state, etc.

**`public/images/`:**
- Purpose: Static images served by Next.js
- Contains: `kabBusel.svg` (Desa Gaya Baru logo), map markers
- Used in: Header, Footer, DescriptionSection components

**`public/seo/`:**
- Purpose: SEO metadata and manifests
- Contains: Favicon, OpenGraph images, manifest.json
- Served: Via `<head>` metadata in layout.tsx

**`scripts/`:**
- Purpose: Build-time and development utilities
- Contains: Asset extraction, design token parsing, web scraping
- Notable: `sync-agent-rules.sh`, `sync-skills.mjs` for AI agent coordination

**`docs/research/`:**
- Purpose: Project documentation and design research
- Contains: Design token extraction output, component inventory, layout references
- Usage: Reference for cloning decisions during development

## Key File Locations

**Entry Points:**
- `src/app/layout.tsx` - Server-rendered root wrapper; sets fonts, metadata, document structure
- `src/app/page.tsx` - Client application entry (marked `'use client'`); contains PlantUML editor logic

**Configuration:**
- `next.config.ts` - Remote image domains whitelist (Strapi CMS and gayabaru-desa.com)
- `tsconfig.json` - Path aliases (`@/*` → `src/*`), strict mode, ES2017 target
- `postcss.config.mjs` - PostCSS plugins for Tailwind v4
- `components.json` - shadcn/ui registry mapping component names to files

**Core Logic:**
- `src/lib/plantuml-encoder.ts` - PlantUML encoding: UTF-8 → deflate → custom Base64
- `src/app/page.tsx` - Editor UI, state management (code, zoom, loading), AceEditor integration

**Styling:**
- `src/app/globals.css` - Tailwind imports, design tokens (oklch colors, fonts, radii), layer definitions
- `src/components/ui/button.tsx` - Button component with CVA variant definitions

**Testing:**
- No test files in codebase (not yet implemented)

## Naming Conventions

**Files:**
- Components: PascalCase with `.tsx` extension (e.g., `Header.tsx`, `VideoSection.tsx`)
- Utilities: camelCase with `.ts` extension (e.g., `plantuml-encoder.ts`, `utils.ts`)
- Directories: lowercase with hyphens for multi-word (e.g., `public/images/`, standard: `src/components/`)

**Components:**
- Named exports (e.g., `export function Header()`, `export { Button, buttonVariants }`)
- No default exports (follows shadcn/ui convention)
- Functional components using React hooks

**Functions:**
- camelCase (e.g., `encodePlantUML()`, `encode64()`, `cn()`)
- Describe action/transformation (verb-first for behavior)

**Variables:**
- State: camelCase (e.g., `code`, `zoom`, `loading`)
- Constants: camelCase or UPPER_SNAKE_CASE (e.g., `DEFAULT_CODE`)
- CSS classes: Tailwind utility composition (e.g., `"flex items-center gap-4"`)

**Types:**
- No explicit types defined yet (`.gitkeep` in types directory)
- Implicit typing: React component props typed via function parameters
- Example from `button.tsx`: `ButtonPrimitive.Props & VariantProps<typeof buttonVariants>`

## Where to Add New Code

**New Feature (e.g., new editor tool):**
- Primary code: `src/app/page.tsx` (if it affects editor) or new component in `src/components/`
- Tests: Create `src/app/__tests__/` or `src/components/__tests__/` directory (not yet established)
- Utilities: Extract shared logic to `src/lib/` (e.g., new encoding variant)

**New Page/Route:**
- Implementation: Create new folder in `src/app/` (e.g., `src/app/profil/page.tsx`)
- Layout: Inherit from root `src/app/layout.tsx` automatically
- Components: Use components from `src/components/` as building blocks

**New Component/Section:**
- Implementation: Create new file in `src/components/` (e.g., `NewsletterSignup.tsx`)
- Pattern: Export named function, compose with Tailwind classes
- Example: 
  ```typescript
  export function ComponentName() {
    return (
      <section className="py-16 md:py-24">
        {/* Content */}
      </section>
    );
  }
  ```

**New UI Primitive (Button, Input, etc.):**
- Implementation: `src/components/ui/[component-name].tsx`
- Pattern: Use @base-ui/react for accessibility, CVA for variants, cn() utility for class merging
- Reference: `src/components/ui/button.tsx` as template

**Utilities/Helpers:**
- Shared functions: `src/lib/utils.ts` (if general purpose like `cn()`)
- Feature-specific: `src/lib/[feature-name].ts` (e.g., `plantuml-encoder.ts`)
- Pattern: Pure functions, no side effects, TypeScript strict mode

**Type Definitions:**
- Location: `src/types/` (currently empty)
- Pattern: Create separate file per domain (e.g., `src/types/editor.ts`, `src/types/api.ts`)
- Example structure:
  ```typescript
  export type EditorState = { code: string; zoom: number };
  ```

## Special Directories

**`.next/`:**
- Purpose: Next.js build output
- Generated: Yes (automatically by `npm run build`)
- Committed: No (listed in `.gitignore`)
- Contents: Compiled JavaScript, server chunks, static files, prerender manifest

**`node_modules/`:**
- Purpose: NPM package dependencies
- Generated: Yes (by `npm install` from `package-lock.json`)
- Committed: No (listed in `.gitignore`)
- Notable: Contains `ace-builds/`, `pako/`, shadcn/ui components, Tailwind v4

**`.planning/`:**
- Purpose: GSD planning documents (created by orchestrator)
- Generated: Yes (by planning phases)
- Committed: Yes (for team reference)
- Contains: `codebase/` with STACK.md, ARCHITECTURE.md, STRUCTURE.md, TESTING.md, CONCERNS.md

**`docs/research/`:**
- Purpose: Design research from website inspection
- Generated: Yes (by extraction scripts)
- Committed: Yes (reference for clone accuracy)
- Contains: Design token dumps, component inventories, page maps

## Import Path Conventions

**Path Aliases:**
- `@/*` resolves to `src/`
- Usage: `import { Header } from '@/components/Header'` instead of relative paths
- Configured in: `tsconfig.json` paths section

**Import Organization (Observed Pattern):**
1. React and Next.js imports
2. Third-party library imports (lucide-react, react-ace)
3. Ace editor modes/themes
4. Local imports (lib, components, types)
5. CSS imports

**Example from `src/app/page.tsx`:**
```typescript
'use client';

import React, { useState, useEffect } from 'react';
import AceEditor from 'react-ace';
import { encodePlantUML } from '@/lib/plantuml-encoder';
import { Loader2, Download, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

import 'ace-builds/src-noconflict/mode-plain_text';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/ext-language_tools';
```

---

*Structure analysis: 2026-04-24*
