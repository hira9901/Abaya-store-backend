// Run once:  npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const S = ['52', '54', '56', '58'];
const ONE = ['One Size'];
const c = (name, hex) => ({ name, hex });

const products = [
  {
    name: 'Nida Classic Black Abaya', category: 'Abayas', price: 7500, oldPrice: 9500, featured: true, isNew: false,
    fabric: 'Premium Nida', sizes: S, colors: [c('Jet Black', '#1a1a1a'), c('Midnight', '#1f2a44')],
    description: 'The everyday essential. A flowing closed-front abaya cut from breathable premium Nida with a graceful drape and subtle gold-thread cuffs.',
    details: ['Premium Nida fabric – soft, breathable, wrinkle resistant', 'Hidden snap closure', 'Gold-thread embroidered cuffs', 'Machine washable at 30°C'],
    rating: 4.9, numReviews: 128, images: [],
  },
  {
    name: 'Emerald Butterfly Abaya', category: 'Abayas', price: 9800, oldPrice: 0, featured: true, isNew: true,
    fabric: 'Crepe Chiffon', sizes: S, colors: [c('Emerald', '#0f5a4a'), c('Forest', '#173d2f')],
    description: 'A wide butterfly silhouette in rich emerald crepe. Dramatic sleeves, effortless movement – made for Eid and evenings.',
    details: ['Butterfly cut with wide sleeves', 'Lightweight crepe chiffon', 'Matching belt included', 'Length: 54–58 inches'],
    rating: 4.8, numReviews: 64, images: [],
  },
  {
    name: 'Rose Dust Open Front Abaya', category: 'Abayas', price: 8900, oldPrice: 10500, featured: true, isNew: true,
    fabric: 'Linen Blend', sizes: S, colors: [c('Rose Dust', '#c9908a'), c('Sand', '#cdb79e')],
    description: 'A soft, modern open-front abaya in muted rose. Layer it over any outfit for an elegant, relaxed look.',
    details: ['Open-front kimono style', 'Breathable linen blend', 'Side pockets', 'Perfect for spring & summer'],
    rating: 4.7, numReviews: 41, images: [],
  },
  {
    name: 'Royal Navy Embroidered Abaya', category: 'Abayas', price: 14500, oldPrice: 17000, featured: false, isNew: false,
    fabric: 'Silk Crepe', sizes: S, colors: [c('Navy', '#1b2a49')],
    description: 'Hand-finished embroidery runs down the front panel and sleeves of this statement abaya in deep royal navy.',
    details: ['Hand-finished tonal embroidery', 'Silk crepe with luxe drape', 'Fully lined body', 'Dry clean recommended'],
    rating: 5.0, numReviews: 22, images: [],
  },
  {
    name: 'Mocha Cloud Abaya', category: 'Abayas', price: 8200, oldPrice: 0, featured: false, isNew: true,
    fabric: 'Korean Nida', sizes: S, colors: [c('Mocha', '#7a5a49'), c('Taupe', '#9b8878')],
    description: 'Warm mocha tones and a clean minimalist cut. Soft Korean Nida that never feels heavy.',
    details: ['Korean Nida – silky and light', 'Elasticated cuffs', 'Two-way zip', 'Machine washable'],
    rating: 4.8, numReviews: 53, images: [],
  },
  {
    name: 'Champagne Pearl Abaya', category: 'Abayas', price: 16800, oldPrice: 0, featured: true, isNew: false,
    fabric: 'Satin Silk', sizes: S, colors: [c('Champagne', '#d8c3a0')],
    description: 'Luminous champagne satin with pearl-detail sleeves. Our most photographed piece for weddings and celebrations.',
    details: ['Pearl-detail sleeves', 'Satin silk with soft sheen', 'Includes matching shawl', 'Dry clean only'],
    rating: 4.9, numReviews: 37, images: [],
  },
  {
    name: 'Premium Jersey Hijab', category: 'Hijabs', price: 1800, oldPrice: 2200, featured: true, isNew: false,
    fabric: 'Premium Jersey', sizes: ONE, colors: [c('Black', '#1a1a1a'), c('Dusty Rose', '#c9908a'), c('Sage', '#8fa38b'), c('Camel', '#b89773')],
    description: 'Stretchy, breathable and stays in place all day. The hijab you will reach for every morning.',
    details: ['Size: 70 x 180 cm', 'Non-slip, no-iron jersey', 'Raw edges – no fraying', 'Available in 12 colours'],
    rating: 4.9, numReviews: 310, images: [],
  },
  {
    name: 'Silk Chiffon Hijab', category: 'Hijabs', price: 2400, oldPrice: 0, featured: true, isNew: true,
    fabric: 'Silk Chiffon', sizes: ONE, colors: [c('Ivory', '#ece3d3'), c('Lilac', '#b6a3c4'), c('Mint', '#a5c9b8')],
    description: 'Feather-light chiffon with a delicate sheen that drapes beautifully and is easy to style.',
    details: ['Size: 75 x 180 cm', 'Lightweight, elegant drape', 'Hand-rolled edges', 'Great for formal wear'],
    rating: 4.8, numReviews: 96, images: [],
  },
  {
    name: 'Modal Cotton Hijab', category: 'Hijabs', price: 2100, oldPrice: 2600, featured: false, isNew: false,
    fabric: 'Modal Cotton', sizes: ONE, colors: [c('Charcoal', '#4a4a4a'), c('Terracotta', '#b5644a'), c('Olive', '#7b7a4a')],
    description: 'Ultra-soft modal cotton that is gentle on skin and perfect for hot days.',
    details: ['Size: 80 x 190 cm', 'Naturally breathable', 'Soft matte finish', 'Machine washable'],
    rating: 4.7, numReviews: 74, images: [],
  },
  {
    name: 'Satin Shimmer Hijab', category: 'Hijabs', price: 2600, oldPrice: 0, featured: false, isNew: true,
    fabric: 'Satin', sizes: ONE, colors: [c('Gold', '#c8a45c'), c('Wine', '#6d2234'), c('Teal', '#1f6b6b')],
    description: 'A soft satin shimmer for parties and Eid. Catches the light without being over the top.',
    details: ['Size: 70 x 180 cm', 'Subtle shimmer finish', 'Smooth, slip-free drape', 'Hand wash'],
    rating: 4.6, numReviews: 28, images: [],
  },
  {
    name: 'Eid Edit Abaya & Hijab Set', category: 'Sets', price: 11900, oldPrice: 14500, featured: true, isNew: true,
    fabric: 'Nida + Chiffon', sizes: S, colors: [c('Plum', '#4b2a4a'), c('Pine', '#164a3c')],
    description: 'A coordinated abaya with a matching chiffon hijab – styled and ready, nothing to think about.',
    details: ['Abaya + matching hijab', 'Nida body with chiffon sleeves', 'Gift-boxed on request', 'Limited Eid collection'],
    rating: 4.9, numReviews: 59, images: [],
  },
  {
    name: 'Everyday Cotton Set', category: 'Sets', price: 9500, oldPrice: 0, featured: false, isNew: false,
    fabric: 'Cotton Blend', sizes: S, colors: [c('Stone', '#b9a996'), c('Slate', '#56606b')],
    description: 'Easy everyday abaya paired with a soft cotton hijab. Comfortable, modest and effortlessly put together.',
    details: ['Abaya + cotton hijab', 'Soft cotton blend', 'Pockets on both sides', 'Machine washable'],
    rating: 4.7, numReviews: 33, images: [],
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    for (const p of products) await Product.create(p); // create() so slugs are generated
    console.log(`Seeded ${products.length} products`);
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
  }
})();
