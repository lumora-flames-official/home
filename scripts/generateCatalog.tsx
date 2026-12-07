/**
 * Generates public/catalog.pdf — editorial lookbook via Puppeteer.
 *
 * Run:  npx tsx scripts/generateCatalog.tsx
 * CI:   catalog-export.yml on catalog.json / catalog-images changes.
 *
 * Uses headless Chrome for full CSS: Google Fonts, gradients, border-radius,
 * box-shadow, backdrop-filter. NOT bundled into website — devDependency only.
 */

import { existsSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import puppeteer from 'puppeteer';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { formatPrice } from '../src/lib/formatPrice.ts';
import type { CatalogData, StoredProduct } from '../src/types/catalog.ts';

const __fileUrl = fileURLToPath(import.meta.url);
const __dir = dirname(__fileUrl);
const ROOT = join(__dir, '..');
const IMG_DIR = join(ROOT, 'src', 'data', 'catalog-images');
const OUT_PATH = join(ROOT, 'public', 'catalog.pdf');

const CONTACT = {
  whatsapp: '+91 98733 01173',
  instagram: '@lumora_flames',
  site: 'lumora-flames-official.github.io/home',
} as const;

const COLLECTIONS = [
  { id: 'bespoke-personalized', title: 'Bespoke & Personalized', tagline: 'Made to your memory' },
  {
    id: 'traditional-festive',
    title: 'Traditional & Festive',
    tagline: 'Sacred flames for auspicious moments',
  },
  {
    id: 'sculptural-decorative',
    title: 'Sculptural & Decorative',
    tagline: 'Art you can light',
  },
  {
    id: 'speciality-wax',
    title: 'Specialty Wax',
    tagline: 'Texture and character in every curve',
  },
  {
    id: 'container-jar',
    title: 'Container & Jar',
    tagline: 'Long-burning ambience in every vessel',
  },
  { id: 'raw-materials', title: 'Raw Materials', tagline: 'For the candle maker in you' },
] as const;

// ─── Helpers ──────────────────────────────────────────────────────────────────

const toTitle = (slug: string): string =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

interface ProductImages {
  card: string | null;
  bg: string | null;
}

async function prepareImages(categoryId: string, product: StoredProduct): Promise<ProductImages> {
  const filePath = join(IMG_DIR, categoryId, product.image);
  if (!existsSync(filePath)) return { card: null, bg: null };

  const [cardBuf, bgBuf] = await Promise.all([
    sharp(filePath)
      .resize(700, null, { withoutEnlargement: true })
      .jpeg({ quality: 78 })
      .toBuffer(),
    sharp(filePath)
      .resize(400, null, { withoutEnlargement: true })
      .blur(15)
      .modulate({ brightness: 0.6 })
      .jpeg({ quality: 35 })
      .toBuffer(),
  ]);

  return {
    card: `data:image/jpeg;base64,${cardBuf.toString('base64')}`,
    bg: `data:image/jpeg;base64,${bgBuf.toString('base64')}`,
  };
}

// ─── HTML template ───────────────────────────────────────────────────────────

function buildHTML(catalog: CatalogData, imageMap: Map<string, ProductImages>): string {
  const pages: string[] = [];

  // Cover
  pages.push(`
    <div class="page cover">
      <div class="cover-accent-left"></div>
      <div class="cover-center">
        <div class="cover-brand">LUMORA</div>
        <div class="cover-sub">FLAMES</div>
        <div class="cover-rule"></div>
        <div class="cover-tagline">ARTISANAL CANDLE COLLECTION</div>
        <div class="cover-year">${new Date().getFullYear()}</div>
      </div>
      <div class="cover-footer">${CONTACT.site}</div>
    </div>
  `);

  let sectionIndex = 0;

  for (const col of COLLECTIONS) {
    const catData = catalog[col.id] ?? {};
    const allProducts = Object.values(catData).flat();
    if (allProducts.length === 0) continue;

    const num = String(++sectionIndex).padStart(2, '0');

    // Collection divider
    pages.push(`
      <div class="page divider">
        <div class="divider-accent"></div>
        <div class="divider-watermark">${num}</div>
        <div class="divider-content">
          <div class="divider-index">${num}</div>
          <div class="divider-title">${col.title}</div>
          <div class="divider-rule"></div>
          <div class="divider-tagline">${col.tagline}</div>
          <div class="divider-count">${allProducts.length} ${allProducts.length === 1 ? 'candle' : 'candles'} listed</div>
        </div>
      </div>
    `);

    // Product pages
    for (const [varietyId, products] of Object.entries(catData)) {
      for (const product of products) {
        const imgs = imageMap.get(product.sku) ?? { card: null, bg: null };
        const varietyName = toTitle(varietyId);
        const fragranceHtml = product.fragrance
          .map((n: string) => `<div class="frag-note">— ${n}</div>`)
          .join('');

        pages.push(`
          <div class="page product">
            <div class="product-bg" ${imgs.bg ? `style="background-image: url('${imgs.bg}')"` : ''}></div>
            <div class="product-header">
              <div class="header-brand">LUMORA FLAMES</div>
              <div class="header-collection">${col.title.toUpperCase()} / ${varietyName.toUpperCase()}</div>
            </div>
            <div class="product-cards">
              <div class="card card-info">
                <div class="card-eyebrow">— ${col.title.toUpperCase()}</div>
                <div class="card-number">${num}</div>
                <div class="card-variety">${varietyName.toUpperCase()}</div>
                <div class="card-name">${product.name}</div>
                <div class="card-tagline-italic">Poured to order</div>
                <div class="card-rule"></div>
                ${
                  fragranceHtml
                    ? `
                  <div class="card-frag-label">FRAGRANCE</div>
                  <div class="card-fragrances">${fragranceHtml}</div>
                `
                    : ''
                }
                <div class="card-bottom">
                  <div class="card-price">${formatPrice(product.priceInr)}</div>
                  <div class="card-sku">${product.sku}</div>
                </div>
              </div>
              <div class="card card-image">
                <div class="card-image-badge">${varietyName}</div>
                ${imgs.card ? `<img class="card-photo" src="${imgs.card}" alt="${product.name}" />` : '<div class="card-no-image">Image coming soon</div>'}
              </div>
            </div>
            <div class="product-footer">
              <div class="footer-site">${CONTACT.site}</div>
              <div class="footer-contact">WhatsApp: ${CONTACT.whatsapp}</div>
            </div>
          </div>
        `);
      }
    }
  }

  // Bulk order
  pages.push(`
    <div class="page bulk">
      <div class="bulk-accent"></div>
      <div class="bulk-center">
        <div class="bulk-badge">WHOLESALE / BULK ORDERS</div>
        <div class="bulk-title">Bulk Order Discount</div>
        <div class="bulk-discount">20–30% OFF</div>
        <div class="bulk-sub">on all collections for wholesale and corporate gifting</div>
        <div class="bulk-moq">Minimum Order Quantity: 30 units</div>
        <div class="bulk-rule"></div>
        <div class="bulk-cta">Message us on WhatsApp or Instagram for bulk pricing and custom branding options.</div>
      </div>
    </div>
  `);

  // Commission back
  pages.push(`
    <div class="page commission">
      <div class="commission-accent"></div>
      <div class="commission-center">
        <div class="commission-title">Commission Your Candle</div>
        <div class="commission-sub">Every candle is poured to order in small batches.</div>
        <div class="commission-rule"></div>
        <div class="commission-contact">WhatsApp — ${CONTACT.whatsapp}</div>
        <div class="commission-handle">Instagram — ${CONTACT.instagram}</div>
        <div class="commission-site">${CONTACT.site}</div>
      </div>
    </div>
  `);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --amber: #F59E0B;
    --amber-dark: #D97706;
    --amber-light: #FCD34D;
    --dark: #1C1917;
    --dark-deep: #0C0A09;
    --cream: #FAF9F6;
    --warm-bg: #A8907A;
    --warm-bg-light: #C4B5A6;
    --white: #FAFAF9;
    --stone-300: #D6D3D1;
    --stone-400: #A8A29E;
    --stone-500: #78716C;
    --stone-700: #44403C;
    --stone-800: #292524;
    --serif: 'Playfair Display', Georgia, serif;
    --sans: 'Inter', Helvetica, Arial, sans-serif;
  }

  body { font-family: var(--sans); color: var(--dark); -webkit-print-color-adjust: exact; print-color-adjust: exact; }

  .page {
    width: 297mm;
    height: 210mm;
    position: relative;
    overflow: hidden;
    page-break-after: always;
  }

  /* ── Cover ──────────────────────────────────────────────────── */
  .cover {
    background: var(--dark-deep);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cover-accent-left {
    position: absolute; left: 0; top: 0; width: 6px; height: 100%;
    background: var(--amber);
  }
  .cover-center { text-align: center; }
  .cover-brand {
    font-family: var(--serif); font-size: 72px; font-weight: 700;
    color: var(--amber); letter-spacing: 14px; margin-bottom: 2px;
  }
  .cover-sub {
    font-family: var(--serif); font-size: 34px; font-weight: 400;
    color: var(--stone-400); letter-spacing: 10px; margin-bottom: 28px;
  }
  .cover-rule {
    width: 90px; height: 2.5px; background: var(--amber);
    margin: 0 auto 24px;
  }
  .cover-tagline {
    font-family: var(--sans); font-size: 11px; font-weight: 300;
    color: var(--stone-300); letter-spacing: 3px; margin-bottom: 8px;
  }
  .cover-year {
    font-family: var(--sans); font-size: 9px;
    color: var(--stone-500); letter-spacing: 1px; margin-top: 36px;
  }
  .cover-footer {
    position: absolute; bottom: 24px; left: 0; width: 100%;
    text-align: center; font-size: 7px; color: var(--stone-500);
  }

  /* ── Divider ────────────────────────────────────────────────── */
  .divider {
    background: var(--dark-deep);
    display: flex; align-items: center;
  }
  .divider-accent {
    position: absolute; left: 56px; top: 38%; width: 4px; height: 80px;
    background: var(--amber);
  }
  .divider-watermark {
    position: absolute; right: 40px; bottom: 20px;
    font-family: var(--serif); font-size: 220px; font-weight: 700;
    color: rgba(255,255,255,0.04);
  }
  .divider-content { padding-left: 80px; }
  .divider-index {
    font-family: var(--sans); font-size: 10px; font-weight: 700;
    color: var(--amber); letter-spacing: 3px; margin-bottom: 14px;
  }
  .divider-title {
    font-family: var(--serif); font-size: 48px; font-weight: 700;
    color: var(--white); line-height: 1.1; margin-bottom: 16px;
  }
  .divider-rule {
    width: 48px; height: 2.5px; background: var(--amber); margin-bottom: 14px;
  }
  .divider-tagline {
    font-family: var(--sans); font-size: 14px; font-weight: 300;
    color: var(--stone-400); margin-bottom: 12px;
  }
  .divider-count {
    font-family: var(--sans); font-size: 9px; color: var(--stone-500);
  }

  /* ── Product page ───────────────────────────────────────────── */
  .product {
    background: var(--warm-bg);
  }
  .product-bg {
    position: absolute; inset: 0;
    background-size: cover; background-position: center;
  }
  .product-header {
    position: absolute; top: 0; left: 0; right: 0;
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 28px;
    font-family: var(--sans); font-size: 8px; font-weight: 600;
    color: rgba(255,255,255,0.7); letter-spacing: 2px;
    z-index: 2;
  }
  .product-cards {
    position: absolute;
    top: 48px; left: 24px; right: 24px; bottom: 40px;
    display: flex; gap: 16px;
    z-index: 2;
  }
  .card {
    border-radius: 12px;
    overflow: hidden;
    flex: 1;
  }
  .card-info {
    background: var(--cream);
    padding: 36px 32px 28px;
    display: flex; flex-direction: column;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  }
  .card-eyebrow {
    font-family: var(--sans); font-size: 9px; font-weight: 600;
    color: var(--amber-dark); letter-spacing: 2px; margin-bottom: 8px;
  }
  .card-number {
    font-family: var(--serif); font-size: 11px; font-weight: 400;
    color: var(--stone-400); position: absolute; top: 36px; right: 32px;
    font-style: italic;
  }
  .card-variety {
    font-family: var(--sans); font-size: 8px; font-weight: 500;
    color: var(--stone-500); letter-spacing: 1.5px; margin-bottom: 6px;
  }
  .card-name {
    font-family: var(--serif); font-size: 32px; font-weight: 700;
    color: var(--dark); line-height: 1.15; margin-bottom: 6px;
  }
  .card-tagline-italic {
    font-family: var(--serif); font-size: 14px; font-style: italic;
    color: var(--stone-500); margin-bottom: 16px;
  }
  .card-rule {
    width: 100%; height: 1px; background: var(--stone-300); margin-bottom: 16px;
  }
  .card-frag-label {
    font-family: var(--sans); font-size: 7px; font-weight: 600;
    color: var(--stone-500); letter-spacing: 2px; margin-bottom: 8px;
  }
  .card-fragrances { margin-bottom: 12px; }
  .frag-note {
    font-family: var(--sans); font-size: 9.5px; font-weight: 400;
    color: var(--stone-700); line-height: 1.6;
  }
  .card-bottom {
    margin-top: auto;
    display: flex; align-items: baseline; justify-content: space-between;
  }
  .card-price {
    font-family: var(--serif); font-size: 28px; font-weight: 700;
    color: var(--dark);
  }
  .card-sku {
    font-family: var(--sans); font-size: 8px; font-weight: 500;
    color: var(--stone-400); letter-spacing: 1px;
    background: var(--stone-300); padding: 4px 10px; border-radius: 4px;
  }

  .card-image {
    position: relative;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
    border: 3px solid rgba(255,255,255,0.3);
  }
  .card-image-badge {
    position: absolute; top: 16px; left: 16px;
    background: rgba(60,50,40,0.65);
    padding: 8px 14px; border-radius: 6px;
    font-family: var(--serif); font-size: 13px; font-style: italic;
    color: var(--white); z-index: 1;
  }
  .card-photo {
    width: 100%; height: 100%; object-fit: cover;
    display: block;
  }
  .card-no-image {
    width: 100%; height: 100%;
    display: flex; align-items: center; justify-content: center;
    background: var(--stone-300); color: var(--stone-500);
    font-size: 12px;
  }

  .product-footer {
    position: absolute; bottom: 10px; left: 28px; right: 28px;
    display: flex; justify-content: space-between;
    font-family: var(--sans); font-size: 7px; color: rgba(255,255,255,0.5);
    z-index: 2;
  }

  /* ── Bulk ────────────────────────────────────────────────────── */
  .bulk {
    background: var(--dark-deep);
    display: flex; align-items: center; justify-content: center;
  }
  .bulk-accent {
    position: absolute; bottom: 0; left: 0; width: 100%; height: 5px;
    background: var(--amber);
  }
  .bulk-center { text-align: center; }
  .bulk-badge {
    font-family: var(--sans); font-size: 9px; font-weight: 700;
    color: var(--amber); letter-spacing: 3px; margin-bottom: 20px;
  }
  .bulk-title {
    font-family: var(--serif); font-size: 40px; font-weight: 700;
    color: var(--white); margin-bottom: 12px;
  }
  .bulk-discount {
    font-family: var(--serif); font-size: 60px; font-weight: 700;
    color: var(--amber); margin-bottom: 10px;
  }
  .bulk-sub {
    font-family: var(--sans); font-size: 13px; font-weight: 300;
    color: var(--stone-400); margin-bottom: 8px;
  }
  .bulk-moq {
    font-family: var(--sans); font-size: 12px; font-weight: 600;
    color: var(--white); margin-bottom: 28px;
  }
  .bulk-rule {
    width: 60px; height: 2.5px; background: var(--amber);
    margin: 0 auto 24px;
  }
  .bulk-cta {
    font-family: var(--sans); font-size: 10px; font-weight: 300;
    color: var(--stone-400); line-height: 1.5;
  }

  /* ── Commission ─────────────────────────────────────────────── */
  .commission {
    background: var(--dark-deep);
    display: flex; align-items: center; justify-content: center;
  }
  .commission-accent {
    position: absolute; right: 0; top: 0; width: 6px; height: 100%;
    background: var(--amber);
  }
  .commission-center { text-align: center; }
  .commission-title {
    font-family: var(--serif); font-size: 38px; font-weight: 700;
    color: var(--white); margin-bottom: 12px;
  }
  .commission-sub {
    font-family: var(--sans); font-size: 12px; font-weight: 300;
    color: var(--stone-400); margin-bottom: 24px;
  }
  .commission-rule {
    width: 60px; height: 2.5px; background: var(--amber);
    margin: 0 auto 24px;
  }
  .commission-contact {
    font-family: var(--sans); font-size: 13px; font-weight: 600;
    color: var(--amber); margin-bottom: 8px;
  }
  .commission-handle {
    font-family: var(--sans); font-size: 11px; font-weight: 400;
    color: var(--stone-400); margin-bottom: 6px;
  }
  .commission-site {
    font-family: var(--sans); font-size: 9px;
    color: var(--stone-500); margin-top: 14px;
  }
</style>
</head>
<body>
${pages.join('\n')}
</body>
</html>`;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function generate(): Promise<void> {
  const catalog = JSON.parse(
    readFileSync(join(ROOT, 'src', 'data', 'catalog.json'), 'utf-8')
  ) as CatalogData;

  const allProducts = Object.values(catalog).flatMap(Object.values).flat();
  const totalProducts = allProducts.length;

  const imageMap = new Map<string, ProductImages>();
  for (const [catId, varieties] of Object.entries(catalog)) {
    for (const products of Object.values(varieties)) {
      for (const product of products) {
        imageMap.set(product.sku, await prepareImages(catId, product));
      }
    }
  }

  const html = buildHTML(catalog, imageMap);

  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1123, height: 794, deviceScaleFactor: 1 });

  await page.setContent(html, { waitUntil: 'load', timeout: 60000 });

  const pdf = await page.pdf({
    width: '297mm',
    height: '210mm',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    scale: 1,
  });

  writeFileSync(OUT_PATH, pdf);

  const pageCount = await page.evaluate(() => document.querySelectorAll('.page').length);
  await browser.close();

  const fileSizeMB = +(pdf.length / 1048576).toFixed(2);
  const collectionsWithProducts = Object.entries(catalog).filter(
    ([, v]) => Object.values(v).flat().length > 0
  ).length;
  const missingImages = [...imageMap.values()].filter((i) => !i.card).length;

  const report = {
    products: totalProducts,
    collections: collectionsWithProducts,
    pages: pageCount,
    fileSizeMB,
    missingImages,
    timestamp: new Date().toISOString(),
  };

  writeFileSync(join(ROOT, 'public', 'catalog-report.json'), JSON.stringify(report, null, 2));

  console.log(`Done — ${OUT_PATH}`);
  console.log(
    `   ${report.collections} collections, ${report.products} products, ${report.pages} pages`
  );
  console.log(`   ${fileSizeMB} MB, ${missingImages} missing images`);

  if (missingImages > 0) {
    console.warn(`WARNING: ${missingImages} products have no image`);
  }
}

generate().catch((err: unknown) => {
  console.error('Catalogue generation failed:', err);
  process.exit(1);
});
