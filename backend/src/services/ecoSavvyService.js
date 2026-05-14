const {WASTE_FALLBACKS} = require('../utils/wasteFallbacks');

module.exports = {
  async classifyWasteImage(file) {
    if (!file) {
      throw new Error('Image file is required for classification.');
    }

    const originalName = (file.originalname || '').toLowerCase();
    const match = WASTE_FALLBACKS.find(item => originalName.includes(item.keyword));

    return {
      predictedCategory: match?.category || 'Plastic',
      modelSource:
        'EcoSavvy adapter fallback. Replace this service with the cloned EcoSavvy inference pipeline for production use.',
    };
  },
};
