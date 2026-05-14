const mongoose = require('mongoose');

const industrySchema = new mongoose.Schema(
  {
    ownerUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    address: String,
    whatsappNumber: {
      type: String,
      required: true,
    },
    supportedWasteTypes: {
      type: [String],
      default: [],
    },
    location: {
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },
    rating: {
      type: Number,
      default: 4.5,
    },
  },
  {timestamps: true},
);

module.exports = mongoose.model('Industry', industrySchema);
