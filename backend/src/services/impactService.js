const impactFactors = {
  Plastic: 2.8,
  Paper: 1.7,
  Glass: 1.2,
  Metal: 3.1,
  Organic: 1.1,
  Textile: 2.0,
  'E-Waste': 4.2,
  Biomedical: 3.6,
  Construction: 1.4,
  Battery: 4.8,
  Rubber: 2.3,
};

module.exports = {
  estimatePollutionSavedKg(wasteType, quantityKg) {
    const factor = impactFactors[wasteType] || 1.5;
    return Number((factor * quantityKg).toFixed(2));
  },
};
