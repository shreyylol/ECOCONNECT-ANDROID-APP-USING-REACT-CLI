require('dotenv').config();
const connectDb = require('../config/db');
const Industry = require('../models/Industry');

const industries = [
  {
    companyName: 'GreenLoop Plastics',
    description: 'Specialized in post-consumer plastics, rigid packaging, and reusable polymer streams.',
    address: 'Koramangala, Bengaluru',
    whatsappNumber: '919900000001',
    supportedWasteTypes: ['Plastic', 'Rubber'],
    location: {latitude: 12.9352, longitude: 77.6245},
    rating: 4.8,
  },
  {
    companyName: 'Metro Paper Recovery',
    description: 'Collects office paper, cardboard, and mixed dry paper for reuse.',
    address: 'Indiranagar, Bengaluru',
    whatsappNumber: '919900000002',
    supportedWasteTypes: ['Paper', 'Textile'],
    location: {latitude: 12.9784, longitude: 77.6408},
    rating: 4.5,
  },
  {
    companyName: 'Urban E-Cycle',
    description: 'Handles electronics, batteries, and material recovery from hazardous consumer devices.',
    address: 'HSR Layout, Bengaluru',
    whatsappNumber: '919900000003',
    supportedWasteTypes: ['E-Waste', 'Battery', 'Metal'],
    location: {latitude: 12.9116, longitude: 77.6474},
    rating: 4.9,
  },
  {
    companyName: 'BioHarvest Composting',
    description: 'Accepts organic and food-based waste for industrial composting.',
    address: 'Yelahanka, Bengaluru',
    whatsappNumber: '919900000004',
    supportedWasteTypes: ['Organic', 'Biomedical'],
    location: {latitude: 13.1005, longitude: 77.5963},
    rating: 4.4,
  },
  {
    companyName: 'BuildBack Materials',
    description: 'Recovers metal, glass, and construction debris for secondary production use.',
    address: 'Peenya, Bengaluru',
    whatsappNumber: '919900000005',
    supportedWasteTypes: ['Construction', 'Glass', 'Metal'],
    location: {latitude: 13.0322, longitude: 77.5186},
    rating: 4.6,
  },
];

const seed = async () => {
  await connectDb();
  await Industry.deleteMany({});
  await Industry.insertMany(industries);
  console.log('Seeded industries');
  process.exit(0);
};

seed().catch(error => {
  console.error('Seeding failed', error);
  process.exit(1);
});
