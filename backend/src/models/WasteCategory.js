const mongoose = require('mongoose');

const wasteCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    impactFactor: {
      type: Number,
      required: true,
      default: 1,
    },
    colorHex: {
      type: String,
      default: '#0E8F68',
    },
    icon: {
      type: String,
      default: 'recycle',
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {timestamps: true},
);

module.exports = mongoose.model('WasteCategory', wasteCategorySchema);
