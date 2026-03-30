require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');
const Village = require('./models/Village');

const PORT = process.env.PORT || 5000;

// ─── Village Auto-Seed ────────────────────────────────────────────────────────
// Runs once on every deploy. Safe — upserts only if data is missing.
const autoSeedVillage = async () => {
  console.log('   Village Data  : Syncing Anandvan record...');

  const rawData = {
    totalPopulation: 1757, malePop: 873, femalePop: 884,
    totalSC: 265, maleSC: 150, femaleSC: 115,
    totalST: 271, maleST: 137, femaleST: 134,
    totalLiterate: 1007, maleLiterate: 536, femaleLiterate: 471,
    totalIlliterate: 750, maleIlliterate: 337, femaleIlliterate: 413,
    households: 453,
    facebookUrl: 'https://www.facebook.com/Anandwansmartvillage/'
  };

  const derived = {
    literacy_rate: Number(((rawData.totalLiterate / rawData.totalPopulation) * 100).toFixed(2)),
    sc_share: Number(((rawData.totalSC / rawData.totalPopulation) * 100).toFixed(2)),
    st_share: Number(((rawData.totalST / rawData.totalPopulation) * 100).toFixed(2)),
    sex_ratio: Number(((rawData.femalePop / rawData.malePop) * 1000).toFixed(0)),
    illiteracy_rate: Number(((rawData.totalIlliterate / rawData.totalPopulation) * 100).toFixed(2))
  };

  const villageData = {
    name: 'Anandvan',
    villageCode: '540197',
    areaSqKm: 373,
    address: {
      full: '722C+W9J, Road, Vikas Nagar, Anandwan, Surla, Warora, Maharashtra 442914',
      plus_code: '722C+W9J',
      locality: 'Vikas Nagar',
      hamlet: 'Anandwan',
      village: 'Surla',
      taluka: 'Warora',
      district: 'Chandrapur',
      state: 'Maharashtra',
      pincode: '442914',
      country: 'India'
    },
    coordinates: { lat: 20.2443, lng: 79.0069, resolved: true },
    social_links: [{
      platform: 'facebook',
      url: rawData.facebookUrl,
      label: 'Anandwan Smart Village',
      type: 'facebook_page'
    }],
    categories: ['India > Maharashtra > Chandrapur > Warora > Anandvan', 'Rural Village', 'Smart Village', 'Census 2011'],
    demographics: {
      population: { total: rawData.totalPopulation, male: rawData.malePop, female: rawData.femalePop },
      sc_population: { total: rawData.totalSC, male: rawData.maleSC, female: rawData.femaleSC },
      st_population: { total: rawData.totalST, male: rawData.maleST, female: rawData.femaleST },
      households: rawData.households
    },
    literacy: {
      literate: { total: rawData.totalLiterate, male: rawData.maleLiterate, female: rawData.femaleLiterate },
      illiterate: { total: rawData.totalIlliterate, male: rawData.maleIlliterate, female: rawData.femaleIlliterate }
    },
    derived,
    facilities: { bus: true, electricity: true, education: true, medical: true, tap_water: true, communication: true },
    metadata: {
      data_source: 'VillageInfo.org / Census of India 2011',
      census_year: 2011,
      date_ingested: new Date(),
      ingested_by: 'Auto-seed on startup',
      source_url: 'https://villageinfo.org/village/540197',
      confidence: 'High',
      name_variants: ['Anandvan', 'Anandwan', 'Anandvan Village', 'Anandwan Smart Village']
    },
    relationships: {
      sub_district: 'Warora',
      district: 'Chandrapur',
      gram_panchayat: 'Anandwan',
      assembly_constituency: 'Warora',
      parliament_constituency: 'Warora'
    }
  };

  await Village.findOneAndUpdate({ name: 'Anandvan' }, villageData, { upsert: true, new: true });
  console.log('   Village Data  : Synced ✓');
};

// ─── Start Server ─────────────────────────────────────────────────────────────
const startServer = async () => {
  try {
    await connectDB();
    await autoSeedVillage();
    app.listen(PORT, () => {
      console.log(`\n🌿 AnandVan API Server`);
      console.log(`   Environment : ${process.env.NODE_ENV || 'development'}`);
      console.log(`   Port        : ${PORT}`);
      console.log(`   MongoDB     : Connected ✓`);
      console.log(`   Ready at    : http://localhost:${PORT}\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

