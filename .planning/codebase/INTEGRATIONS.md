# External Integrations

**Analysis Date:** 2026-04-24

## APIs & External Services

**PlantUML Rendering Engine:**
- PlantUML Server (via Docker) - Diagram rendering and SVG generation
  - Service: `plantuml/plantuml-server:tomcat` (Docker image)
  - Connection: `http://localhost:8080`
  - Usage: Client sends encoded PlantUML code to server, receives SVG diagrams
  - Protocol: HTTP requests to `/svg/{encoded}` endpoint

**Google Fonts:**
- Hind font family - `@/app/layout.tsx` line 6
  - Served via: `next/font/google`
  - Weights: 400, 500, 600, 700
  - Subset: Latin

- Montserrat font family - `@/app/layout.tsx` line 11
  - Served via: `next/font/google`
  - Weights: 400, 500, 600, 700
  - Subset: Latin
  - Note: Pre-optimized by Next.js, fonts are self-hosted

## Data Storage

**Databases:**
- Not applicable - This is a client-side diagram editor with no persistent backend storage

**File Storage:**
- Local filesystem only - SVG export capability but no cloud storage integration
- Browser local storage may be used for editor state (via client-side code)

**Caching:**
- Standard HTTP caching via browser (PlantUML server responses)
- No explicit cache layer configured

## Authentication & Identity

**Auth Provider:**
- Not applicable - No user authentication system
- Application is public/anonymous access only

## Monitoring & Observability

**Error Tracking:**
- Not detected - No error tracking service integrated

**Logs:**
- Browser console only (development debugging)
- No server-side logging infrastructure

## External Data Sources

**Image/Media Hosting:**
- Strapi CMS images - `beautiful-friend-e3b66d0581.media.strapiapp.com`
  - Configured in `next.config.ts` line 8
  - Remote pattern: `https://beautiful-friend-e3b66d0581.media.strapiapp.com/**`
  - Used for: Hero section background images and content images

- External domain - `gayabaru-desa.com`
  - Configured in `next.config.ts` line 14
  - Remote pattern: `https://gayabaru-desa.com/**`
  - Purpose: Hosting external site content/images (appears to be cloned website assets)

## CI/CD & Deployment

**Hosting:**
- Vercel (primary deployment target - Next.js native)
- Docker Compose (local development and PlantUML server)

**CI Pipeline:**
- Not detected - No GitHub Actions or CI/CD configuration found

**Local Development Environment:**
- Docker Compose for orchestrating PlantUML server
- `docker-compose.yml` defines single service: `plantuml-server`
- Commands: `npm install`, `npm run dev`, `npm run build`

## Environment Configuration

**Required Services:**
- PlantUML Server running on `http://localhost:8080` (essential for diagram rendering)

**No Environment Variables Detected:**
- Application uses hardcoded URLs for external services
- No `.env` file found in project root
- Configuration embedded in code:
  - PlantUML endpoint: hardcoded to `http://localhost:8080` in `src/app/page.tsx` line 39
  - External image domains: configured in `next.config.ts`

## Webhooks & Callbacks

**Incoming:**
- Not applicable - No webhook receivers

**Outgoing:**
- Not applicable - No webhook senders

## Local Development Requirements

**Services to run locally:**
```bash
# 1. Start PlantUML rendering server
docker compose up -d

# 2. Install and start frontend dev server
npm install
npm run dev
```

**Ports used:**
- `3000` - Next.js dev server / web UI
- `8080` - PlantUML Server

## API Integrations Summary

| Service | Type | Location | Authentication | Protocol |
|---------|------|----------|-----------------|----------|
| PlantUML Server | Diagram rendering | localhost:8080 | None | HTTP |
| Google Fonts API | Typography | `@/app/layout.tsx` | None (public) | HTTPS |
| Strapi CMS | Media hosting | strapiapp.com | None (CDN) | HTTPS |
| gayabaru-desa.com | Media hosting | External domain | None (public) | HTTPS |

---

*Integration audit: 2026-04-24*
