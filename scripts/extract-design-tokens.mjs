#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

async function extractDetailedStyles(url) {
  console.log('🎨 Extracting detailed styles from:', url);
  
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle2' });
  
  // Extract fonts
  const fonts = await page.evaluate(() => {
    const elements = {
      h1: document.querySelector('h1'),
      h2: document.querySelector('h2'),
      h3: document.querySelector('h3'),
      p: document.querySelector('p'),
      button: document.querySelector('button'),
      a: document.querySelector('a'),
      body: document.body
    };
    
    const result = {};
    Object.entries(elements).forEach(([tag, el]) => {
      if (el) {
        const cs = getComputedStyle(el);
        result[tag] = {
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing
        };
      }
    });
    
    return result;
  });
  
  // Extract color palette
  const colors = await page.evaluate(() => {
    const colorSet = new Set();
    const elements = document.querySelectorAll('*');
    
    [...elements].slice(0, 500).forEach(el => {
      const cs = getComputedStyle(el);
      if (cs.color && cs.color !== 'rgba(0, 0, 0, 0)') colorSet.add(cs.color);
      if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') colorSet.add(cs.backgroundColor);
    });
    
    return [...colorSet];
  });
  
  // Extract Google Fonts links
  const googleFonts = await page.evaluate(() => {
    const links = [...document.querySelectorAll('link[href*="fonts.googleapis"]')];
    return links.map(l => l.href);
  });
  
  const result = {
    fonts,
    colors,
    googleFonts,
    extractedAt: new Date().toISOString()
  };
  
  const outputPath = join(projectRoot, 'docs', 'research', 'design-tokens.json');
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, JSON.stringify(result, null, 2));
  
  console.log('✓ Design tokens saved:', outputPath);
  console.log('  Fonts:', Object.keys(fonts).length);
  console.log('  Colors:', colors.length);
  console.log('  Google Fonts:', googleFonts.length);
  
  await browser.close();
}

const url = process.argv[2] || 'https://gayabaru-desa.com/';
extractDetailedStyles(url).catch(console.error);
