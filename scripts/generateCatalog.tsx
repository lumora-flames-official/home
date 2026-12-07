/* eslint-disable react-refresh/only-export-components */
/**
 * Generates public/catalog.pdf from src/data/catalog.json.
 *
 * Run manually:  npx tsx scripts/generateCatalog.tsx
 * In CI:         triggered by catalog-export.yml on catalog.json / catalog-images changes.
 *
 * Layout: dark cover → collection divider → one product per page (light) → bulk order → commission back.
 *
 * Fixes applied:
 *   - WebP images converted to PNG via sharp before embedding (react-pdf only supports JPEG/PNG)
 *   - Bullet character changed from U+25E6 to hyphen-minus (Helvetica WinAnsi safe)
 *   - Empty collections (0 products) omitted entirely instead of rendering blank pages
 *   - Bulk order banner added before commission page
 */

import React from 'react';
import { Document, Image, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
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
  { id: 'sculptural-decorative', title: 'Sculptural & Decorative', tagline: 'Art you can light' },
  { id: 'speciality-wax', title: 'Specialty Wax', tagline: 'Texture and character in every curve' },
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

const imgPath = (categoryId: string, product: StoredProduct): string =>
  join(IMG_DIR, categoryId, product.image);

/** WinAnsi-safe price: replaces ₹ (U+20B9) with ASCII "Rs." */
const pdfPrice = (inr: number): string => formatPrice(inr).replace('₹', 'Rs.');

/**
 * Convert any image to a PNG data URI that react-pdf can embed.
 * react-pdf/renderer v4 does not support WebP — only JPEG and PNG.
 * JPEG files are returned as-is (data URI); WebP and others go through sharp.
 */
async function toEmbeddableDataUri(filePath: string): Promise<string | null> {
  if (!existsSync(filePath)) return null;

  const ext = filePath.split('.').pop()?.toLowerCase();
  if (ext === 'jpg' || ext === 'jpeg') {
    const buf = readFileSync(filePath);
    return `data:image/jpeg;base64,${buf.toString('base64')}`;
  }

  const pngBuf = await sharp(filePath).png({ quality: 90 }).toBuffer();
  return `data:image/png;base64,${pngBuf.toString('base64')}`;
}

// ─── Colour palette ───────────────────────────────────────────────────────────

const C = {
  amber: '#F59E0B',
  amberDark: '#D97706',
  dark: '#1C1917',
  panel: '#292524',
  white: '#FAFAF9',
  body: '#292524',
  muted: '#78716C',
  subtle: '#D6D3D1',
  offwhite: '#F5F5F4',
  stoneHdr: '#A8A29E',
} as const;

// ─── Styles ───────────────────────────────────────────────────────────────────

const IMG_COL_W = 442;

const s = StyleSheet.create({
  coverPage: {
    backgroundColor: C.dark,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 56,
  },
  coverLumora: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 62,
    color: C.amber,
    letterSpacing: 10,
    marginBottom: 2,
  },
  coverFlames: {
    fontFamily: 'Helvetica',
    fontSize: 32,
    color: C.stoneHdr,
    letterSpacing: 7,
    marginBottom: 22,
  },
  coverRule: { width: 80, height: 2, backgroundColor: C.amber, marginBottom: 22 },
  coverTagline: {
    fontFamily: 'Helvetica',
    fontSize: 11,
    color: '#D6D3D1',
    letterSpacing: 2,
    marginBottom: 6,
  },
  coverYear: {
    fontFamily: 'Helvetica',
    fontSize: 9,
    color: C.muted,
    letterSpacing: 1,
    marginTop: 30,
  },

  divPage: {
    backgroundColor: C.dark,
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: 64,
    paddingVertical: 56,
  },
  divIndex: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: C.amber,
    letterSpacing: 2,
    marginBottom: 10,
  },
  divTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 42,
    color: C.white,
    lineHeight: 1.1,
    marginBottom: 14,
  },
  divRule: { width: 56, height: 2, backgroundColor: C.amber, marginBottom: 12 },
  divTagline: {
    fontFamily: 'Helvetica',
    fontSize: 13,
    color: C.stoneHdr,
    marginBottom: 10,
  },
  divCount: { fontFamily: 'Helvetica', fontSize: 9, color: C.muted },

  productPage: {
    backgroundColor: C.offwhite,
    flexDirection: 'row',
  },
  imgCol: {
    width: IMG_COL_W,
    height: '100%',
    overflow: 'hidden',
    backgroundColor: '#E7E5E4',
  },
  img: {
    width: IMG_COL_W,
    height: '100%',
    objectFit: 'cover',
  },
  imgPlaceholder: {
    width: IMG_COL_W,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgPlaceholderText: {
    fontFamily: 'Helvetica',
    fontSize: 9,
    color: C.muted,
  },
  contentCol: {
    flex: 1,
    flexDirection: 'column',
    paddingTop: 38,
    paddingHorizontal: 34,
    paddingBottom: 28,
    borderLeftWidth: 1,
    borderLeftColor: C.subtle,
  },
  eyebrow: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 7,
    color: C.amber,
    letterSpacing: 1.4,
    marginBottom: 14,
  },
  productName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 24,
    color: C.body,
    lineHeight: 1.25,
    marginBottom: 16,
  },
  price: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 22,
    color: C.amber,
    marginBottom: 6,
  },
  sku: {
    fontFamily: 'Helvetica',
    fontSize: 8,
    color: C.muted,
    letterSpacing: 0.8,
    marginBottom: 20,
  },
  fragranceLabel: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 7,
    color: C.muted,
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  fragranceNote: {
    fontFamily: 'Helvetica',
    fontSize: 9,
    color: C.body,
    lineHeight: 1.55,
    marginBottom: 2,
  },
  dividerLine: {
    height: 1,
    backgroundColor: C.subtle,
    marginVertical: 18,
  },
  footerSpacer: { flex: 1 },
  footerNote: {
    fontFamily: 'Helvetica',
    fontSize: 7.5,
    color: C.muted,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  footerSite: {
    fontFamily: 'Helvetica',
    fontSize: 7,
    color: C.subtle,
    letterSpacing: 0.4,
  },

  // Bulk order page
  bulkPage: {
    backgroundColor: C.dark,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 56,
  },
  bulkBadge: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: C.amber,
    letterSpacing: 2,
    marginBottom: 16,
  },
  bulkTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 36,
    color: C.white,
    marginBottom: 10,
    textAlign: 'center',
  },
  bulkDiscount: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 48,
    color: C.amber,
    marginBottom: 8,
    textAlign: 'center',
  },
  bulkSub: {
    fontFamily: 'Helvetica',
    fontSize: 13,
    color: C.stoneHdr,
    marginBottom: 6,
    textAlign: 'center',
  },
  bulkMoq: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    color: C.white,
    marginBottom: 24,
    textAlign: 'center',
  },
  bulkRule: { width: 56, height: 2, backgroundColor: C.amber, marginBottom: 20 },
  bulkCta: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: C.stoneHdr,
    textAlign: 'center',
  },

  // Commission back page
  backPage: {
    backgroundColor: C.dark,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 56,
  },
  backTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 34,
    color: C.white,
    marginBottom: 10,
  },
  backSub: {
    fontFamily: 'Helvetica',
    fontSize: 11,
    color: C.stoneHdr,
    marginBottom: 20,
  },
  backRule: { width: 56, height: 2, backgroundColor: C.amber, marginBottom: 20 },
  backContact: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 12,
    color: C.amber,
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  backHandle: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: C.stoneHdr,
    marginBottom: 5,
  },
  backSite: {
    fontFamily: 'Helvetica',
    fontSize: 9,
    color: C.muted,
    marginTop: 10,
  },
});

// ─── Page components ──────────────────────────────────────────────────────────

const CoverPage: React.FC = () => (
  <Page size="A4" orientation="landscape" style={s.coverPage}>
    <Text style={s.coverLumora}>LUMORA</Text>
    <Text style={s.coverFlames}>FLAMES</Text>
    <View style={s.coverRule} />
    <Text style={s.coverTagline}>ARTISANAL CANDLE COLLECTION</Text>
    <Text style={s.coverYear}>{new Date().getFullYear()}</Text>
  </Page>
);

const CollectionDividerPage: React.FC<{
  collection: (typeof COLLECTIONS)[number];
  index: number;
  count: number;
}> = ({ collection, index, count }) => (
  <Page size="A4" orientation="landscape" style={s.divPage}>
    <Text style={s.divIndex}>{String(index + 1).padStart(2, '0')}</Text>
    <Text style={s.divTitle}>{collection.title}</Text>
    <View style={s.divRule} />
    <Text style={s.divTagline}>{collection.tagline}</Text>
    <Text style={s.divCount}>{`${count} ${count === 1 ? 'candle' : 'candles'} listed`}</Text>
  </Page>
);

const ProductPage: React.FC<{
  product: StoredProduct;
  categoryId: string;
  categoryTitle: string;
  varietyName: string;
  imageDataUri: string | null;
}> = ({ product, categoryTitle, varietyName, imageDataUri }) => (
  <Page size="A4" orientation="landscape" style={s.productPage}>
    <View style={s.imgCol}>
      {imageDataUri ? (
        <Image src={imageDataUri} style={s.img} />
      ) : (
        <View style={s.imgPlaceholder}>
          <Text style={s.imgPlaceholderText}>No image</Text>
        </View>
      )}
    </View>

    <View style={s.contentCol}>
      <Text style={s.eyebrow}>
        {categoryTitle.toUpperCase()} {' - '} {varietyName.toUpperCase()}
      </Text>

      <Text style={s.productName}>{product.name}</Text>
      <Text style={s.price}>{pdfPrice(product.priceInr)}</Text>
      <Text style={s.sku}>{product.sku}</Text>

      {product.fragrance.length > 0 && (
        <>
          <Text style={s.fragranceLabel}>FRAGRANCE</Text>
          {product.fragrance.map((note, i) => (
            <Text key={i} style={s.fragranceNote}>
              {'- '}
              {note}
            </Text>
          ))}
        </>
      )}

      <View style={s.dividerLine} />

      <View style={s.footerSpacer} />
      <Text style={s.footerNote}>Poured to order. Quote the SKU when enquiring.</Text>
      <Text style={s.footerSite}>{CONTACT.site}</Text>
    </View>
  </Page>
);

const BulkOrderPage: React.FC = () => (
  <Page size="A4" orientation="landscape" style={s.bulkPage}>
    <Text style={s.bulkBadge}>WHOLESALE / BULK ORDERS</Text>
    <Text style={s.bulkTitle}>Bulk Order Discount</Text>
    <Text style={s.bulkDiscount}>20-30% OFF</Text>
    <Text style={s.bulkSub}>on all collections for wholesale and corporate gifting</Text>
    <Text style={s.bulkMoq}>Minimum Order Quantity: 30 units</Text>
    <View style={s.bulkRule} />
    <Text style={s.bulkCta}>
      Message us on WhatsApp or Instagram for bulk pricing and custom branding options.
    </Text>
  </Page>
);

const CommissionPage: React.FC = () => (
  <Page size="A4" orientation="landscape" style={s.backPage}>
    <Text style={s.backTitle}>Commission Your Candle</Text>
    <Text style={s.backSub}>Every candle is poured to order in small batches.</Text>
    <View style={s.backRule} />
    <Text style={s.backContact}>
      WhatsApp {' - '} {CONTACT.whatsapp}
    </Text>
    <Text style={s.backHandle}>
      Instagram {' - '} {CONTACT.instagram}
    </Text>
    <Text style={s.backSite}>{CONTACT.site}</Text>
  </Page>
);

// ─── Types for pre-processed data ────────────────────────────────────────────

interface PreparedProduct {
  product: StoredProduct;
  categoryId: string;
  categoryTitle: string;
  varietyName: string;
  imageDataUri: string | null;
}

interface PreparedCollection {
  collection: (typeof COLLECTIONS)[number];
  index: number;
  products: PreparedProduct[];
}

// ─── Document ─────────────────────────────────────────────────────────────────

const CatalogDocument: React.FC<{ collections: PreparedCollection[] }> = ({ collections }) => (
  <Document
    title="Lumora Flames — Artisanal Candle Catalogue"
    author="Lumora Flames"
    subject="Product catalogue for commission enquiries"
  >
    <CoverPage />

    {collections.map((col) => (
      <React.Fragment key={col.collection.id}>
        <CollectionDividerPage
          collection={col.collection}
          index={col.index}
          count={col.products.length}
        />
        {col.products.map((pp) => (
          <ProductPage
            key={pp.product.sku}
            product={pp.product}
            categoryId={pp.categoryId}
            categoryTitle={pp.categoryTitle}
            varietyName={pp.varietyName}
            imageDataUri={pp.imageDataUri}
          />
        ))}
      </React.Fragment>
    ))}

    <BulkOrderPage />
    <CommissionPage />
  </Document>
);

// ─── Main ─────────────────────────────────────────────────────────────────────

async function generate(): Promise<void> {
  const catalog = JSON.parse(
    readFileSync(join(ROOT, 'src', 'data', 'catalog.json'), 'utf-8')
  ) as CatalogData;

  // Pre-process: convert all images to embeddable data URIs and skip empty collections
  let sectionIndex = 0;
  const prepared: PreparedCollection[] = [];

  for (const col of COLLECTIONS) {
    const catData = catalog[col.id] ?? {};
    const allProducts = Object.values(catData).flat();

    if (allProducts.length === 0) continue;

    const products: PreparedProduct[] = [];
    for (const [varietyId, varietyProducts] of Object.entries(catData)) {
      for (const product of varietyProducts) {
        const src = imgPath(col.id, product);
        const dataUri = await toEmbeddableDataUri(src);
        products.push({
          product,
          categoryId: col.id,
          categoryTitle: col.title,
          varietyName: toTitle(varietyId),
          imageDataUri: dataUri,
        });
      }
    }

    prepared.push({ collection: col, index: sectionIndex++, products });
  }

  const totalProducts = prepared.reduce((sum, c) => sum + c.products.length, 0);

  const buffer = await renderToBuffer(<CatalogDocument collections={prepared} />);
  writeFileSync(OUT_PATH, buffer);

  console.log(`Done — ${OUT_PATH}`);
  console.log(`   ${prepared.length} collections, ${totalProducts} products`);
}

generate().catch((err: unknown) => {
  console.error('Catalogue generation failed:', err);
  process.exit(1);
});
