const mongoose = require('mongoose');
const { createUniqueSlug } = require('../utils/slugify');

const residentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Resident name is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: 1,
    },
    condition: {
      type: String,
      required: true,
      trim: true,
    },
    yearsAtAnandVan: {
      type: Number,
      default: 0,
    },
    craftSpecialty: {
      type: String,
      required: true,
      trim: true,
    },
    bio: {
      type: String,
      default: '',
    },
    photos: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: populate products made by this resident
residentSchema.virtual('products', {
  ref: 'Product',
  localField: '_id',
  foreignField: 'madeBy',
});

// Auto-generate unique slug when name changes or slug is missing
residentSchema.pre('save', async function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = await createUniqueSlug(this.name, this.constructor, this._id);
  }
  next();
});

// Text index for search
residentSchema.index({ name: 'text', craftSpecialty: 'text', bio: 'text' });

module.exports = mongoose.model('Resident', residentSchema);
