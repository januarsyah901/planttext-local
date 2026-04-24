# Codebase Concerns

**Analysis Date:** 2026-04-24

## Tech Debt

**Hardcoded localhost URLs:**
- Issue: The PlantUML server URL is hardcoded to `http://localhost:8080` in multiple places
- Files: `src/app/page.tsx` (lines 39, 140)
- Impact: Application is not portable to different environments (production, staging, development with different ports). Would require code changes to deploy.
- Fix approach: Move to environment variable (e.g., `NEXT_PUBLIC_PLANTUML_SERVER_URL`) and update references

**Mixed feature scope in page component:**
- Issue: `src/app/page.tsx` serves as both the PlantText Local application AND appears to be part of a Desa Gaya Baru website landing page based on other components
- Files: `src/app/page.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/Hero.tsx`, `src/components/DescriptionSection.tsx`
- Impact: Unclear which is the primary application. The landing page components (Header, Footer, Hero) are imported but not used in the main page. Creates confusion about project purpose.
- Fix approach: Clarify whether this is PlantText Local or Desa Gaya Baru website. Either move landing page to separate route or remove unused components.

**Unused component imports:**
- Issue: Landing page components (Header, Footer, Hero, DescriptionSection, VideoSection) are defined but not actively used in the main page layout
- Files: `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/Hero.tsx`, `src/components/DescriptionSection.tsx`, `src/components/VideoSection.tsx`
- Impact: Dead code increases maintenance burden and confuses developers about actual application structure
- Fix approach: Either remove unused components or create separate landing page route to use them

## Missing Critical Infrastructure

**No environment configuration system:**
- Issue: External dependencies (PlantUML server URL, image domains) are hardcoded
- Files: `src/app/page.tsx`, `next.config.ts`
- Impact: Cannot run application in different environments without code modifications
- Fix approach: Implement `.env.local` and environment variable validation using a schema library (e.g., Zod, Valibot)

**No error boundary or error handling:**
- Issue: Components lack error boundaries and graceful error handling for failed image loads or server unavailability
- Files: `src/app/page.tsx` (line 122-123 handles onError but silently)
- Impact: If PlantUML server is down or unreachable, user gets blank preview with no feedback
- Fix approach: Add error boundaries, user-friendly error messages, and connection retry logic

**Missing loading and error states:**
- Issue: Loading spinner shows briefly but lacks error state display or server connection feedback
- Files: `src/app/page.tsx` (lines 104-108, 128-133)
- Impact: User cannot distinguish between "rendering" and "server unreachable"
- Fix approach: Add explicit error state that displays when PlantUML server is unreachable

## Code Quality Issues

**Unused variable in build script:**
- Issue: `extractStyles` function is defined but never used
- Files: `scripts/browser-extract.mjs` (line 28)
- Impact: Dead code, linting warning (caught by ESLint)
- Fix approach: Remove unused function or implement its usage

**Placeholder links in Footer:**
- Issue: Multiple social media and contact links point to `#` with no implementation
- Files: `src/components/Footer.tsx` (lines 63, 68, 73, 78, 93, 98)
- Impact: Navigation broken, user confusion about where links go
- Fix approach: Either implement real links or remove them

**Placeholder video in VideoSection:**
- Issue: YouTube embed points to placeholder video "dQw4w9WgXcQ" (rickroll)
- Files: `src/components/VideoSection.tsx` (line 13)
- Impact: Feature is not functional, appears to be stub implementation
- Fix approach: Replace with actual video URL or remove section

## Security Considerations

**External image domains in Next.js config:**
- Issue: Remote image domains are whitelisted but validity not verified
- Files: `next.config.ts` (lines 7-16)
- Impact: If either domain is compromised, malicious content could be served. No content security policy shown.
- Recommendations: Review domain validity, add CSP headers, consider serving images locally

**No input validation for PlantUML code:**
- Issue: User-provided PlantUML code is encoded directly without validation or sanitization
- Files: `src/app/page.tsx` (lines 31), `src/lib/plantuml-encoder.ts`
- Impact: Potential for injection attacks if PlantUML server doesn't properly validate input
- Recommendations: Validate PlantUML syntax before sending to server, add input length limits

**HTTP (not HTTPS) for localhost server:**
- Issue: PlantUML server URL uses HTTP
- Files: `src/app/page.tsx` (line 39)
- Impact: On production with HTTPS, mixed content warnings would occur
- Fix approach: Use environment-based protocol selection or local Docker setup guidance

## Missing Test Coverage

**No test files found:**
- Issue: No `.test.ts`, `.spec.ts`, or test configuration files (Jest/Vitest) present
- Files: None (entire test directory missing)
- Impact: High risk of regressions during refactoring. No confidence in encoder logic (`src/lib/plantuml-encoder.ts`).
- Priority: High - especially critical for `encodePlantUML` function which is core functionality

**Critical encoding function untested:**
- Issue: PlantUML encoding function lacks unit tests
- Files: `src/lib/plantuml-encoder.ts` (entire file)
- Impact: Encoding bugs could silently corrupt diagrams. Changes risk breaking functionality.
- Priority: High - this is the heart of the application

**UI component untested:**
- Issue: Main page component with state management has no tests
- Files: `src/app/page.tsx`
- Impact: Zoom, code editing, and preview rendering logic has no verification

## Documentation Gaps

**No development guide:**
- Issue: Limited documentation on how to modify or extend the application
- Files: Only `README.md` with basic setup instructions
- Impact: Developers cannot quickly understand architecture or best practices

**No API documentation:**
- Issue: No documentation on encoding logic, state flow, or component API
- Files: `src/lib/plantuml-encoder.ts` has minimal JSDoc
- Impact: Maintenance burden, difficult to debug or extend

**Missing project purpose clarity:**
- Issue: Ambiguity about whether this is "PlantText Local" or "Desa Gaya Baru website"
- Files: Multiple component files suggest two different applications
- Impact: Confusion during onboarding and development

## Performance Concerns

**No debounce optimization:**
- Issue: PlantUML encoding triggered on every keystroke after 500ms delay
- Files: `src/app/page.tsx` (lines 29-37)
- Impact: For very long or complex diagrams, could cause excessive server requests
- Fix approach: Implement debounce or request cancellation for rapid edits

**Large bundle potential:**
- Issue: Ace editor (`ace-builds` 1.43.6) is a large dependency imported for basic text editing
- Files: `src/app/page.tsx` (lines 4, 8-11)
- Impact: Increased initial load time and bundle size
- Recommendation: Consider lighter alternative or lazy-load editor

**No image caching strategy:**
- Issue: Preview image URL changes on every edit, forcing browser to fetch new image
- Files: `src/app/page.tsx` (line 39)
- Impact: Server load increases with each keystroke, redundant network transfers
- Fix approach: Implement client-side caching or use `Next.js` Image component optimization

## Fragile Areas

**Mobile menu button non-functional:**
- Issue: Mobile menu button renders but has no onClick handler or state
- Files: `src/components/Header.tsx` (lines 75-92)
- Impact: Mobile menu cannot be toggled - UX broken on mobile
- Test coverage: None to verify functionality

**State visibility during image loading:**
- Issue: Loading spinner shown even when no image URL is available
- Files: `src/app/page.tsx` (lines 104-108, 128-133)
- Impact: User sees loading spinner in empty preview pane on app start
- Safe modification: Refactor loading state to be more granular (idle → loading → error → loaded)

## Dependency Risks

**Ace editor dependency:**
- Issue: `ace-builds` (1.43.6) is a large, browser-based editor with complex integration
- Files: `src/app/page.tsx`, `package.json`
- Risk: Complex dependency for simple text editing use case
- Migration plan: Consider lightweight alternatives like CodeMirror 6, Monaco Editor, or custom textarea with syntax highlighting

**Missing lock verification:**
- Issue: `package-lock.json` present but no verification in CI/CD
- Files: `package-lock.json`
- Risk: Potential for supply chain attacks if lock file becomes outdated
- Recommendation: Add lock file verification to CI pipeline

**Unused dependencies:**
- Issue: `shadcn` (4.1.0) listed but not imported anywhere
- Files: `package.json` (line 46)
- Impact: Adds to bundle size without being used
- Fix approach: Remove from dependencies if not needed

## Scaling Limits

**Single hardcoded PlantUML server:**
- Issue: No load balancing or fallback server support
- Files: `src/app/page.tsx` (line 39)
- Impact: If Docker container stops, entire application becomes non-functional
- Scaling path: Add server health checks, fallback endpoints, and graceful degradation

**No concurrent request throttling:**
- Issue: Multiple rapid edits could queue many requests to single PlantUML server
- Files: `src/app/page.tsx` (lines 24-37)
- Impact: Server overload potential with multiple simultaneous users
- Recommendation: Implement request queuing or debounce strategy

## Environment Issues

**Docker compose port hardcoded:**
- Issue: PlantUML server assumes port 8080 will be available
- Files: `docker-compose.yml` (line 4)
- Impact: Conflicts if port 8080 already in use; application will fail to render
- Fix approach: Make port configurable or detect and use available port

**Missing production deployment guidance:**
- Issue: No instructions for production deployment (Vercel, Docker, etc.)
- Files: Only development setup in README
- Impact: Unclear how to deploy in production safely

---

*Concerns audit: 2026-04-24*
