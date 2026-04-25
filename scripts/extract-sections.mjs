#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

async function extractSectionDetails(url, sectionSelector, name) {
  console.log(`\n🔍 Extracting ${name}...`);
  
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle2' });
  
  // Take section screenshot
  const element = await page.$(sectionSelector);
  if (element) {
    const screenshot = await element.screenshot();
    const screenshotPath = join(projectRoot, 'docs', 'design-references', `${name}.png`);
    mkdirSync(dirname(screenshotPath), { recursive: true });
    writeFileSync(screenshotPath, screenshot);
    console.log(`  ✓ Screenshot: ${name}.png`);
  }
  
  // Extract detailed styles and content
  const details = await page.evaluate((selector) => {
    const section = document.querySelector(selector);
    if (!section) return null;
    
    const cs = getComputedStyle(section);
    const rect = section.getBoundingClientRect();
    
    // Extract all text content
    const textElements = section.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, a, button, li');
    const texts = [...textElements].map(el => ({
      tag: el.tagName.toLowerCase(),
      text: el.textContent.trim(),
      styles: {
        fontSize: getComputedStyle(el).fontSize,
        fontWeight: getComputedStyle(el).fontWeight,
        color: getComputedStyle(el).color,
        fontFamily: getComputedStyle(el).fontFamily
      }
    }));
    
    // Extract images
    const images = [...section.querySelectorAll('img')].map(img => ({
      src: img.src,
      alt: img.alt,
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height
    }));
    
    return {
      selector,
      dimensions: {
        width: Math.round(rect.width),
        height: Math.round(rect.height)
      },
      styles: {
        display: cs.display,
        position: cs.position,
        backgroundColor: cs.backgroundColor,
        backgroundImage: cs.backgroundImage,
        padding: cs.padding,
        margin: cs.margin,
        zIndex: cs.zIndex
      },
      texts,
      images,
      classes: section.className,
      childCount: section.children.length
    };
  }, sectionSelector);
  
  if (details) {
    const specPath = join(projectRoot, 'docs', 'research', 'components', `${name}.json`);
    mkdirSync(dirname(specPath), { recursive: true });
    writeFileSync(specPath, JSON.stringify(details, null, 2));
    console.log(`  ✓ Spec saved: components/${name}.json`);
  }
  
  await browser.close();
  return details;
}

async function extractAllSections(url) {
  const sections = [
    { selector: 'header', name: 'header' },
    { selector: 'section:nth-of-type(1)', name: 'hero' },
    { selector: 'section:nth-of-type(2)', name: 'content-1' },
    { selector: 'section:nth-of-type(3)', name: 'map-section' },
    { selector: 'footer', name: 'footer' }
  ];
  
  console.log('📋 Extracting all sections from:', url);
  
  for (const section of sections) {
    await extractSectionDetails(url, section.selector, section.name);
  }
  
  console.log('\n✅ All sections extracted!');
}

const url = process.argv[2] || 'https://gayabaru-desa.com/';
extractAllSections(url).catch(console.error);
