# Architecture

**Analysis Date:** 2026-04-24

## Pattern Overview

**Overall:** Component-Based Web Application with Server/Client Hybrid Rendering

**Key Characteristics:**
- Next.js 16 App Router (hybrid rendering with `'use client'` boundary)
- Composable React components with shadcn/ui primitives
- Utility-first CSS approach (Tailwind v4)
- Monolithic single-page application with marketing and editor functionality
- Two distinct application modes:
  1. Marketing/informational site (statically rendered)
  2. Interactive PlantUML editor (client-side editor with live preview)

## Layers

**Page Layer (Next.js App Router):**
- Purpose: Route handling and layout definitions
- Location: `src/app/`
- Contains: Page components (`page.tsx`), layout wrappers (`layout.tsx`), global styles (`globals.css`)
- Depends on: React, Next.js runtime, component library
- Used by: Browser client, Next.js runtime

**Component Layer (Presentation):**
- Purpose: Reusable UI elements and page sections
- Location: `src/components/`
- Contains: 
  - Semantic page sections (`Header.tsx`, `Hero.tsx`, `Footer.tsx`, `DescriptionSection.tsx`, `VideoSection.tsx`)
  - UI primitives (`ui/button.tsx` from shadcn/ui)
  - Feature components (page.tsx contains inline PlantUML editor logic)
- Depends on: `@/lib/utils`, Next.js Image/Link, lucide-react icons, React
- Used by: Page layer, nested components

**Library/Utilities Layer:**
- Purpose: Shared logic and helper functions
- Location: `src/lib/`
- Contains:
  - `plantuml-encoder.ts` - PlantUML text compression and encoding
  - `utils.ts` - CSS class merging utility (`cn()` from shadcn)
- Depends on: `pako` (compression library), `clsx`, `tailwind-merge`
- Used by: Components (for encoding) and all styled components (for className merging)

**Type System Layer:**
- Purpose: TypeScript definitions and interfaces
- Location: `src/types/`
- Contains: Placeholder directory (not yet populated)
- Depends on: Nothing currently
- Used by: Potential future type imports

**Hooks Layer:**
- Purpose: Custom React hooks and stateful logic
- Location: `src/hooks/`
- Contains: Placeholder directory (not yet populated)
- Depends on: Nothing currently
- Used by: Potential future hook consumers

## Data Flow

**PlantUML Editor Flow:**

1. User types in AceEditor component
2. `onChange` handler updates code state in `src/app/page.tsx`
3. 500ms debounce timer resets on each keystroke
4. `encodePlantUML()` encodes plaintext to compressed format via `pako.deflateRaw()`
5. Custom Base64 encoding produces URL-safe string
6. Image URL constructed: `http://localhost:8080/svg/{encoded}`
7. `<img>` element fetches from local PlantUML server
8. Preview pane scales image based on zoom state
9. `onLoad`/`onError` handlers toggle loading indicator

**Marketing Site Flow:**

1. Root layout applies global styles and font configuration
2. Page component conditionally renders either:
   - PlantUML editor (on client at `/` route) when 'use client' executes
   - Marketing sections (otherwise)
3. All sections compose into full page layout
4. Tailwind utilities applied for responsive design (mobile-first)

**State Management:**
- All state contained in component instances (React `useState`)
- No external state management (Redux, Zustand, etc.)
- Per-component side effects via `useEffect` hooks
- Zoom level, editor code, loading status stored locally

## Key Abstractions

**Component Composition:**
- Purpose: Modular page sections for content reusability
- Examples: `Header.tsx`, `Footer.tsx`, `Hero.tsx`, `DescriptionSection.tsx`, `VideoSection.tsx`
- Pattern: Pure functional components receiving no props, internally composed styling via Tailwind classes

**Utility Functions:**
- Purpose: Shared formatting and encoding logic
- Examples: `cn()` for className merging, `encodePlantUML()` for diagram encoding
- Pattern: Pure functions with no side effects

**UI Component System:**
- Purpose: Accessible, composable button primitives
- Examples: `Button` component with variants (default, outline, secondary, ghost, destructive, link) and sizes (xs, sm, default, lg, icon variants)
- Pattern: CVA (class-variance-authority) for variant management, @base-ui/react for accessible primitives

**Editor Integration:**
- Purpose: Rich text editing with PlantUML support
- Examples: AceEditor with Monokai theme, plain_text mode, language tools
- Pattern: Third-party component (react-ace) wrapping Ace editor, with custom handlers

## Entry Points

**HTML Root:**
- Location: `src/app/layout.tsx`
- Triggers: Server-side on every request
- Responsibilities: 
  - Sets document metadata (title, description)
  - Applies global font variables (Hind, Montserrat)
  - Injects HTML lang attribute
  - Provides `<body>` container for client content

**Client Application:**
- Location: `src/app/page.tsx`
- Triggers: Client-side after hydration (marked with `'use client'`)
- Responsibilities:
  - Hosts PlantUML editor UI with split-pane layout
  - Manages editor state (code, encoded output, zoom, loading)
  - Handles keyboard/mouse input for toolbar buttons
  - Fetches diagram SVG from local PlantUML server

**Static Assets:**
- Location: `public/` directory
- Images: `public/images/kabBusel.svg` (logo)
- SEO metadata: `public/seo/` (favicon, manifest, OG images)
- Videos: `public/videos/` (placeholder)

## Error Handling

**Strategy:** Defensive UI with fallback states

**Patterns:**
- Image loading errors trigger loading indicator toggle (`onError` callback)
- Missing or invalid PlantUML code produces broken image in preview
- No explicit error boundary component; relies on browser's default error handling
- Zoom bounds clamped: 20% to 300% via `Math.max()` and `Math.min()`
- Debounced encoding prevents rapid re-renders on keystroke

## Cross-Cutting Concerns

**Logging:** 
- No structured logging framework
- Browser console available for debugging via browser DevTools
- No server-side logging configured

**Validation:**
- No form validation (editor accepts any text)
- Image URL construction assumes valid encoded string output
- PlantUML server expected to handle invalid diagrams gracefully

**Authentication:**
- Not applicable; no user system or protected routes
- Single public application accessible to all visitors

**Styling:**
- Global CSS via Tailwind v4 (`@import "tailwindcss"`)
- Design tokens defined in `globals.css` using oklch() color space
- All component styling via utility classes (no CSS modules or styled-components)
- Responsive breakpoints: mobile-first approach with `md:` breakpoints for tablet/desktop

---

*Architecture analysis: 2026-04-24*
