#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

async function extractPage(url, pageName) {
  console.log(`\n🔍 Extracting: ${pageName} (${url})`);
  
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  try {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    
    // Wait a bit for any lazy-loaded content
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Take screenshots at different viewports
    console.log('  📸 Taking screenshots...');
    const screenshot = await page.screenshot({ fullPage: true });
    const screenshotPath = join(projectRoot, 'docs', 'design-references', `${pageName}-full.png`);
    mkdirSync(dirname(screenshotPath), { recursive: true });
    writeFileSync(screenshotPath, screenshot);
    
    // Extract page structure
    console.log('  🎨 Extracting structure...');
    const pageData = await page.evaluate(() => {
      const sections = [];
      const allSections = document.querySelectorAll('section, main > div, article, [class*="section"]');
      
      allSections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const cs = getComputedStyle(section);
        
        sections.push({
          index,
          selector: `${section.tagName.toLowerCase()}${section.className ? '.' + section.className.split(' ')[0] : ''}`,
          tag: section.tagName.toLowerCase(),
          classes: section.className?.toString().split(' ').slice(0, 5).join(' '),
          id: section.id,
          height: Math.round(rect.height),
          backgroundColor: cs.backgroundColor,
          hasBackgroundImage: cs.backgroundImage !== 'none'
        });
      });
      
      // Extract headings
      const headings = [...document.querySelectorAll('h1, h2, h3')].slice(0, 10).map(h => ({
        tag: h.tagName.toLowerCase(),
        text: h.textContent.trim().slice(0, 100),
        fontSize: getComputedStyle(h).fontSize,
        color: getComputedStyle(h).color
      }));
      
      // Extract images
      const images = [...document.querySelectorAll('img')].slice(0, 50).map(img => ({
        src: img.src,
        alt: img.alt,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height
      }));
      
      // Extract all text content
      const textContent = document.body.innerText.slice(0, 5000);
      
      return {
        url: window.location.href,
        title: document.title,
        sections,
        headings,
        images,
        textContentPreview: textContent
      };
    });
    
    // Save page data
    const dataPath = join(projectRoot, 'docs', 'research', 'pages', `${pageName}.json`);
    mkdirSync(dirname(dataPath), { recursive: true });
    writeFileSync(dataPath, JSON.stringify(pageData, null, 2));
    
    console.log(`  ✅ Saved: ${pageName}.json`);
    console.log(`     - Sections: ${pageData.sections.length}`);
    console.log(`     - Images: ${pageData.images.length}`);
    console.log(`     - Headings: ${pageData.headings.length}`);
    
    await browser.close();
    return pageData;
  } catch (error) {
    console.error(`  ❌ Error extracting ${pageName}:`, error.message);
    await browser.close();
    return null;
  }
}

async function extractAllPages() {
  console.log('🌐 Starting multi-page extraction...\n');
  
  const baseUrl = 'https://gayabaru-desa.com';
  const pages = [
    { name: 'home', url: baseUrl },
    { name: 'profil', url: `${baseUrl}/profil` },
    { name: 'infografis', url: `${baseUrl}/infografis` },
    { name: 'berita', url: `${baseUrl}/berita` },
    { name: 'galeri', url: `${baseUrl}/galeri` }
  ];
  
  const results = [];
  
  for (const page of pages) {
    const data = await extractPage(page.url, page.name);
    if (data) {
      results.push({ name: page.name, data });
    }
  }
  
  console.log('\n✅ Multi-page extraction complete!');
  console.log(`   Total pages extracted: ${results.length}`);
  
  // Save summary
  const summary = {
    extractedAt: new Date().toISOString(),
    pages: results.map(r => ({
      name: r.name,
      title: r.data.title,
      sections: r.data.sections.length,
      images: r.data.images.length
    }))
  };
  
  writeFileSync(
    join(projectRoot, 'docs', 'research', 'pages', 'summary.json'),
    JSON.stringify(summary, null, 2)
  );
}

extractAllPages().catch(console.error);
