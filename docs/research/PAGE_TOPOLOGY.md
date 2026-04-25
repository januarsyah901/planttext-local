# Page Topology - https://gayabaru-desa.com/

## Overview
Website desa dengan 8 sections utama, menggunakan Tailwind CSS dengan color scheme sky/cyan gradient.

## Page Structure (Top to Bottom)

### 1. Header (Sticky Navigation)
- **Tag:** `<header>`
- **Classes:** `bg-gradient-to-r from-cyan-400 via-sky-600`
- **Height:** 80px
- **Position:** `sticky` with `z-index: 50`
- **Interaction Model:** Sticky overlay - stays at top on scroll
- **Features:** 
  - Logo Kabupaten Buton Selatan (SVG)
  - Navigation menu
  - Gradient background (cyan-400 to sky-600)

### 2. Hero Section
- **Tag:** `<section>`
- **Classes:** `relative h-[60vh] md:h-[90vh]`
- **Height:** 506px (responsive: 60vh mobile, 90vh desktop)
- **Position:** `relative`
- **Interaction Model:** Static with background image
- **Features:**
  - Full-viewport hero with background image
  - Responsive height (60vh mobile, 90vh desktop)
  - Likely contains hero text/CTA

### 3. Content Section 1
- **Tag:** `<section>`
- **Classes:** `my-16 md:my-24`
- **Height:** 829px
- **Background:** Transparent
- **Interaction Model:** Static content section
- **Features:**
  - Vertical spacing (margin-y)
  - Responsive margins (16 mobile, 24 desktop)

### 4. Map/Info Section
- **Tag:** `<section>`
- **Classes:** `py-16 md:py-20 bg-sky-50`
- **Height:** 418px
- **Background:** `oklch(0.977 0.013 236.62)` (sky-50)
- **Interaction Model:** Static with embedded map
- **Features:**
  - Contains OpenStreetMap (Leaflet.js)
  - Light sky background
  - Padding vertical responsive

### 5. Info Section 2
- **Tag:** `<section>`
- **Classes:** `py-16 md:py-20 bg-sky-50`
- **Height:** 512px
- **Background:** `oklch(0.977 0.013 236.62)` (sky-50)
- **Interaction Model:** Static content

### 6. Info Section 3
- **Tag:** `<section>`
- **Classes:** `py-16 md:py-20 bg-sky-50`
- **Height:** 573px
- **Background:** `oklch(0.977 0.013 236.62)` (sky-50)
- **Interaction Model:** Static content

### 7. Footer
- **Tag:** `<footer>`
- **Classes:** `bg-sky-900 text-slate-300`
- **Height:** 768px
- **Background:** `oklch(0.391 0.09 240.876)` (sky-900)
- **Text Color:** slate-300
- **Interaction Model:** Static footer
- **Features:**
  - Dark blue background
  - Light text
  - Likely multi-column layout

## Overall Layout Structure

```
┌─────────────────────────────────────┐
│ Header (sticky, z-50)               │ 80px
├─────────────────────────────────────┤
│                                     │
│ Hero Section (60vh/90vh)            │ ~506px
│ [Background Image]                  │
│                                     │
├─────────────────────────────────────┤
│ Content Section 1                   │ 829px
│ (white bg)                          │
├─────────────────────────────────────┤
│ Map Section (sky-50 bg)             │ 418px
├─────────────────────────────────────┤
│ Info Section 2 (sky-50 bg)          │ 512px
├─────────────────────────────────────┤
│ Info Section 3 (sky-50 bg)          │ 573px
├─────────────────────────────────────┤
│ Footer (sky-900 bg)                 │ 768px
│ Multi-column layout                 │
└─────────────────────────────────────┘
```

## Key Assets Identified

### Images
- **Logo:** `kabBusel.svg` (699x720) - Logo Kabupaten Buton Selatan
- **Map Tiles:** OpenStreetMap tiles (Leaflet.js integration)
- **Total Images:** 66 (mostly map tiles)

### SVGs
- **Count:** 13 inline SVGs
- Icons and decorative elements

### Fonts
- **Font Families:** 5 unique fonts detected
- Need to extract exact font-family values

### Colors (Primary Palette)
- **Primary Gradient:** cyan-400 → sky-600
- **Background Light:** sky-50 `oklch(0.977 0.013 236.62)`
- **Background Dark:** sky-900 `oklch(0.391 0.09 240.876)`
- **Text Light:** slate-300

## Z-Index Layers
1. **Header (z-50):** Sticky navigation - always on top
2. **Main Content (z-auto):** Standard flow
3. **Footer (z-auto):** Bottom layer

## Responsive Breakpoints
- **Mobile:** 390px
- **Tablet:** 768px (md: breakpoint)
- **Desktop:** 1440px

## Dependencies Detected
- **Leaflet.js** - Interactive map library
- **Tailwind CSS** - Utility-first CSS
- **Next.js** - Already scaffolded

## Build Order (Recommended)
1. ✅ Foundation (fonts, colors, globals)
2. Header Component (high visibility, sticky)
3. Hero Section (first impression)
4. Content sections (can be built in parallel)
5. Footer
6. Page assembly with proper z-index layering
