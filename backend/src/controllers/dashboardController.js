const Industry = require('../models/Industry');
const WasteRequest = require('../models/WasteRequest');
const PollutionStatistic = require('../models/PollutionStatistic');

const summarize = (requests, pollutionStats = []) => {
  const pollutionControlledKg = pollutionStats.reduce((sum, item) => sum + item.pollutionSavedKg, 0);
  const totalWasteCollectedKg = pollutionStats.reduce((sum, item) => sum + item.quantityKg, 0);
  const topCategories = pollutionStats.reduce((accumulator, stat) => {
    accumulator[stat.wasteType] = (accumulator[stat.wasteType] || 0) + stat.quantityKg;
    return accumulator;
  }, {});

  return {
    completedRequests: requests.filter(item => item.status === 'completed').length,
    acceptedRequests: requests.filter(item => item.status === 'accepted').length,
    rejectedRequests: requests.filter(item => item.status === 'rejected').length,
    pendingRequests: requests.filter(item => item.status === 'pending').length,
    pollutionControlledKg: Number(pollutionControlledKg.toFixed(2)),
    totalWasteCollectedKg: Number(totalWasteCollectedKg.toFixed(2)),
    topCategories: Object.entries(topCategories)
      .sort((left, right) => right[1] - left[1])
      .slice(0, 3)
      .map(([wasteType, quantityKg]) => ({wasteType, quantityKg})),
  };
};

exports.getUserDashboard = async (req, res, next) => {
  try {
    const [requests, pollutionStats] = await Promise.all([
      WasteRequest.find({user: req.user._id}),
      PollutionStatistic.find({user: req.user._id}).sort({collectedAt: -1}),
    ]);
    res.json({
      ...summarize(requests, pollutionStats),
      recentImpact: pollutionStats.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};

exports.getIndustryDashboard = async (req, res, next) => {
  try {
    const industry = await Industry.findOne({ownerUser: req.user._id});
    if (!industry) {
      const error = new Error('Industry profile not found.');
      error.statusCode = 404;
      throw error;
    }

    const [requests, pollutionStats] = await Promise.all([
      WasteRequest.find({industry: industry._id}),
      PollutionStatistic.find({industry: industry._id}).sort({collectedAt: -1}),
    ]);

    res.json({
      ...summarize(requests, pollutionStats),
      recentImpact: pollutionStats.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};
