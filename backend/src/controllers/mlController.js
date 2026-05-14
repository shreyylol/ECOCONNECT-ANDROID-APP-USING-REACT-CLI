const {classifyWasteImage} = require('../services/ecoSavvyService');

exports.classifyWaste = async (req, res, next) => {
  try {
    const result = await classifyWasteImage(req.file);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
