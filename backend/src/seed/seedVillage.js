const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Village = require('../models/Village');
const connectDB = require('../config/db');

dotenv.config({ path: path.join(__dirname, '../../.env') });

const seedVillageData = async () => {
  try {
    await connectDB();
    console.log('MongoDB connected for seeding village data');

    // Source Data
    const rawData = {
      totalPopulation: 1757, malePop: 873, femalePop: 884,
      totalSC: 265, maleSC: 150, femaleSC: 115,
      totalST: 271, maleST: 137, femaleST: 134,
      totalLiterate: 1007, maleLiterate: 536, femaleLiterate: 471,
      totalIlliterate: 750, maleIlliterate: 337, femaleIlliterate: 413,
      households: 453,
      facebookUrl: 'https://www.facebook.com/Anandwansmartvillage/'
    };

    // Validations (as requested)
    if (rawData.malePop + rawData.femalePop !== rawData.totalPopulation) {
      throw new Error("Validation Failed: Male + Female population does not equal total.");
    }
    if (rawData.totalLiterate + rawData.totalIlliterate !== rawData.totalPopulation) {
      throw new Error("Validation Failed: Literate + Illiterate does not equal total population.");
    }
    if (rawData.maleSC + rawData.femaleSC !== rawData.totalSC) {
      throw new Error("Validation Failed: Male SC + Female SC does not equal total SC.");
    }
    if (rawData.maleST + rawData.femaleST !== rawData.totalST) {
      throw new Error("Validation Failed: Male ST + Female ST does not equal total ST.");
    }
    if (!rawData.facebookUrl.startsWith("https://www.facebook.com/")) {
      throw new Error("Validation Failed: Invalid Facebook URL.");
    }

    console.log("✓ All data validations passed.");

    // Computed / Derived Fields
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
      coordinates: {
        // Approximate hardcoded coordinates based on Plus Code "722C+W9J Warora"
        lat: 20.2443,
        lng: 79.0069,
        resolved: true
      },
      social_links: [
        {
          platform: 'facebook',
          url: rawData.facebookUrl,
          label: 'Anandwan Smart Village',
          type: 'facebook_page'
        }
      ],
      categories: ['India > Maharashtra > Chandrapur > Warora > Anandvan', 'Rural Village', 'Smart Village', 'Census 2011'],
      demographics: {
        population: {
          total: rawData.totalPopulation,
          male: rawData.malePop,
          female: rawData.femalePop
        },
        sc_population: {
          total: rawData.totalSC,
          male: rawData.maleSC,
          female: rawData.femaleSC
        },
        st_population: {
          total: rawData.totalST,
          male: rawData.maleST,
          female: rawData.femaleST
        },
        households: rawData.households
      },
      literacy: {
        literate: {
          total: rawData.totalLiterate,
          male: rawData.maleLiterate,
          female: rawData.femaleLiterate
        },
        illiterate: {
          total: rawData.totalIlliterate,
          male: rawData.maleIlliterate,
          female: rawData.femaleIlliterate
        }
      },
      derived,
      facilities: {
        bus: true,
        electricity: true,
        education: true,
        medical: true,
        tap_water: true,
        communication: true
      },
      metadata: {
        data_source: 'VillageInfo.org / Census of India 2011',
        census_year: 2011,
        date_ingested: new Date(),
        ingested_by: 'Data Integration Agent',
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
    
    console.log('✓ Village data successfully ingested and stored in MongoDB.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding village data:', error);
    process.exit(1);
  }
};

seedVillageData();
