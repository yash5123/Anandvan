const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    publicId: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['Farm Life', 'Crafting', 'Celebrations', 'Daily Life'],
      required: true,
    },
    caption: {
      type: String,
      default: '',
      maxlength: 300,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

gallerySchema.index({ category: 1 });

module.exports = mongoose.model('Gallery', gallerySchema);
