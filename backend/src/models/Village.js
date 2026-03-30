const mongoose = require('mongoose');

const socialLinkSchema = new mongoose.Schema({
  platform: { type: String, required: true },
  url: { type: String, required: true },
  label: { type: String },
  type: { type: String }
});

const villageSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  villageCode: { type: String },
  areaSqKm: { type: Number },
  
  address: {
    full: { type: String, required: true },
    plus_code: { type: String },
    locality: { type: String },
    hamlet: { type: String },
    village: { type: String },
    taluka: { type: String },
    district: { type: String },
    state: { type: String },
    pincode: { type: String },
    country: { type: String, default: 'India' }
  },
  
  coordinates: {
    lat: { type: Number },
    lng: { type: Number },
    resolved: { type: Boolean, default: false }
  },

  social_links: [socialLinkSchema],
  categories: [{ type: String }],
  
  demographics: {
    population: {
      total: { type: Number, required: true },
      male: { type: Number, required: true },
      female: { type: Number, required: true }
    },
    sc_population: {
      total: { type: Number },
      male: { type: Number },
      female: { type: Number }
    },
    st_population: {
      total: { type: Number },
      male: { type: Number },
      female: { type: Number }
    },
    households: { type: Number }
  },

  literacy: {
    literate: {
      total: { type: Number },
      male: { type: Number },
      female: { type: Number }
    },
    illiterate: {
      total: { type: Number },
      male: { type: Number },
      female: { type: Number }
    }
  },

  derived: {
    literacy_rate: { type: Number },
    sc_share: { type: Number },
    st_share: { type: Number },
    sex_ratio: { type: Number },
    illiteracy_rate: { type: Number }
  },

  facilities: {
    bus: { type: Boolean, default: false },
    electricity: { type: Boolean, default: false },
    education: { type: Boolean, default: false },
    medical: { type: Boolean, default: false },
    tap_water: { type: Boolean, default: false },
    communication: { type: Boolean, default: false }
  },

  metadata: {
    data_source: { type: String },
    census_year: { type: Number },
    date_ingested: { type: Date, default: Date.now },
    ingested_by: { type: String },
    source_url: { type: String },
    confidence: { type: String },
    name_variants: [{ type: String }]
  },

  relationships: {
    sub_district: { type: String },
    district: { type: String },
    gram_panchayat: { type: String },
    assembly_constituency: { type: String },
    parliament_constituency: { type: String }
  }
}, {
  timestamps: true
});

const Village = mongoose.model('Village', villageSchema);

module.exports = Village;
