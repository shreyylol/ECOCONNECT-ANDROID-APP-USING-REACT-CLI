const WasteRequest = require('../models/WasteRequest');
const Industry = require('../models/Industry');
const PollutionStatistic = require('../models/PollutionStatistic');
const {estimatePollutionSavedKg} = require('../services/impactService');
const {buildPickupMessage, buildWhatsappUrl} = require('../services/whatsappService');

const populateRequest = query =>
  query.populate('user', 'fullName email phone').populate('industry', 'companyName whatsappNumber');

exports.createRequest = async (req, res, next) => {
  try {
    const {industryId, wasteType, quantityKg, notes, location, classificationSource = 'manual'} = req.body;
    const industry = await Industry.findById(industryId);
    if (!industry) {
      const error = new Error('Selected industry was not found.');
      error.statusCode = 404;
      throw error;
    }

    const rawMessage = buildPickupMessage({
      user: req.user,
      wasteType,
      quantityKg,
      notes,
      location,
      industryName: industry.companyName,
    });

    const request = await WasteRequest.create({
      user: req.user._id,
      industry: industry._id,
      wasteType,
      quantityKg,
      notes,
      pickupLocation: location,
      estimatedPollutionSavedKg: estimatePollutionSavedKg(wasteType, quantityKg),
      classificationSource,
      whatsappNotification: {
        number: industry.whatsappNumber,
        message: rawMessage,
        openedByUser: true,
        sentAt: new Date(),
      },
      statusHistory: [
        {
          status: 'pending',
          note: 'Pickup request created by user.',
          updatedByRole: 'user',
        },
      ],
    });

    res.status(201).json({
      request: await populateRequest(WasteRequest.findById(request._id)),
      whatsappUrl: buildWhatsappUrl(industry.whatsappNumber, rawMessage),
      notification: {
        channel: 'whatsapp',
        targetNumber: industry.whatsappNumber,
        messagePreview: rawMessage,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserRequests = async (req, res, next) => {
  try {
    const requests = await populateRequest(
      WasteRequest.find({user: req.user._id}).sort({createdAt: -1}),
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
      WasteRequest.find({industry: industry._id}).sort({createdAt: -1}),
    );
    res.json({requests});
  } catch (error) {
    next(error);
  }
};

exports.getRequestById = async (req, res, next) => {
  try {
    const request = await populateRequest(WasteRequest.findById(req.params.requestId));
    if (!request) {
      const error = new Error('Pickup request not found.');
      error.statusCode = 404;
      throw error;
    }

    const isOwner = String(request.user?._id) === String(req.user._id);
    const industry = req.user.role === 'industry' ? await Industry.findOne({ownerUser: req.user._id}) : null;
    const isIndustryOwner = industry && String(request.industry?._id) === String(industry._id);

    if (!isOwner && !isIndustryOwner) {
      const error = new Error('You are not allowed to view this pickup request.');
      error.statusCode = 403;
      throw error;
    }

    res.json({request});
  } catch (error) {
    next(error);
  }
};

exports.updateRequestStatus = async (req, res, next) => {
  try {
    const industry = await Industry.findOne({ownerUser: req.user._id});
    const request = await WasteRequest.findById(req.params.requestId);

    if (!industry || !request || String(request.industry) !== String(industry._id)) {
      const error = new Error('Pickup request not found for this industry.');
      error.statusCode = 404;
      throw error;
    }

    request.status = req.body.status;
    request.statusHistory.push({
      status: req.body.status,
      note: `Request ${req.body.status} by industry.`,
      updatedByRole: 'industry',
    });
    await request.save();

    res.json({request: await populateRequest(WasteRequest.findById(request._id))});
  } catch (error) {
    next(error);
  }
};

exports.completeRequest = async (req, res, next) => {
  try {
    const industry = await Industry.findOne({ownerUser: req.user._id});
    const request = await WasteRequest.findById(req.params.requestId);

    if (!industry || !request || String(request.industry) !== String(industry._id)) {
      const error = new Error('Pickup request not found for this industry.');
      error.statusCode = 404;
      throw error;
    }

    request.status = 'completed';
    request.statusHistory.push({
      status: 'completed',
      note: 'Waste collection completed by industry.',
      updatedByRole: 'industry',
    });
    await request.save();

    await PollutionStatistic.findOneAndUpdate(
      {wasteRequest: request._id},
      {
        user: request.user,
        industry: request.industry,
        wasteRequest: request._id,
        wasteType: request.wasteType,
        quantityKg: request.quantityKg,
        pollutionSavedKg: request.estimatedPollutionSavedKg,
        collectedAt: new Date(),
      },
      {upsert: true, new: true, setDefaultsOnInsert: true},
    );

    res.json({request: await populateRequest(WasteRequest.findById(request._id))});
  } catch (error) {
    next(error);
  }
};
