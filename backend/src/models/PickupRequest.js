const mongoose = require('mongoose');

const pickupRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    industry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Industry',
      required: true,
    },
    wasteType: {
      type: String,
      required: true,
    },
    quantityKg: {
      type: Number,
      required: true,
    },
    notes: String,
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'completed'],
      default: 'pending',
    },
    pickupLocation: {
      latitude: Number,
      longitude: Number,
    },
    estimatedPollutionSavedKg: {
      type: Number,
      default: 0,
    },
    whatsappNotification: {
      number: String,
      message: String,
      openedByUser: {
        type: Boolean,
        default: false,
      },
    },
  },
  {timestamps: true},
);

module.exports = mongoose.model('PickupRequest', pickupRequestSchema);
