/**
 * Validates generated catalog PDF against catalog.json.
 * Exits non-zero if any check fails — used as CI gate on PRs.
 *
 * Run: npx tsx scripts/validateCatalogPdf.ts
 */

import { existsSync, readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import type { CatalogData } from '../src/types/catalog.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPORT_PATH = join(ROOT, 'public', 'catalog-report.json');
const PDF_PATH = join(ROOT, 'public', 'catalog.pdf');
const CATALOG_PATH = join(ROOT, 'src', 'data', 'catalog.json');

const KB_PER_PRODUCT = 250;
const BASE_SIZE_MB = 2;
const MIN_PAGES = 5;

interface Report {
  products: number;
  collections: number;
  pages: number;
  fileSizeMB: number;
  missingImages: number;
  timestamp: string;
}

let failed = false;
function check(label: string, pass: boolean, detail: string): void {
  const icon = pass ? 'PASS' : 'FAIL';
  console.log(`  [${icon}] ${label}: ${detail}`);
  if (!pass) failed = true;
}

function run(): void {
  console.log('Catalog PDF validation\n');

  if (!existsSync(REPORT_PATH)) {
    console.error('No catalog-report.json found. Run generateCatalog.tsx first.');
    process.exit(1);
  }
  if (!existsSync(PDF_PATH)) {
    console.error('No catalog.pdf found.');
    process.exit(1);
  }

  const report: Report = JSON.parse(readFileSync(REPORT_PATH, 'utf-8'));
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, 'utf-8')) as CatalogData;

  const expectedProducts = Object.values(catalog).flatMap(Object.values).flat().length;
  const expectedCollections = Object.entries(catalog).filter(
    ([, v]) => Object.values(v).flat().length > 0
  ).length;
  // cover + (divider + products per collection) + bulk + commission
  const expectedMinPages = 1 + expectedProducts + expectedCollections + 2;

  check(
    'Product count',
    report.products === expectedProducts,
    `PDF has ${report.products}, catalog.json has ${expectedProducts}`
  );

  check(
    'Collection count',
    report.collections === expectedCollections,
    `PDF has ${report.collections}, catalog.json has ${expectedCollections}`
  );

  check(
    'Page count',
    report.pages >= MIN_PAGES && report.pages >= expectedMinPages,
    `${report.pages} pages (expected at least ${expectedMinPages})`
  );

  const maxSizeMB = +((expectedProducts * KB_PER_PRODUCT) / 1024 + BASE_SIZE_MB).toFixed(1);
  check(
    'File size',
    report.fileSizeMB <= maxSizeMB && report.fileSizeMB > 0.1,
    `${report.fileSizeMB} MB (max ${maxSizeMB} MB for ${expectedProducts} products)`
  );

  check(
    'Missing images',
    report.missingImages === 0,
    report.missingImages === 0 ? 'All products have images' : `${report.missingImages} missing`
  );

  check('PDF exists', existsSync(PDF_PATH), PDF_PATH);

  console.log(`\n${failed ? 'VALIDATION FAILED' : 'All checks passed'}`);
  if (failed) process.exit(1);
}

run();
