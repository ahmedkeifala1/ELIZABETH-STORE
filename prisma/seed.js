const prisma = require('../lib/prisma');

const SIZES_SHOE = '6,7,8,9,10,11,12';

const products = [
  {
    slug: 'tree-runner',
    name: 'Tree Runner',
    category: 'Sneakers',
    gender: 'UNISEX',
    color: 'Natural Grey',
    tagline: 'Our most breathable shoe, made from eucalyptus tree fiber.',
    description:
      'Light as air and twice as breathable. The Tree Runner is knit from eucalyptus tree fiber for a soft, structured feel that moves with you all day.',
    priceCents: 9800,
    sizes: SIZES_SHOE,
    image: '/products/tree-runner.svg',
    gallery: '/products/tree-runner.svg',
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: 'wool-runner',
    name: 'Wool Runner',
    category: 'Sneakers',
    gender: 'UNISEX',
    color: 'Natural Black',
    tagline: 'The original. Reimagined in soft merino wool.',
    description:
      'The shoe that started it all. Merino wool uppers regulate temperature and resist odor, so every step feels like the first one.',
    priceCents: 12000,
    sizes: SIZES_SHOE,
    image: '/products/wool-runner.svg',
    gallery: '/products/wool-runner.svg',
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: 'trail-lounger',
    name: 'Trail Lounger',
    category: 'Slip-Ons',
    gender: 'UNISEX',
    color: 'Mushroom',
    tagline: 'Slip on, walk out. Relaxed fit, all-day ease.',
    description:
      'A relaxed silhouette built for low-key days. Slip it on and go, with a cushioned footbed that keeps things easy from couch to sidewalk.',
    priceCents: 11000,
    sizes: SIZES_SHOE,
    image: '/products/trail-lounger.svg',
    gallery: '/products/trail-lounger.svg',
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: 'dasher-runner',
    name: 'Dasher Runner',
    category: 'Performance',
    gender: 'MEN',
    color: 'Storm Grey',
    tagline: 'Wildly comfortable. Super natural performance.',
    description:
      'Engineered for miles, made from natural materials. A responsive foam midsole and a breathable knit upper built for real-world running.',
    priceCents: 13500,
    sizes: SIZES_SHOE,
    image: '/products/dasher-runner.svg',
    gallery: '/products/dasher-runner.svg',
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: 'wool-piper',
    name: 'Wool Piper',
    category: 'Slippers',
    gender: 'WOMEN',
    color: 'Blush',
    tagline: 'Cloud-like comfort, made for home.',
    description:
      'A plush wool slipper designed for slow mornings. Soft, warm, and machine washable for easy everyday care.',
    priceCents: 8500,
    sizes: SIZES_SHOE,
    image: '/products/wool-piper.svg',
    gallery: '/products/wool-piper.svg',
    isNew: false,
    isBestSeller: false,
    isSale: true,
  },
  {
    slug: 'tree-dasher-2',
    name: 'Tree Dasher 2',
    category: 'Performance',
    gender: 'WOMEN',
    color: 'Navy',
    tagline: 'Engineered for everyday miles.',
    description:
      'Our lightest performance shoe yet, with a eucalyptus fiber knit and a responsive foam built from sugarcane.',
    priceCents: 14000,
    sizes: SIZES_SHOE,
    image: '/products/tree-dasher-2.svg',
    gallery: '/products/tree-dasher-2.svg',
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: 'canvas-sneaker',
    name: 'Canvas Sneaker',
    category: 'Sneakers',
    gender: 'MEN',
    color: 'Fog',
    tagline: 'A timeless low-top, made better.',
    description:
      'Organic cotton canvas meets a cushioned recycled-rubber sole for a classic sneaker with a lighter footprint.',
    priceCents: 9000,
    sizes: SIZES_SHOE,
    image: '/products/canvas-sneaker.svg',
    gallery: '/products/canvas-sneaker.svg',
    isNew: false,
    isBestSeller: false,
    isSale: true,
  },
  {
    slug: 'sugar-zeffer-sandal',
    name: 'Sugar Zeffer Sandal',
    category: 'Sandals',
    gender: 'WOMEN',
    color: 'Moon',
    tagline: 'Barely-there comfort for warm days.',
    description:
      'A featherlight sandal with a sugarcane-based footbed that molds to your foot, held together with soft, adjustable straps.',
    priceCents: 7500,
    sizes: SIZES_SHOE,
    image: '/products/sugar-zeffer-sandal.svg',
    gallery: '/products/sugar-zeffer-sandal.svg',
    isNew: true,
    isBestSeller: false,
    isSale: true,
  },
  {
    slug: 'plant-pacer',
    name: 'Plant Pacer',
    category: 'Sneakers',
    gender: 'MEN',
    color: 'Char',
    tagline: 'Made from plants, built for miles.',
    description:
      'A durable everyday trainer built with a castor bean foam midsole and a breathable eucalyptus knit upper.',
    priceCents: 11500,
    sizes: SIZES_SHOE,
    image: '/products/plant-pacer.svg',
    gallery: '/products/plant-pacer.svg',
    isNew: false,
    isBestSeller: false,
    isSale: true,
  },
  {
    slug: 'wool-cruiser',
    name: 'Wool Cruiser',
    category: 'Sneakers',
    gender: 'UNISEX',
    color: 'Natural White',
    tagline: 'Classic court style, naturally.',
    description:
      'A clean, low-profile silhouette in a durable wool blend upper, finished with a sugarcane sole for all-day comfort.',
    priceCents: 10500,
    sizes: SIZES_SHOE,
    image: '/products/wool-cruiser.svg',
    gallery: '/products/wool-cruiser.svg',
    isNew: false,
    isBestSeller: true,
  },
  {
    slug: 'tree-breezer',
    name: 'Tree Breezer',
    category: 'Slip-Ons',
    gender: 'WOMEN',
    color: 'Coastal Blue',
    tagline: 'Effortless summer style.',
    description:
      'An airy slip-on woven from eucalyptus fiber, designed for warm weather and easy on-off wear.',
    priceCents: 9800,
    sizes: SIZES_SHOE,
    image: '/products/tree-breezer.svg',
    gallery: '/products/tree-breezer.svg',
    isNew: true,
    isBestSeller: false,
  },
  {
    slug: 'wool-runner-mizzles',
    name: 'Wool Runner Mizzles',
    category: 'All-Weather',
    gender: 'MEN',
    color: 'Thunder',
    tagline: 'Ready for whatever the sky brings.',
    description:
      'A water-resistant take on our classic runner, treated to shrug off light rain and morning mist without sacrificing comfort.',
    priceCents: 13000,
    sizes: SIZES_SHOE,
    image: '/products/wool-runner-mizzles.svg',
    gallery: '/products/wool-runner-mizzles.svg',
    isNew: false,
    isBestSeller: false,
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
