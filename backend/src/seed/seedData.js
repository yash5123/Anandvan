/**
 * Seed script for AnandVan database
 * Run with: npm run seed
 *
 * Seeds: 10 residents, 18 products, 20 gallery images, 5 sample donations
 */

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const Resident = require('../models/Resident');
const Product = require('../models/Product');
const Gallery = require('../models/Gallery');
const Donation = require('../models/Donation');
const Counter = require('../models/Counter');

//  Resident Data 
const residents = [
  {
    name: 'Kamla Bai Pawar',
    age: 62,
    condition: 'Polio survivor, master weaver',
    yearsAtAnandVan: 35,
    craftSpecialty: 'Handloom Sarees',
    bio: 'Kamla Bai has been weaving sarees at AnandVan for over three decades. Despite losing mobility in both legs to polio at age four, she found her calling at the loom. Her Paithani-inspired designs are sought after across Maharashtra. She teaches younger residents the art of handloom weaving and has trained over 20 apprentices. "My hands create what my legs cannot carry me to," she says with a warm smile.',
    photos: ['https://images.unsplash.com/photo-1594708767771-a7502209ff7e?w=400'],
    featured: true,
  },
  {
    name: 'Ramkumar Yadav',
    age: 55,
    condition: 'Visually impaired since birth, expert shawl maker',
    yearsAtAnandVan: 28,
    craftSpecialty: 'Shawls & Woolen Crafts',
    bio: 'Ramkumar has never seen the colors of the shawls he weaves, yet each piece is a masterwork of texture and warmth. Born blind, he joined AnandVan at 27 and learned to weave by touch alone. His shawls are renowned for their incredibly even tension and intricate patterns - a feat that amazes even sighted weavers. He identifies each thread by its feel and can detect a single misplaced stitch in a 2000-thread pattern.',
    photos: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400'],
    featured: true,
  },
  {
    name: 'Sunita Devi',
    age: 48,
    condition: 'Amputee (right arm), embroidery specialist',
    yearsAtAnandVan: 22,
    craftSpecialty: 'Hand Embroidery',
    bio: 'Sunita lost her right arm in a farming accident at age 16. At AnandVan, she learned to embroider with her left hand and developed a unique single-hand technique that produces delicate mirror work and thread embroidery. Her kurtis are collector\'s items. She now leads the embroidery workshop and mentors five apprentices.',
    photos: ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400'],
    featured: true,
  },
  {
    name: 'Mohan Lal Sharma',
    age: 70,
    condition: 'Leprosy-cured resident, natural dye expert',
    yearsAtAnandVan: 45,
    craftSpecialty: 'Natural Dyeing',
    bio: 'Mohan Lal is one of the earliest residents of AnandVan, arriving when the community was still young. Cured of leprosy but rejected by society, he found purpose in mastering the art of natural dyes - extracting rich colors from turmeric, indigo, marigold, and neem. Every fabric at AnandVan passes through his dye workshop. At 70, he remains the undisputed color master of the community.',
    photos: ['https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400'],
    featured: false,
  },
  {
    name: 'Priya Meshram',
    age: 34,
    condition: 'Cerebral palsy, talented designer',
    yearsAtAnandVan: 12,
    craftSpecialty: 'Pattern Design',
    bio: 'Priya joined AnandVan at 22 with limited motor control but an extraordinary eye for design. Using an adapted drawing frame, she creates the intricate patterns that are translated into weaving and embroidery motifs. Her contemporary designs blend traditional Vidarbha motifs with modern aesthetics. She has won two state-level design awards.',
    photos: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'],
    featured: false,
  },
  {
    name: 'Ganesh Rathod',
    age: 42,
    condition: 'Hearing impaired, block printing artisan',
    yearsAtAnandVan: 18,
    craftSpecialty: 'Block Printing',
    bio: 'Ganesh communicates through Indian Sign Language and his art. His block-printed dupattas and fabrics feature hand-carved wooden blocks that he designs and creates himself. Each block takes days to carve, and his precision is remarkable. In his silent world, the rhythmic thump of block on fabric is the only beat he needs.',
    photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'],
    featured: false,
  },
  {
    name: 'Lakshmi Kaur',
    age: 58,
    condition: 'Wheelchair-bound due to spinal injury, kutchwork specialist',
    yearsAtAnandVan: 30,
    craftSpecialty: 'Kutch Embroidery',
    bio: 'A spinal injury at age 20 left Lakshmi unable to walk, but her hands never stopped moving. She specializes in Kutch-style mirror embroidery - a craft she learned from a visiting artisan and then made her own. Her work has been exhibited at the Dastkar Mela in Delhi and the Kala Ghoda festival in Mumbai.',
    photos: ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400'],
    featured: false,
  },
  {
    name: 'Baburao Patil',
    age: 65,
    condition: 'Leprosy-cured, master tailor',
    yearsAtAnandVan: 40,
    craftSpecialty: 'Tailoring & Stitching',
    bio: 'Baburao is the backbone of AnandVan\'s garment production. Despite damage to his fingers from leprosy, he operates the sewing machines with adapted tools and incredible skill. He has stitched over 10,000 garments in his 40 years at AnandVan. Every piece in the shop has his quality stamp on it.',
    photos: ['https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400'],
    featured: false,
  },
  {
    name: 'Asha Kumari',
    age: 29,
    condition: 'Down syndrome, fabric sorter and assistant weaver',
    yearsAtAnandVan: 10,
    craftSpecialty: 'Fabric Sorting & Weaving Assistance',
    bio: 'Asha is the youngest member of the weaving workshop and its brightest spirit. She has an uncanny ability to sort and match fabric colors - a skill that amazes everyone. She assists senior weavers by preparing bobbins and organizing threads. Her infectious laughter is the soundtrack of the workshop.',
    photos: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'],
    featured: false,
  },
  {
    name: 'Vikram Singh',
    age: 50,
    condition: 'Lost both legs in accident, leather craft artisan',
    yearsAtAnandVan: 20,
    craftSpecialty: 'Leather Accessories',
    bio: 'Vikram lost both legs in a train accident at age 25. After years of despair, he found AnandVan and a new purpose. He specializes in handcrafted leather accessories - belts, wallets, and bags made from ethically sourced leather. His workshop is adapted for wheelchair access, and he trains other wheelchair-bound residents in leatherwork.',
    photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'],
    featured: false,
  },
];

//  Product Data 
// Products will be created after residents so we can link madeBy
const productTemplates = [
  {
    name: 'Golden Sunrise Paithani Saree',
    description: 'A breathtaking handloom Paithani-inspired saree featuring traditional peacock motifs in golden zari on a rich maroon base. Each saree takes 15-20 days to complete on the handloom.',
    price: 4500,
    category: 'Sarees',
    fabric: 'Handloom Silk Cotton',
    colors: ['Maroon', 'Gold'],
    sizes: ['Free Size'],
    images: ['/images/shop/saree.jpg'],
    madeByIndex: 0, // Kamla Bai
    stock: 3,
    featured: true,
  },
  {
    name: 'Indigo Dreams Cotton Saree',
    description: 'A naturally dyed cotton saree in deep indigo with hand-block-printed paisley borders. The indigo is extracted from natural plants grown on the AnandVan farm.',
    price: 2800,
    category: 'Sarees',
    fabric: 'Organic Cotton',
    colors: ['Indigo', 'White'],
    sizes: ['Free Size'],
    images: ['https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600'],
    madeByIndex: 0,
    stock: 5,
    featured: true,
  },
  {
    name: 'Forest Whisper Pashmina Shawl',
    description: 'A luxuriously soft pashmina shawl in forest green with hand-embroidered floral borders. Woven entirely by touch, each piece is unique - no two shawls are identical.',
    price: 3200,
    category: 'Shawls & Dupattas',
    fabric: 'Pashmina Wool Blend',
    colors: ['Forest Green', 'Cream'],
    sizes: ['Free Size'],
    images: ['https://images.unsplash.com/photo-1601244005535-a48d21d951ac?w=600'],
    madeByIndex: 1, // Ramkumar
    stock: 4,
    featured: true,
  },
  {
    name: 'Sunset Merino Wool Shawl',
    description: 'Warm merino wool shawl in sunset orange tones with hand-woven geometric patterns. Perfect for winter evenings. Naturally dyed with marigold and turmeric extracts.',
    price: 2500,
    category: 'Shawls & Dupattas',
    fabric: 'Merino Wool',
    colors: ['Orange', 'Rust'],
    sizes: ['Free Size'],
    images: ['https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=600'],
    madeByIndex: 1,
    stock: 6,
    featured: false,
  },
  {
    name: 'Mirror Work Anarkali Kurti',
    description: 'A stunning hand-embroidered Anarkali kurti with intricate mirror work on the yoke and sleeves. Made with organic cotton and naturally dyed in deep teal.',
    price: 1800,
    category: 'Kurtas & Kurtis',
    fabric: 'Organic Cotton',
    colors: ['Teal', 'Silver'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600'],
    madeByIndex: 2, // Sunita
    stock: 8,
    featured: true,
  },
  {
    name: 'Embroidered A-Line Kurti',
    description: 'Elegant A-line kurti with delicate thread embroidery along the neckline and hem. Comfortable enough for daily wear, beautiful enough for special occasions.',
    price: 1200,
    category: 'Kurtas & Kurtis',
    fabric: 'Cotton Blend',
    colors: ['Ivory', 'Gold'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['https://images.unsplash.com/photo-1583391733981-8b530be4558d?w=600'],
    madeByIndex: 2,
    stock: 12,
    featured: false,
  },
  {
    name: 'Block Print Dupatta - Marigold',
    description: 'Hand-block-printed dupatta in marigold yellow with traditional floral motifs. Each block was hand-carved from teak wood. Naturally dyed using marigold flower extract.',
    price: 800,
    category: 'Shawls & Dupattas',
    fabric: 'Mulmul Cotton',
    colors: ['Marigold', 'Brown'],
    sizes: ['Free Size'],
    images: ['/images/shop/dupatta.jpg'],
    madeByIndex: 5, // Ganesh
    stock: 15,
    featured: false,
  },
  {
    name: 'Kutch Mirror Dupatta',
    description: 'A vibrant dupatta adorned with Kutch-style mirror embroidery in traditional Rajasthani colors. Each mirror is hand-stitched with colored thread framework.',
    price: 1500,
    category: 'Shawls & Dupattas',
    fabric: 'Georgette',
    colors: ['Red', 'Blue', 'Green'],
    sizes: ['Free Size'],
    images: ['https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600'],
    madeByIndex: 6, // Lakshmi
    stock: 7,
    featured: true,
  },
  {
    name: 'Little Pearl Kids Kurta Set',
    description: 'Adorable hand-embroidered kurta set for kids (3-8 years). Soft organic cotton with delicate pearl button details and tiny mirror work accents.',
    price: 900,
    category: "Kids' Wear",
    fabric: 'Organic Cotton',
    colors: ['Light Blue', 'White'],
    sizes: ['3-4Y', '5-6Y', '7-8Y'],
    images: ['https://images.unsplash.com/photo-1519238263530-99bdd5fdbef4?w=600'],
    madeByIndex: 2,
    stock: 10,
    featured: false,
  },
  {
    name: 'Rainbow Bloom Kids Frock',
    description: 'A cheerful hand-block-printed cotton frock for girls with rainbow-colored floral prints. Naturally dyed and super soft on young skin.',
    price: 750,
    category: "Kids' Wear",
    fabric: 'Organic Cotton',
    colors: ['Multi'],
    sizes: ['2-3Y', '4-5Y', '6-7Y'],
    images: ['https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600'],
    madeByIndex: 5,
    stock: 8,
    featured: false,
  },
  {
    name: 'Handcrafted Leather Belt',
    description: 'A premium handcrafted leather belt with hand-tooled traditional motifs. Made from ethically sourced vegetable-tanned leather.',
    price: 650,
    category: 'Accessories',
    fabric: 'Genuine Leather',
    colors: ['Brown', 'Tan'],
    sizes: ['S', 'M', 'L'],
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600'],
    madeByIndex: 9, // Vikram
    stock: 20,
    featured: false,
  },
  {
    name: 'Embroidered Tote Bag',
    description: 'A spacious hand-embroidered tote bag with mirror work detailing. Perfect for shopping or as a statement piece. Lined interior with pocket.',
    price: 1100,
    category: 'Accessories',
    fabric: 'Canvas & Cotton',
    colors: ['Natural', 'Red'],
    sizes: ['Free Size'],
    images: ['/images/shop/bag.jpg'],
    madeByIndex: 6,
    stock: 10,
    featured: false,
  },
  {
    name: 'Handwoven Cotton Stole',
    description: 'A lightweight handwoven stole in earthy tones, perfect for all seasons. Made on a traditional pit loom with organic cotton yarn.',
    price: 600,
    category: 'Accessories',
    fabric: 'Cotton',
    colors: ['Earth Brown', 'Cream'],
    sizes: ['Free Size'],
    images: ['/images/shop/stole.jpg'],
    madeByIndex: 0,
    stock: 18,
    featured: false,
  },
  {
    name: 'Natural Dye Silk Scarf',
    description: 'A luxurious silk scarf dyed with natural plant extracts - turmeric yellow with indigo accents. Each scarf has unique color variations making it one-of-a-kind.',
    price: 1400,
    category: 'Accessories',
    fabric: 'Pure Silk',
    colors: ['Yellow', 'Indigo'],
    sizes: ['Free Size'],
    images: ['https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=600'],
    madeByIndex: 3, // Mohan Lal
    stock: 5,
    featured: false,
  },
  {
    name: 'Chikankari Straight Kurta',
    description: 'Elegant straight-cut kurta with delicate Chikankari-inspired hand embroidery. Made in organic cotton with natural dyes. Perfect for office or casual wear.',
    price: 1600,
    category: 'Kurtas & Kurtis',
    fabric: 'Organic Cotton',
    colors: ['White', 'Pastel Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/images/shop/kurta.jpg'],
    madeByIndex: 7, // Baburao
    stock: 10,
    featured: false,
  },
  {
    name: 'Woven Cotton Bedcover',
    description: 'Generously sized handwoven cotton bedcover crafted on traditional wooden looms at AnandVan with breathable organic yarn.',
    price: 2400,
    category: 'Home',
    fabric: 'Organic Cotton',
    colors: ['Natural', 'Terracotta'],
    sizes: ['Queen', 'King'],
    images: ['/images/shop/Bedcover.jpg'],
    madeByIndex: 0,
    stock: 6,
    featured: true,
  },
  {
    name: 'Swan and Flowers Cloth Painting',
    description: 'Original hand-painted cloth artwork depicting swans amidst blooming lotuses, created with natural pigments by AnandVan artists.',
    price: 1200,
    category: 'Cloth Painting',
    fabric: 'Handspun Cotton Canvas',
    colors: ['Ivory', 'Emerald', 'Gold'],
    sizes: ['18 x 24 in'],
    images: ['/images/shop/cloth_paint_1.jpg'],
    madeByIndex: 4, // Priya Meshram
    stock: 4,
    featured: false,
  },
  {
    name: 'Plumeria Flower Cloth Painting',
    description: 'Delicate botanical cloth painting featuring plumeria blossoms on handloom cotton, framed ready for wall display.',
    price: 900,
    category: 'Cloth Painting',
    fabric: 'Handspun Cotton Canvas',
    colors: ['Cream', 'Coral'],
    sizes: ['12 x 16 in'],
    images: ['/images/shop/cloth_paint_2.jpg'],
    madeByIndex: 4, // Priya Meshram
    stock: 5,
    featured: false,
  },
];

//  Gallery Data 
const galleryImages = [
  { imageUrl: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800', category: 'Farm Life', caption: 'The organic farm at golden hour - rows of marigold and indigo plants stretch to the horizon' },
  { imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800', category: 'Farm Life', caption: 'Fresh harvest from the AnandVan organic vegetable garden' },
  { imageUrl: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=800', category: 'Farm Life', caption: 'Sunrise over the AnandVan fields - where sustainability meets community' },
  { imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=800', category: 'Farm Life', caption: 'Natural dye plants growing in the community herbal garden' },
  { imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800', category: 'Farm Life', caption: 'The community cattle shelter - organic dairy for residents' },
  { imageUrl: 'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?w=800', category: 'Crafting', caption: 'Hands at the loom - weaving dreams one thread at a time' },
  { imageUrl: 'https://images.unsplash.com/photo-1590579491624-f98f36d4c763?w=800', category: 'Crafting', caption: 'Mirror embroidery work in progress - each mirror hand-stitched' },
  { imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800', category: 'Crafting', caption: 'Block printing workshop - centuries-old techniques alive today' },
  { imageUrl: 'https://images.unsplash.com/photo-1610030469668-74e476850e74?w=800', category: 'Crafting', caption: 'Natural dye preparation - extracting indigo from fresh leaves' },
  { imageUrl: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800', category: 'Crafting', caption: 'Quality inspection - every garment meets the AnandVan standard' },
  { imageUrl: 'https://images.unsplash.com/photo-1529543544282-6552097b8d8c?w=800', category: 'Celebrations', caption: 'Diwali celebrations at AnandVan - the community comes alive with lights' },
  { imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800', category: 'Celebrations', caption: 'Annual cultural fest - residents showcase their talents on stage' },
  { imageUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800', category: 'Celebrations', caption: 'Community potluck dinner under the stars' },
  { imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800', category: 'Celebrations', caption: 'Republic Day celebration with flag hoisting and cultural programs' },
  { imageUrl: 'https://images.unsplash.com/photo-1529543544282-6552097b8d8c?w=800', category: 'Celebrations', caption: 'Holi festival - colors of joy at AnandVan' },
  { imageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800', category: 'Daily Life', caption: 'Morning yoga session in the community garden' },
  { imageUrl: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=800', category: 'Daily Life', caption: 'Community lunch in the dining hall - everyone eats together' },
  { imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800', category: 'Daily Life', caption: 'Reading hour in the community library' },
  { imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba4637571d?w=800', category: 'Daily Life', caption: 'Evening walk along the farm paths - a daily ritual for residents' },
  { imageUrl: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=800', category: 'Daily Life', caption: 'Healthcare checkup at the community health center' },
];

//  Donation Data 
const sampleDonations = [
  { guestDonor: { name: 'Priya Sharma', email: 'priya.s@example.com' }, amount: 5000, cause: 'Healthcare', isPublic: true, message: 'For the beautiful weavers of AnandVan 🙏' },
  { guestDonor: { name: 'Rahul Mehta', email: 'rahul.m@example.com' }, amount: 2500, cause: 'Education', isPublic: true, message: 'Keep creating beautiful things!' },
  { guestDonor: { name: 'Anonymous', email: '' }, amount: 10000, cause: 'General', isPublic: true, message: '' },
  { guestDonor: { name: 'Anjali Deshmukh', email: 'anjali.d@example.com' }, amount: 1000, cause: 'Any', isPublic: true, message: 'Inspired by Ramkumar\'s story ❤️' },
  { guestDonor: { name: 'Vikash Kumar', email: 'vikash.k@example.com' }, amount: 500, cause: 'Healthcare', isPublic: false, message: '' },
];

const CATALOG_SEED_VERSION = 2;

/**
 * Idempotent one-time catalog sync for auto-deploys (Render).
 * Runs when catalogSeedVersion < CATALOG_SEED_VERSION without wiping user/admin data.
 */
const syncCatalogData = async () => {
  const versionDoc = await Counter.findById('catalogSeedVersion').lean();
  if (versionDoc && versionDoc.seq >= CATALOG_SEED_VERSION) {
    console.log('   Catalog Data  : Synced ✓');
    return;
  }

  console.log('   Catalog Data  : Syncing default residents & products...');
  const residentDocs = [];
  for (const r of residents) {
    let doc = await Resident.findOne({ name: r.name });
    if (!doc) {
      doc = await Resident.create(r);
    } else if (!doc.slug) {
      await doc.save();
    }
    residentDocs.push(doc);
  }

  for (const p of productTemplates) {
    const { madeByIndex, ...productData } = p;
    const existing = await Product.findOne({ name: productData.name });

    if (!existing) {
      await Product.create({
        ...productData,
        madeBy: residentDocs[madeByIndex]._id,
      });
    } else {
      let changed = false;
      if (
        productData.images[0]?.startsWith('/images/shop/') &&
        (!existing.images?.length || existing.images[0].startsWith('https://images.unsplash.com'))
      ) {
        existing.images = productData.images;
        changed = true;
      }
      if (!existing.slug || changed) {
        await existing.save();
      }
    }
  }

  if ((await Gallery.countDocuments()) === 0) {
    await Gallery.insertMany(galleryImages);
  }

  if ((await Donation.countDocuments()) === 0) {
    await Donation.insertMany(sampleDonations);
  }

  await Counter.findByIdAndUpdate(
    'catalogSeedVersion',
    { $set: { seq: CATALOG_SEED_VERSION } },
    { upsert: true }
  );
  console.log('   Catalog Data  : Synced ✓');
};

//  Seed Function (manual full reset via `npm run seed`)
const seedDB = async () => {
  try {
    await connectDB();
    console.log('\n🌱 Starting seed process...\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      Resident.deleteMany({}),
      Product.deleteMany({}),
      Gallery.deleteMany({}),
      Donation.deleteMany({}),
    ]);

    // Seed residents one by one so slug pre-save hooks run
    console.log('👥 Seeding residents...');
    const createdResidents = [];
    for (const r of residents) {
      createdResidents.push(await Resident.create(r));
    }
    console.log(`   ✓ ${createdResidents.length} residents created`);

    // Seed products one by one so slug pre-save hooks run
    console.log('🧵 Seeding products...');
    const createdProducts = [];
    for (const p of productTemplates) {
      const { madeByIndex, ...productData } = p;
      createdProducts.push(
        await Product.create({ ...productData, madeBy: createdResidents[madeByIndex]._id })
      );
    }
    console.log(`   ✓ ${createdProducts.length} products created`);

    // Seed gallery
    console.log('📸 Seeding gallery images...');
    const createdGallery = await Gallery.insertMany(galleryImages);
    console.log(`   ✓ ${createdGallery.length} gallery images created`);

    // Seed donations
    console.log('💛 Seeding sample donations...');
    const createdDonations = await Donation.insertMany(sampleDonations);
    console.log(`   ✓ ${createdDonations.length} donations created`);

    await Counter.findByIdAndUpdate(
      'catalogSeedVersion',
      { $set: { seq: CATALOG_SEED_VERSION } },
      { upsert: true }
    );

    console.log('\n✅ Seed complete!\n');
    console.log('Summary:');
    console.log(`   Residents : ${createdResidents.length}`);
    console.log(`   Products  : ${createdProducts.length}`);
    console.log(`   Gallery   : ${createdGallery.length}`);
    console.log(`   Donations : ${createdDonations.length}`);
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Seed failed:', error.message);
    console.error(error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = { syncCatalogData };
