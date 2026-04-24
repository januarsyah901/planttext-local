# Testing Patterns

**Analysis Date:** 2026-04-24

## Test Framework Status

**Framework:** Not Configured

**Current State:**
- No test framework installed (Jest, Vitest, etc.)
- No test runner configured
- No test files present in `src/` directory
- Test utilities not included in `devDependencies`

**Dependencies Available:**
- `puppeteer` (v24.40.0) - Browser automation, used for scripting/extraction only, not testing

## Testing Infrastructure

**Run Commands:**
```bash
npm run lint              # Currently only linting is available, no test runner
```

**CI/CD Testing:**
- No CI/CD pipeline configured for testing
- `.github/` directory exists but testing workflows not configured

## Test Organization (Not Yet Implemented)

**Recommended Structure for Future Implementation:**
- **Co-located tests:** Place `*.test.ts` and `*.spec.ts` files alongside source files
- **Example pattern (not currently in use):**
  ```
  src/
    ├── components/
    │   ├── Header.tsx
    │   └── Header.test.tsx
    ├── lib/
    │   ├── utils.ts
    │   └── utils.test.ts
    └── app/
        └── page.test.tsx
  ```

## Testing Approach (If to be Implemented)

**Recommended Framework:** Vitest
- Reason: Works well with Next.js 16, TypeScript, and Vite-compatible builds
- Alternative: Jest with `jest-environment-jsdom` for component testing

**Testing Levels:**

**Unit Tests:** Not Currently Implemented
- Recommended for: Utility functions in `src/lib/`
  - `src/lib/plantuml-encoder.ts` - Encoding logic
  - `src/lib/utils.ts` - `cn()` utility function

**Component Tests:** Not Currently Implemented
- Recommended framework: React Testing Library or Vitest + React
- Scope: Components in `src/components/`
  - Interactive elements: `Header.tsx`, `page.tsx` (form inputs, buttons)
  - Static components: `Hero.tsx`, `Footer.tsx`, `DescriptionSection.tsx`

**Integration Tests:** Not Currently Implemented
- Would test: Page layouts combining multiple components
- Focus: `src/app/layout.tsx`, `src/app/page.tsx`

**E2E Tests:** Not Currently Implemented
- Tools: Playwright or Cypress
- Scope: PlantUML editor workflow (code input → diagram preview → export)

## Mocking Patterns (If to be Implemented)

**Recommended Approach:**
- Mock Next.js `Image` and `Link` components in tests
- Mock Lucide React icons if needed
- Mock Ace Editor for testing editor interactions
- Don't mock: Utility functions (test real behavior)

**Example Mock Pattern (Future Reference):**
```typescript
vi.mock('next/image', () => ({
  default: ({ src, alt }: any) => <img src={src} alt={alt} />
}));

vi.mock('lucide-react', () => ({
  Download: () => <span>Download Icon</span>
}));
```

## Test Data & Fixtures (If to be Implemented)

**Suggested Fixture Locations:**
- `src/__tests__/fixtures/` - Test data and mocks
- `src/__tests__/mocks/` - Mock implementations

**Example PlantUML Test Data (Not Currently Used):**
```typescript
export const SIMPLE_DIAGRAM = `@startuml
Alice -> Bob: Hello
@enduml`;

export const COMPLEX_DIAGRAM = `@startuml
title Sequence Diagram
Alice -> Bob: Authentication Request
Bob --> Alice: Authentication Response
@enduml`;
```

## Coverage Requirements

**Currently:** Not enforced

**Recommended for Future:**
- Minimum: 70% coverage for utility functions
- Medium: 50% coverage for components
- Focus areas:
  - `src/lib/plantuml-encoder.ts` - High priority (core logic)
  - `src/app/page.tsx` - High priority (main UI)
  - `src/components/` - Medium priority (presentational)

**View Coverage (Future):**
```bash
npm test -- --coverage          # Vitest
# or
npm test -- --coverage          # Jest
```

## Linting as Primary Quality Check

**Current Implementation:**
- ESLint with Next.js rules is the primary code quality tool
- Configuration: `eslint.config.mjs`

**Run Linting:**
```bash
npm run lint              # Check for linting errors
```

**ESLint Rules in Effect:**
- Next.js core-web-vitals rules
- TypeScript strict type checking via ESLint
- Image optimization rules (for `next/image`)
- React best practices

**No Automated Format Enforcement:**
- No Prettier integration configured
- Relies on editor auto-formatting or manual consistency

## Browser Automation for Testing (Available)

**Tool:** Puppeteer (v24.40.0)

**Current Use:**
- Browser automation scripts in `scripts/` directory
- NOT used for automated testing
- Used for: Screenshot extraction, asset downloading, design token extraction

**Potential Future Use:**
- Could implement E2E tests via Puppeteer for:
  - PlantUML diagram rendering
  - Editor interactions
  - Export functionality

**Available Scripts (For Reference):**
- `scripts/browser-extract.mjs` - Screenshot and element extraction
- `scripts/extract-all-pages.mjs` - Multi-page extraction
- `scripts/extract-sections.mjs` - Component extraction
- `scripts/download-assets.mjs` - Asset downloading
- `scripts/extract-design-tokens.mjs` - Design token extraction

## Next.js Specific Testing Considerations

**App Router Testing (If Implemented):**
- Server components (`page.tsx`, `layout.tsx`) harder to test in isolation
- Solution: Test via integration tests or E2E tests
- Alternative: Extract logic into separate utility functions

**Client Components:**
- Components marked `'use client'` can be tested with React Testing Library
- Example: `src/app/page.tsx` (client component with state)

## Type Safety Testing

**TypeScript as Runtime Check:**
- Type checking provides compile-time safety
- Command: `tsc --noEmit` (run by Next.js dev server)
- No separate type-checking test framework needed

**Current Setup:**
- `tsconfig.json` with `strict: true` enables all strict checks
- ESLint enforces TypeScript rules via `eslint-config-next/typescript`

## Performance Testing (Not Configured)

**Opportunities for Future:**
- Next.js Web Vitals measurement
- Lighthouse integration
- Bundle size monitoring

## Testing Gaps & Recommendations

**Critical Gaps:**
1. **No unit tests** - Core logic (`plantuml-encoder.ts`) untested
2. **No component tests** - UI components untested
3. **No integration tests** - Page layouts untested
4. **No E2E tests** - User workflows untested

**Priority for Implementation:**
1. Add Jest or Vitest runner
2. Write unit tests for `src/lib/plantuml-encoder.ts` (highest value)
3. Add component tests for `src/app/page.tsx` (interactive editor)
4. Add E2E test for full diagram workflow

**Recommended First Test to Write:**
```typescript
// src/lib/plantuml-encoder.test.ts
import { encodePlantUML } from './plantuml-encoder';

describe('encodePlantUML', () => {
  it('should encode a simple PlantUML string', () => {
    const input = '@startuml\nAlice -> Bob: Hello\n@enduml';
    const result = encodePlantUML(input);
    expect(result).toBeDefined();
    expect(typeof result).toBe('string');
  });
});
```

## Development Environment

**Current Setup:**
- Next.js dev server: `npm run dev`
- No test watcher mode
- Manual testing via browser required

**Build Verification:**
```bash
npm run build              # Validates TypeScript and Next.js build
npm run lint               # Validates code style
npm start                  # Starts production server
```

---

*Testing analysis: 2026-04-24*

**Summary:** This codebase prioritizes development velocity and UI fidelity over automated testing. Testing infrastructure is not currently implemented. To add testing, begin with installing a test framework (recommended: Vitest) and writing unit tests for core utility functions before moving to component and E2E testing.
