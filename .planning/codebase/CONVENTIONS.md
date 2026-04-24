# Coding Conventions

**Analysis Date:** 2026-04-24

## Language & TypeScript Configuration

**Language:** TypeScript 5 (strict mode)

**Target:** ES2017

**Key tsconfig.json Settings:**
- `strict: true` - All strict type-checking options enabled
- `noEmit: true` - TypeScript compiles but doesn't emit files (Next.js handles output)
- `esModuleInterop: true` - CommonJS and ES modules interoperability
- `jsx: "react-jsx"` - Modern React JSX transform (no React import needed in JSX files)
- `moduleResolution: "bundler"` - Uses bundler resolution for module imports

**Path Aliases:**
- `@/*` maps to `./src/*` for absolute imports
- All imports in components use `@/` prefix: `import { cn } from "@/lib/utils"`

## Naming Patterns

**Files:**
- **Components:** PascalCase (e.g., `Header.tsx`, `Footer.tsx`, `Hero.tsx`, `Button.tsx`)
- **Utilities/Libraries:** camelCase (e.g., `utils.ts`, `plantuml-encoder.ts`)
- **Configuration:** lowercase with hyphens (e.g., `eslint.config.mjs`, `postcss.config.mjs`)
- **Route files:** lowercase (e.g., `page.tsx`, `layout.tsx`)

**Functions:**
- **Components:** PascalCase, exported as named exports
  - Example: `export function Header() { ... }` in `src/components/Header.tsx`
  - Example: `export function Button() { ... }` in `src/components/ui/button.tsx`
- **Utility functions:** camelCase, exported as named exports
  - Example: `export function cn(...inputs: ClassValue[])` in `src/lib/utils.ts`
  - Example: `export function encodePlantUML(text: string)` in `src/lib/plantuml-encoder.ts`
- **Helper functions:** camelCase with clear verb prefixes
  - Example: `encode64()`, `append3bytes()`, `encode6bit()` in `plantuml-encoder.ts`

**Variables:**
- **State variables:** camelCase
  - Example: `const [code, setCode] = useState(DEFAULT_CODE)` in `page.tsx`
  - Example: `const [zoom, setZoom] = useState(100)` in `page.tsx`
- **Constants:** UPPER_SNAKE_CASE when global/exported
  - Example: `const DEFAULT_CODE = \`@startuml...\`` in `page.tsx`
- **React hooks:** camelCase prefixed with `use`
  - Example: `useState()`, `useEffect()`, `useCallback()`

**Types & Interfaces:**
- **React component props:** PascalCase suffixed with `Props`
  - Example: `ButtonPrimitive.Props & VariantProps<typeof buttonVariants>` in `button.tsx`
- **Type/Interface names:** PascalCase
  - Example: `type ClassValue` from clsx library
  - Example: `type VariantProps<typeof buttonVariants>` from CVA

## Component Patterns

**React Components:**
- **Functional components only** - No class components
- **Named exports preferred** for components:
  ```typescript
  export function Header() { ... }
  export function Button() { ... }
  ```
- **Use client directive:** Added when needed for interactivity
  - Example: `'use client';` at top of `src/app/page.tsx`
- **Props typing:** Use inline type annotations where possible
  ```typescript
  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) { ... }
  ```

**Component Structure:**
1. Imports (React, Next.js, utilities, icons)
2. Component definition
3. JSX return statement
4. Export statement (for named exports)

**Next.js App Router:**
- `page.tsx` - Route components (can be `default export` or `export default function`)
- `layout.tsx` - Shared layouts
- Server Components by default (use `'use client'` to enable client interactivity)

## Styling & CSS

**Tailwind CSS v4:**
- **CSS-in-JS via className:** All styling via Tailwind utility classes
  ```typescript
  <header className="bg-gradient-to-r from-cyan-400 via-sky-600 via-15% to-sky-800 text-white shadow-lg sticky top-0 z-50 backdrop-blur-sm">
  ```
- **No inline styles** unless absolutely necessary (rare)
- **Responsive design:** Mobile-first breakpoints
  - `md:` prefix for medium screens and above
  - Example: `<nav className="hidden md:block">` in `Header.tsx`
- **Custom theme variables:** Defined in `src/app/globals.css` using CSS custom properties
  - `--font-hind`, `--font-montserrat`, `--background`, `--foreground`, etc.
- **Tailwind merge pattern:** Use `cn()` utility to merge conflicting classes
  ```typescript
  className={cn(buttonVariants({ variant, size, className }))}
  ```

**Global CSS:**
- **Location:** `src/app/globals.css`
- **Imports:** `@import "tailwindcss"` with theme overrides
- **Design tokens:** Defined using CSS custom properties linked to Tailwind theme

## Import Organization

**Order (as observed in codebase):**
1. React imports: `import React, { useState, useEffect } from 'react'`
2. Next.js imports: `import Image from 'next/image'`, `import Link from 'next/link'`
3. Third-party libraries: `import AceEditor from 'react-ace'`, `import pako from 'pako'`
4. Icon imports: `import { Loader2, Download, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react'`
5. Local utilities/components: `import { encodePlantUML } from '@/lib/plantuml-encoder'`
6. Local components: `import { cn } from "@/lib/utils"`
7. Asset imports: `import 'ace-builds/src-noconflict/mode-plain_text'`

**Path Aliases Used:**
- `@/lib/*` - Utility functions and helpers
- `@/components/*` - React components
- `@/components/ui/*` - UI primitives (shadcn/ui derived)

## Linting & Formatting

**ESLint Configuration:**
- **Config file:** `eslint.config.mjs` (ESLint 9+ flat config format)
- **Extends:** `eslint-config-next` core-web-vitals and TypeScript rules
- **Rules:**
  - Uses Next.js recommended rules (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`)
  - Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`
  
**Run ESLint:**
```bash
npm run lint          # Run ESLint check
```

**Prettier Integration:**
- **Config:** No separate `.prettierrc` file (using ESLint defaults)
- **Format:** Assumed via Editor integration or Next.js defaults
- **Indentation:** 2 spaces (observed in all files)

## Special Patterns

**Ace Editor Integration:**
- Mode and theme imports required for browser build compatibility
  ```typescript
  import 'ace-builds/src-noconflict/mode-plain_text';
  import 'ace-builds/src-noconflict/theme-monokai';
  import 'ace-builds/src-noconflict/ext-language_tools';
  ```
- Editor wrapped in `<script>` safe context via dynamic imports

**Image Optimization:**
- Use Next.js `Image` component for static/remote images
  ```typescript
  import Image from 'next/image';
  <Image src="/images/kabBusel.svg" alt="..." width={48} height={48} />
  ```
- Remote patterns configured in `next.config.ts`

**SVG Icons:**
- Use Lucide React for icon library
  ```typescript
  import { Loader2, Download, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';
  <Download size={16} />
  ```
- Inline SVG for custom icons (as fallback in components)

**ESLint Disable Comments:**
- Used sparingly for justified exceptions
  - Example: `{/* eslint-disable-next-line @next/next/no-img-element */}` in `page.tsx` for unoptimized images where necessary

## Code Comments

**Comment Style:**
- JSDoc format for functions:
  ```typescript
  /**
   * PlantUML encoding logic:
   * 1. UTF-8 encode
   * 2. Deflate compression
   * 3. Custom Base64 encoding
   */
  ```
- Inline comments for complex logic (minimal use)
- Section comments for component sections:
  ```typescript
  {/* Toolbar */}
  <header>...</header>
  
  {/* Main Content */}
  <main>...</main>
  ```

## Indentation & Formatting

**Indentation:** 2 spaces throughout (no tabs)

**Line Length:** Reasonable limits (lines rarely exceed 120 characters in template strings)

**Braces:** Opening brace on same line (1TBS style)
```typescript
export function Header() {
  return (
    <header>
  );
}
```

## Known Conventions NOT in Use

- No class components
- No PropTypes (using TypeScript instead)
- No separate test files (no test framework configured)
- No `.env` configuration pattern (using Next.js defaults)
- No barrel exports from components (each component exported directly)

---

*Convention analysis: 2026-04-24*
