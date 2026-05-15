const WasteCategory = require('../models/WasteCategory');
const {WASTE_CATEGORIES} = require('../constants/wasteCategories');

exports.getCategories = async (_req, res, next) => {
  try {
    let categories = await WasteCategory.find({active: true}).sort({name: 1});

    if (!categories.length) {
      categories = WASTE_CATEGORIES;
    }

    res.json({categories});
  } catch (error) {
    next(error);
  }
};
