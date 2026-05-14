const Industry = require('../models/Industry');
const PickupRequest = require('../models/PickupRequest');

const summarize = requests => ({
  completedRequests: requests.filter(item => item.status === 'completed').length,
  acceptedRequests: requests.filter(item => item.status === 'accepted').length,
  rejectedRequests: requests.filter(item => item.status === 'rejected').length,
  pendingRequests: requests.filter(item => item.status === 'pending').length,
  pollutionControlledKg: requests
    .filter(item => item.status === 'completed')
    .reduce((sum, item) => sum + item.estimatedPollutionSavedKg, 0),
});

exports.getUserDashboard = async (req, res, next) => {
  try {
    const requests = await PickupRequest.find({user: req.user._id});
    res.json(summarize(requests));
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

    const requests = await PickupRequest.find({industry: industry._id});
    res.json(summarize(requests));
  } catch (error) {
    next(error);
  }
};
