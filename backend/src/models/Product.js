const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: ['Sarees', 'Kurtas & Kurtis', 'Shawls & Dupattas', "Kids' Wear", 'Accessories'],
    },
    fabric: {
      type: String,
      default: '',
    },
    colors: {
      type: [String],
      default: [],
    },
    sizes: {
      type: [String],
      default: [],
    },
    images: {
      type: [String],
      default: [],
    },
    madeBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resident',
      required: true,
    },
    stock: {
      type: Number,
      default: 1,
      min: 0,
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

// Auto-generate slug before save
productSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

// Ensure slug uniqueness
productSchema.pre('save', async function (next) {
  if (this.isModified('slug') || this.isNew) {
    const existing = await this.constructor.findOne({
      slug: this.slug,
      _id: { $ne: this._id },
    });
    if (existing) {
      this.slug = `${this.slug}-${Date.now().toString(36)}`;
    }
  }
  next();
});

// Text index for search
productSchema.index({ name: 'text', description: 'text', fabric: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ madeBy: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);
