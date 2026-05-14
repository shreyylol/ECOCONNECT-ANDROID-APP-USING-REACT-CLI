const Industry = require('../models/Industry');
const haversine = require('../utils/haversine');

exports.getNearbyIndustries = async (req, res, next) => {
  try {
    const {category, latitude, longitude} = req.query;

    const industries = await Industry.find({
      supportedWasteTypes: category,
    });

    const enriched = industries
      .map(industry => ({
        ...industry.toObject(),
        distanceKm: haversine(
          {latitude: Number(latitude), longitude: Number(longitude)},
          industry.location,
        ),
      }))
      .sort((left, right) => left.distanceKm - right.distanceKm);

    res.json({industries: enriched});
  } catch (error) {
    next(error);
  }
};

exports.getIndustryById = async (req, res, next) => {
  try {
    const industry = await Industry.findById(req.params.industryId);
    if (!industry) {
      const error = new Error('Industry not found.');
      error.statusCode = 404;
      throw error;
    }

    res.json({industry});
  } catch (error) {
    next(error);
  }
};
