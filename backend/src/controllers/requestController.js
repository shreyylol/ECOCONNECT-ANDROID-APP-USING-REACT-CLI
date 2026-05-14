const PickupRequest = require('../models/PickupRequest');
const Industry = require('../models/Industry');
const {estimatePollutionSavedKg} = require('../services/impactService');

const populateRequest = query =>
  query.populate('user', 'fullName email phone').populate('industry', 'companyName whatsappNumber');

exports.createRequest = async (req, res, next) => {
  try {
    const {industryId, wasteType, quantityKg, notes, location} = req.body;
    const industry = await Industry.findById(industryId);
    if (!industry) {
      const error = new Error('Selected industry was not found.');
      error.statusCode = 404;
      throw error;
    }

    const rawMessage = `EcoConnect pickup request:
User: ${req.user.fullName}
Waste: ${wasteType}
Quantity: ${quantityKg} kg
Notes: ${notes || 'None'}
Location: ${location.latitude}, ${location.longitude}`;

    const request = await PickupRequest.create({
      user: req.user._id,
      industry: industry._id,
      wasteType,
      quantityKg,
      notes,
      pickupLocation: location,
      estimatedPollutionSavedKg: estimatePollutionSavedKg(wasteType, quantityKg),
      whatsappNotification: {
        number: industry.whatsappNumber,
        message: rawMessage,
        openedByUser: true,
      },
    });

    res.status(201).json({
      request: await populateRequest(PickupRequest.findById(request._id)),
      whatsappUrl: `https://wa.me/${industry.whatsappNumber}?text=${encodeURIComponent(rawMessage)}`,
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserRequests = async (req, res, next) => {
  try {
    const requests = await populateRequest(
      PickupRequest.find({user: req.user._id}).sort({createdAt: -1}),
    );
    res.json({requests});
  } catch (error) {
    next(error);
  }
};

exports.getIndustryRequests = async (req, res, next) => {
  try {
    const industry = await Industry.findOne({ownerUser: req.user._id});
    if (!industry) {
      const error = new Error('Industry profile not found for this account.');
      error.statusCode = 404;
      throw error;
    }

    const requests = await populateRequest(
      PickupRequest.find({industry: industry._id}).sort({createdAt: -1}),
    );
    res.json({requests});
  } catch (error) {
    next(error);
  }
};

exports.updateRequestStatus = async (req, res, next) => {
  try {
    const industry = await Industry.findOne({ownerUser: req.user._id});
    const request = await PickupRequest.findById(req.params.requestId);

    if (!industry || !request || String(request.industry) !== String(industry._id)) {
      const error = new Error('Pickup request not found for this industry.');
      error.statusCode = 404;
      throw error;
    }

    request.status = req.body.status;
    await request.save();

    res.json({request: await populateRequest(PickupRequest.findById(request._id))});
  } catch (error) {
    next(error);
  }
};

exports.completeRequest = async (req, res, next) => {
  try {
    const industry = await Industry.findOne({ownerUser: req.user._id});
    const request = await PickupRequest.findById(req.params.requestId);

    if (!industry || !request || String(request.industry) !== String(industry._id)) {
      const error = new Error('Pickup request not found for this industry.');
      error.statusCode = 404;
      throw error;
    }

    request.status = 'completed';
    await request.save();

    res.json({request: await populateRequest(PickupRequest.findById(request._id))});
  } catch (error) {
    next(error);
  }
};
