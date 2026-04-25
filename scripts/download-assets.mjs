#!/usr/bin/env node

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname, basename } from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

async function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    protocol.get(url, (response) => {
      if (response.statusCode === 200) {
        const chunks = [];
        response.on('data', chunk => chunks.push(chunk));
        response.on('end', () => {
          mkdirSync(dirname(destPath), { recursive: true });
          writeFileSync(destPath, Buffer.concat(chunks));
          resolve(destPath);
        });
      } else {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
      }
    }).on('error', reject);
  });
}

async function downloadAssets() {
  console.log('📥 Starting asset download...\n');
  
  const assetsData = JSON.parse(
    readFileSync(join(projectRoot, 'docs', 'research', 'assets.json'), 'utf8')
  );
  
  const downloaded = [];
  const errors = [];
  
  // Download unique images (excluding map tiles)
  const uniqueImages = [...new Map(
    assetsData.images
      .filter(img => !img.src.includes('tile.openstreetmap.org'))
      .map(img => [img.src, img])
  ).values()];
  
  console.log(`Found ${uniqueImages.length} unique images (excluding map tiles)\n`);
  
  for (const img of uniqueImages) {
    try {
      const url = new URL(img.src);
      const filename = basename(url.pathname);
      const destPath = join(projectRoot, 'public', 'images', filename);
      
      if (!existsSync(destPath)) {
        await downloadFile(img.src, destPath);
        console.log(`✓ Downloaded: ${filename}`);
        downloaded.push({ src: img.src, dest: `/images/${filename}`, alt: img.alt });
      } else {
        console.log(`⊘ Skipped (exists): ${filename}`);
        downloaded.push({ src: img.src, dest: `/images/${filename}`, alt: img.alt });
      }
    } catch (error) {
      console.error(`✗ Failed: ${img.src} - ${error.message}`);
      errors.push({ src: img.src, error: error.message });
    }
  }
  
  // Save asset map
  const assetMap = {
    images: downloaded,
    errors: errors,
    downloadDate: new Date().toISOString()
  };
  
  writeFileSync(
    join(projectRoot, 'docs', 'research', 'asset-map.json'),
    JSON.stringify(assetMap, null, 2)
  );
  
  console.log(`\n✅ Download complete!`);
  console.log(`   - Downloaded: ${downloaded.length}`);
  console.log(`   - Errors: ${errors.length}`);
  console.log(`   - Asset map saved to: docs/research/asset-map.json`);
}

downloadAssets().catch(console.error);
