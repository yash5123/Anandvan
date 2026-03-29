const mongoose = require('mongoose');
const slugify = require('slugify');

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

// Auto-generate slug before save
residentSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

// Ensure slug uniqueness
residentSchema.pre('save', async function (next) {
  if (this.isModified('slug') || this.isNew) {
    const existingSlug = await this.constructor.findOne({
      slug: this.slug,
      _id: { $ne: this._id },
    });
    if (existingSlug) {
      this.slug = `${this.slug}-${Date.now().toString(36)}`;
    }
  }
  next();
});

// Text index for search
residentSchema.index({ name: 'text', craftSpecialty: 'text', bio: 'text' });

module.exports = mongoose.model('Resident', residentSchema);
