const mongoose = require('mongoose');

const wasteRequestSchema = new mongoose.Schema(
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
      address: String,
    },
    estimatedPollutionSavedKg: {
      type: Number,
      default: 0,
    },
    classificationSource: {
      type: String,
      enum: ['ai', 'manual'],
      default: 'manual',
    },
    whatsappNotification: {
      number: String,
      message: String,
      openedByUser: {
        type: Boolean,
        default: false,
      },
      sentAt: Date,
    },
    statusHistory: [
      {
        status: {
          type: String,
          enum: ['pending', 'accepted', 'rejected', 'completed'],
          required: true,
        },
        note: String,
        updatedByRole: {
          type: String,
          enum: ['user', 'industry', 'system'],
          default: 'system',
        },
        updatedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {timestamps: true},
);

module.exports = mongoose.model('WasteRequest', wasteRequestSchema);
