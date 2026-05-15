const mongoose = require('mongoose');

const pollutionStatisticSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    industry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Industry',
    },
    wasteRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'WasteRequest',
      required: true,
      unique: true,
    },
    wasteType: {
      type: String,
      required: true,
    },
    quantityKg: {
      type: Number,
      required: true,
    },
    pollutionSavedKg: {
      type: Number,
      required: true,
    },
    collectedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {timestamps: true},
);

module.exports = mongoose.model('PollutionStatistic', pollutionStatisticSchema);
