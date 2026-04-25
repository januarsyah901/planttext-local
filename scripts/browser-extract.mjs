#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

/**
 * Browser automation utility for website cloning
 * Usage: node scripts/browser-extract.mjs <url> <action>
 * Actions: screenshot, extract-styles, extract-assets, extract-content, full-extract
 */

async function takeScreenshot(page, viewport, filename) {
  await page.setViewport(viewport);
  await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for animations
  const screenshot = await page.screenshot({ fullPage: true });
  const path = join(projectRoot, 'docs', 'design-references', filename);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, screenshot);
  console.log(`✓ Screenshot saved: ${filename}`);
  return path;
}

async function extractStyles(page, selector) {
  const styles = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return { error: `Element not found: ${sel}` };
    
    const props = [
      'fontSize', 'fontWeight', 'fontFamily', 'lineHeight', 'letterSpacing', 'color',
      'textTransform', 'textDecoration', 'backgroundColor', 'background',
      'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
      'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
      'width', 'height', 'maxWidth', 'minWidth', 'maxHeight', 'minHeight',
      'display', 'flexDirection', 'justifyContent', 'alignItems', 'gap',
      'gridTemplateColumns', 'gridTemplateRows',
      'borderRadius', 'border', 'borderTop', 'borderBottom', 'borderLeft', 'borderRight',
      'boxShadow', 'overflow', 'overflowX', 'overflowY',
      'position', 'top', 'right', 'bottom', 'left', 'zIndex',
      'opacity', 'transform', 'transition', 'cursor',
      'objectFit', 'objectPosition', 'mixBlendMode', 'filter', 'backdropFilter',
      'whiteSpace', 'textOverflow', 'WebkitLineClamp'
    ];
    
    function extractStyles(element) {
      const cs = getComputedStyle(element);
      const styles = {};
      props.forEach(p => {
        const v = cs[p];
        if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)') {
          styles[p] = v;
        }
      });
      return styles;
    }
    
    function walk(element, depth) {
      if (depth > 4) return null;
      const children = [...element.children];
      return {
        tag: element.tagName.toLowerCase(),
        classes: element.className?.toString().split(' ').slice(0, 5).join(' '),
        text: element.childNodes.length === 1 && element.childNodes[0].nodeType === 3 
          ? element.textContent.trim().slice(0, 200) 
          : null,
        styles: extractStyles(element),
        images: element.tagName === 'IMG' ? {
          src: element.src,
          alt: element.alt,
          naturalWidth: element.naturalWidth,
          naturalHeight: element.naturalHeight
        } : null,
        childCount: children.length,
        children: children.slice(0, 20).map(c => walk(c, depth + 1)).filter(Boolean)
      };
    }
    
    return walk(el, 0);
  }, selector);
  
  return styles;
}

async function extractAllAssets(page) {
  const assets = await page.evaluate(() => {
    return {
      images: [...document.querySelectorAll('img')].map(img => ({
        src: img.src || img.currentSrc,
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
        parentClasses: img.parentElement?.className,
        siblings: img.parentElement ? [...img.parentElement.querySelectorAll('img')].length : 0,
        position: getComputedStyle(img).position,
        zIndex: getComputedStyle(img).zIndex
      })),
      videos: [...document.querySelectorAll('video')].map(v => ({
        src: v.src || v.querySelector('source')?.src,
        poster: v.poster,
        autoplay: v.autoplay,
        loop: v.loop,
        muted: v.muted
      })),
      backgroundImages: [...document.querySelectorAll('*')].filter(el => {
        const bg = getComputedStyle(el).backgroundImage;
        return bg && bg !== 'none';
      }).map(el => ({
        url: getComputedStyle(el).backgroundImage,
        element: el.tagName + '.' + el.className?.split(' ')[0]
      })),
      svgCount: document.querySelectorAll('svg').length,
      fonts: [...new Set([...document.querySelectorAll('*')].slice(0, 200).map(el => getComputedStyle(el).fontFamily))],
      favicons: [...document.querySelectorAll('link[rel*="icon"]')].map(l => ({
        href: l.href,
        sizes: l.sizes?.toString()
      }))
    };
  });
  
  return assets;
}

async function fullExtraction(url) {
  console.log(`\n🌐 Starting extraction for: ${url}\n`);
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
  
  console.log('📸 Taking screenshots...');
  await takeScreenshot(page, { width: 1440, height: 900 }, 'desktop-full.png');
  await takeScreenshot(page, { width: 768, height: 1024 }, 'tablet-full.png');
  await takeScreenshot(page, { width: 390, height: 844 }, 'mobile-full.png');
  
  console.log('\n📦 Extracting assets...');
  const assets = await extractAllAssets(page);
  const assetsPath = join(projectRoot, 'docs', 'research', 'assets.json');
  mkdirSync(dirname(assetsPath), { recursive: true });
  writeFileSync(assetsPath, JSON.stringify(assets, null, 2));
  console.log(`✓ Assets data saved: docs/research/assets.json`);
  console.log(`  - Images: ${assets.images.length}`);
  console.log(`  - Videos: ${assets.videos.length}`);
  console.log(`  - Background images: ${assets.backgroundImages.length}`);
  console.log(`  - SVGs: ${assets.svgCount}`);
  console.log(`  - Fonts: ${assets.fonts.length}`);
  
  console.log('\n🎨 Extracting page structure...');
  const structure = await page.evaluate(() => {
    const sections = [];
    const mainSections = document.querySelectorAll('section, header, footer, main, [class*="section"], [id*="section"]');
    
    mainSections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      sections.push({
        index,
        tag: section.tagName.toLowerCase(),
        classes: section.className?.toString().split(' ').slice(0, 3).join(' '),
        id: section.id,
        height: Math.round(rect.height),
        position: getComputedStyle(section).position,
        zIndex: getComputedStyle(section).zIndex,
        backgroundColor: getComputedStyle(section).backgroundColor,
        hasBackgroundImage: getComputedStyle(section).backgroundImage !== 'none'
      });
    });
    
    return sections;
  });
  
  const structurePath = join(projectRoot, 'docs', 'research', 'page-structure.json');
  writeFileSync(structurePath, JSON.stringify(structure, null, 2));
  console.log(`✓ Page structure saved: docs/research/page-structure.json`);
  console.log(`  - Sections found: ${structure.length}`);
  
  await browser.close();
  console.log('\n✅ Extraction complete!\n');
}

// Main execution
const args = process.argv.slice(2);
const url = args[0];
const action = args[1] || 'full-extract';

if (!url) {
  console.error('Usage: node scripts/browser-extract.mjs <url> [action]');
  console.error('Actions: screenshot, extract-assets, full-extract (default)');
  process.exit(1);
}

try {
  switch (action) {
    case 'full-extract':
      await fullExtraction(url);
      break;
    default:
      console.error(`Unknown action: ${action}`);
      process.exit(1);
  }
} catch (error) {
  console.error('❌ Error:', error.message);
  process.exit(1);
}
