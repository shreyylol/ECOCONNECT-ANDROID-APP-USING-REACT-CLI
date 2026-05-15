const {IMPACT_BY_CATEGORY} = require('../constants/wasteCategories');

module.exports = {
  estimatePollutionSavedKg(wasteType, quantityKg) {
    const factor = IMPACT_BY_CATEGORY[wasteType] || 1.5;
    return Number((factor * quantityKg).toFixed(2));
  },
};
