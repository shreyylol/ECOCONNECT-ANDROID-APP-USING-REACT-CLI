require('dotenv').config();
const mongoose = require('mongoose');
const connectDb = require('../config/db');
const WasteCategory = require('../models/WasteCategory');
const {WASTE_CATEGORIES} = require('../constants/wasteCategories');

const seedWasteCategories = async () => {
  await connectDb();

  await WasteCategory.deleteMany({});
  await WasteCategory.insertMany(
    WASTE_CATEGORIES.map((category, index) => ({
      ...category,
      colorHex: ['#0E8F68', '#1D8DA8', '#F39A3E', '#2F4858'][index % 4],
      icon: ['recycle', 'leaf', 'industry', 'seedling'][index % 4],
    })),
  );

  console.log('Waste categories seeded.');
  await mongoose.connection.close();
};

seedWasteCategories().catch(error => {
  console.error('Failed to seed waste categories', error);
  process.exit(1);
});
