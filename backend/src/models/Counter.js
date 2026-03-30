const mongoose = require('mongoose');

/**
 * Generic counter collection for auto-incrementing sequential IDs.
 * Usage: Counter.findByIdAndUpdate('orderNumber', { $inc: { seq: 1 } }, { new: true, upsert: true })
 */
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // e.g. 'orderNumber'
  seq: { type: Number, default: 0 },
});

module.exports = mongoose.model('Counter', counterSchema);
