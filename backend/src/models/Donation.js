const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    guestDonor: {
      name: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    amount: {
      type: Number,
      required: [true, 'Donation amount is required'],
      min: 1,
    },
    cause: {
      type: String,
      enum: ['Healthcare', 'Education', 'General', 'Any'],
      default: 'Any',
    },
    frequency: {
      type: String,
      enum: ['one-time', 'monthly'],
      default: 'one-time',
    },
    razorpayPaymentId: {
      type: String,
      default: '',
    },
    razorpayOrderId: {
      type: String,
      default: '',
    },
    receiptUrl: {
      type: String,
      default: '',
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    message: {
      type: String,
      default: '',
      maxlength: 500,
    },
    earmarkedResident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resident',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

donationSchema.index({ createdAt: -1 });
donationSchema.index({ donor: 1 });
donationSchema.index({ isPublic: 1, createdAt: -1 });

module.exports = mongoose.model('Donation', donationSchema);
