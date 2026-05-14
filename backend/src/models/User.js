const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ['user', 'industry'],
      default: 'user',
    },
    avatarLabel: {
      type: String,
      required: true,
    },
    companyName: String,
    whatsappNumber: String,
    address: String,
    location: {
      latitude: Number,
      longitude: Number,
    },
    supportedWasteTypes: [String],
  },
  {timestamps: true},
);

module.exports = mongoose.model('User', userSchema);
