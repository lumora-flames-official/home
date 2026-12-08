import type { Category } from '../types/category';
import { ASSET_IMAGES } from '../data/assets';

/**
 * CANDLE_CATEGORIES is the single content source for the whole site — the
 * landing showcase, the collections story, and every subcategory experience
 * render from this array. `id` values are URL slugs, so renaming one breaks
 * existing links and any `PromoSlide.targetCollectionId` pointing at it.
 *
 * `visual` gives each subcategory its own wax tone, vessel silhouette, and label
 * note, so the procedural candle depicts the variety being described rather than
 * one generic jar. Tones are wax and glass neutrals only — amber stays reserved
 * as the sole accent colour.
 */
export const CANDLE_CATEGORIES: Category[] = [
  {
    id: 'bespoke-personalized',
    title: 'Bespoke & Personalized',
    tagline: 'Crafted for your uniquely cherished moments.',
    description:
      'Custom fragrance blends, custom name labels, and photo-embedded candles designed to capture your personal story.',
    heroImage: ASSET_IMAGES.categories.bespoke,
    subCategories: [
      {
        id: 'custom-fragrance-blends',
        name: 'Custom Fragrance Blends',
        description:
          'Create a scent that is uniquely yours, blending your favorite aromas into a signature fragrance.',
        examples: ['Lavender & Vanilla', 'Citrus & Sage', 'Rose & Sandalwood'],
        visual: {
          vessel: 'jar',
          waxFrom: '#efe7dc',
          waxTo: '#cbbca6',
          labelNote: 'Signature Blend',
        },
      },
      {
        id: 'personalized-name-labels',
        name: 'Personalized Name Labels',
        description:
          'Add a personal touch with custom labels featuring names, dates, or special messages.',
        examples: [
          'John & Jane - 10.10.2023',
          'Happy Birthday, Alex!',
          'Our Wedding Day - 05.05.2024',
        ],
        visual: {
          vessel: 'jar',
          waxFrom: '#f5f0e8',
          waxTo: '#d8ccb8',
          labelNote: 'Your Name Here',
        },
      },
      {
        id: 'photo-embedded-candles',
        name: 'Photo-Embedded Candles',
        description:
          'Incorporate cherished photos into your candle design, creating a keepsake that illuminates memories.',
        examples: ['Family Portrait Candle', 'Pet Photo Candle', 'Vacation Memory Candle'],
        visual: {
          vessel: 'pillar',
          waxFrom: '#f7f3ec',
          waxTo: '#cfc3b0',
          labelNote: 'Memory Keepsake',
        },
      },
    ],
  },
  {
    id: 'container-jar',
    title: 'Container & Jar Candles',
    tagline: 'Elegance encased in artisanal glass and tin.',
    description:
      'Hand-poured soy wax candles in minimalist frosted glass jars, rustic wooden wicks, and portable tins.',
    heroImage: ASSET_IMAGES.categories.containerJar,
    subCategories: [
      {
        id: 'scented-soy-wax',
        name: 'Scented Soy/Wax Jars',
        description: 'Clean burning soy wax with comforting scents.',
        examples: ['Wooden wick jars', 'Frosted glass jars', 'Tin containers'],
        visual: { vessel: 'jar', waxFrom: '#f1ece2', waxTo: '#c9bda9', labelNote: 'Pure Soy Wax' },
      },
      {
        id: 'minimalist-frosted-glass',
        name: 'Minimalist Frosted Glass',
        description: 'Sleek and modern frosted glass containers for a contemporary aesthetic.',
        examples: ['Frosted glass jars', 'Matte finish containers', 'Translucent candle holders'],
        visual: { vessel: 'jar', waxFrom: '#eef1f2', waxTo: '#c3cbd0', labelNote: 'Frosted Glass' },
      },
      {
        id: 'rustic-wooden-wicks',
        name: 'Rustic Wooden Wicks',
        description:
          'Experience the soothing crackle of wooden wicks in our rustic candle collection.',
        examples: ['Wooden wick candles', 'Rustic jar candles', 'Hand-poured wooden wick blends'],
        visual: {
          vessel: 'jar',
          waxFrom: '#e8dcc8',
          waxTo: '#b39b78',
          labelNote: 'Crackling Wood Wick',
        },
      },
    ],
  },
  {
    id: 'sculptural-decorative',
    title: 'Sculptural & Decorative',
    tagline: 'Artful creations that delight the senses.',
    description:
      'Playful yet sophisticated designs mimicking gourmet desserts, smoothies, and cocktail delights.',
    heroImage: ASSET_IMAGES.categories.sculptural,
    subCategories: [
      {
        id: 'beverage-food',
        name: 'Beverage / Food Mimicking',
        description: 'Sculpted wax art crafted to resemble delightful drinks and treats.',
        examples: ['Smoothie candles', 'Dessert candles', 'Cocktail-inspired candles'],
        visual: {
          vessel: 'sculpture',
          waxFrom: '#f6e6d8',
          waxTo: '#d9a68b',
          labelNote: 'Gourmet Wax Art',
        },
      },
      {
        id: 'playful-sculptures',
        name: 'Playful Sculptures',
        description:
          'Whimsical candle designs that bring a touch of fun and creativity to your space.',
        examples: ['Animal-shaped candles', 'Abstract art candles', 'Miniature scene candles'],
        visual: {
          vessel: 'sculpture',
          waxFrom: '#f3ece4',
          waxTo: '#c8b6a4',
          labelNote: 'Hand Sculpted',
        },
      },
      {
        id: 'luxury-decorative',
        name: 'Luxury Decorative Candles',
        description: 'Exquisite decorative pieces that elevate your home decor.',
        examples: ['Gold leaf candles', 'Marble effect candles', 'Hand-painted decorative candles'],
        visual: {
          vessel: 'pillar',
          waxFrom: '#f4f2ee',
          waxTo: '#bfb6a8',
          labelNote: 'Marble & Gold Leaf',
        },
      },
    ],
  },
  {
    id: 'traditional-festive',
    title: 'Traditional & Festive',
    tagline: 'Timeless warmth for sacred celebrations.',
    description:
      'Intricately handcrafted brass urlis, floral-embedded wax diyas, and exclusive seasonal releases.',
    heroImage: ASSET_IMAGES.categories.traditional,
    subCategories: [
      {
        id: 'exclusive-seasonal-releases',
        name: 'Exclusive Seasonal Releases',
        description: 'Limited edition candles designed for special occasions and festivals.',
        examples: [
          'Diwali special edition',
          'Christmas limited release',
          'Easter seasonal collection',
        ],
        visual: {
          vessel: 'urli',
          waxFrom: '#eddcbe',
          waxTo: '#b08d52',
          labelNote: 'Limited Edition',
        },
      },
      {
        id: 'floral-embedded-wax',
        name: 'Floral Embedded Wax Candles',
        description: 'Wax candles embedded with real flowers for a natural and elegant look.',
        examples: ['Rose embedded candles', 'Marigold wax candles', 'Jasmine floral candles'],
        visual: {
          vessel: 'pillar',
          waxFrom: '#f6ece6',
          waxTo: '#cfa89c',
          labelNote: 'Real Pressed Petals',
        },
      },
      {
        id: 'urli-diya',
        name: 'Urli & Diya Candles',
        description: 'Festive handcrafted brass and floral candles.',
        examples: ['Festive brass urlis', 'Floral wax diyas', 'Seasonal releases'],
        visual: {
          vessel: 'urli',
          waxFrom: '#e6d3ae',
          waxTo: '#a8813f',
          labelNote: 'Handcrafted Brass',
        },
      },
    ],
  },
  {
    id: 'specialty-wax',
    title: 'Specialty Wax',
    tagline: 'Botanical purity meets innovative wax design.',
    description:
      'Granulated sand wax interactive setups and real embedded dried flowers for a natural aesthetic.',
    heroImage: ASSET_IMAGES.categories.specialtyWax,
    subCategories: [
      {
        id: 'sand-botanical',
        name: 'Sand Wax & Botanical',
        description: 'Interactive granulated wax and floral embeds.',
        examples: ['Granulated wax setups', 'Embedded flower candles'],
        visual: {
          vessel: 'raw',
          waxFrom: '#f0e4cd',
          waxTo: '#c9ab7d',
          labelNote: 'Granulated Sand Wax',
        },
      },
      {
        id: 'dried-flower-embedded',
        name: 'Dried Flower Embedded Candles',
        description: 'Candles with real dried flowers embedded for a natural and elegant look.',
        examples: ['Rose embedded candles', 'Lavender wax candles', 'Daisy floral candles'],
        visual: {
          vessel: 'pillar',
          waxFrom: '#f2ebe4',
          waxTo: '#c4b2a6',
          labelNote: 'Dried Botanicals',
        },
      },
      {
        id: 'innovative-wax-designs',
        name: 'Innovative Wax Designs',
        description:
          'Unique and creative wax designs that push the boundaries of traditional candle making.',
        examples: ['Geometric wax candles', 'Layered color wax designs', 'Sculptural wax art'],
        visual: {
          vessel: 'sculpture',
          waxFrom: '#eceef0',
          waxTo: '#b0b6bd',
          labelNote: 'Geometric Form',
        },
      },
    ],
  },
  {
    id: 'raw-materials',
    title: 'Candle Raw Materials',
    tagline: 'Wanted to Make Your Own Candles? We got you covered.',
    description:
      'We provide a curated selection of high-quality raw materials for candle making, including soy wax, fragrance oils, wicks, moulds and containers.',
    heroImage: ASSET_IMAGES.categories.rawMaterials,
    subCategories: [
      {
        id: 'wax',
        name: 'Wax',
        description: 'High-quality soy wax for candle making.',
        examples: ['Sand wax', 'Soy wax', 'Gell Wax', 'Paraffin Wax'],
        visual: {
          vessel: 'raw',
          waxFrom: '#f4efe6',
          waxTo: '#cdc2ae',
          labelNote: 'Bulk Wax Flakes',
        },
      },
      {
        id: 'wicks',
        name: 'Wicks',
        description: 'High-quality wicks for candle making.',
        examples: ['Cotton wicks', 'Wooden wicks', 'Soy wax wicks'],
        visual: {
          vessel: 'raw',
          waxFrom: '#efe8db',
          waxTo: '#bfae94',
          labelNote: 'Cotton & Wood Wicks',
        },
      },
      {
        id: 'moulds-and-containers',
        name: 'Moulds & Containers',
        description: 'High-quality moulds and containers for candle making.',
        examples: ['Silicone moulds', 'Glass jars', 'Metal containers'],
        visual: {
          vessel: 'raw',
          waxFrom: '#eaedef',
          waxTo: '#b6bec5',
          labelNote: 'Moulds & Vessels',
        },
      },
      {
        id: 'fragrance-oils',
        name: 'Fragrance Oils',
        description: 'High-quality fragrance oils for candle making.',
        examples: ['Lavender', 'Vanilla', 'Citrus', 'Rose'],
        visual: {
          vessel: 'raw',
          waxFrom: '#f1e9d9',
          waxTo: '#c7ac83',
          labelNote: 'Pure Fragrance Oils',
        },
      },
    ],
  },
];
