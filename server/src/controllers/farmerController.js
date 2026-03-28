const Farmer = require("../models/Farmer");
const Scheme = require("../models/Scheme");
const { Application } = require("../models/Application");
const Feedback = require("../models/Feedback");
const { maskAadhaar } = require("../utils/format");
const { buildRecommendations } = require("../services/eligibilityService");
const { buildCallPlan } = require("../services/callPlanService");

function channelFromSmartphoneUsage(usage) {
  return usage === "good" ? "web" : "voice";
}

async function getFarmerOr404(farmerId, res) {
  const farmer = await Farmer.findById(farmerId).lean();
  if (!farmer) {
    res.status(404).json({ message: "Farmer not found" });
    return null;
  }
  return farmer;
}

async function createFarmer(req, res, next) {
  try {
    const {
      name,
      phoneNumber,
      aadhaar,
      landAreaAcres,
      state,
      district,
      caste,
      crops = [],
      annualIncomeInr,
      previouslyAllottedSchemes = [],
      smartphoneUsage,
    } = req.body;

    if (!name || !phoneNumber || !state || !district || !caste || !smartphoneUsage) {
      return res.status(400).json({ message: "Missing required farmer fields" });
    }
    if (!["good", "basic", "low", "keypad_only"].includes(smartphoneUsage)) {
      return res.status(400).json({ message: "Invalid smartphoneUsage value" });
    }
    if (Number.isNaN(Number(landAreaAcres)) || Number(landAreaAcres) < 0) {
      return res.status(400).json({ message: "Invalid landAreaAcres" });
    }
    if (Number.isNaN(Number(annualIncomeInr)) || Number(annualIncomeInr) < 0) {
      return res.status(400).json({ message: "Invalid annualIncomeInr" });
    }

    const farmer = await Farmer.create({
      name,
      phoneNumber,
      aadhaarMasked: maskAadhaar(aadhaar),
      landAreaAcres,
      state,
      district,
      caste,
      crops,
      annualIncomeInr,
      previouslyAllottedSchemes,
      smartphoneUsage,
      channelPreference: channelFromSmartphoneUsage(smartphoneUsage),
    });

    res.status(201).json(farmer);
  } catch (error) {
    next(error);
  }
}

async function getFarmer(req, res, next) {
  try {
    const farmer = await Farmer.findById(req.params.farmerId).lean();
    if (!farmer) {
      return res.status(404).json({ message: "Farmer not found" });
    }
    return res.json(farmer);
  } catch (error) {
    return next(error);
  }
}

async function getRecommendations(req, res, next) {
  try {
    const farmer = await getFarmerOr404(req.params.farmerId, res);
    if (!farmer) {
      return undefined;
    }

    const schemes = await Scheme.find().lean();
    const recommendations = buildRecommendations(farmer, schemes);
    return res.json(recommendations);
  } catch (error) {
    return next(error);
  }
}

async function createApplication(req, res, next) {
  try {
    const farmer = await getFarmerOr404(req.params.farmerId, res);
    if (!farmer) {
      return undefined;
    }

    const { schemeId, status = "interested", applicationNumber = null, notes = null } = req.body;
    if (!schemeId) {
      return res.status(400).json({ message: "schemeId is required" });
    }
    if (!["interested", "documents_collected", "applied", "under_review", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid application status" });
    }
    const exists = await Scheme.findOne({ schemeId }).lean();
    if (!exists) {
      return res.status(400).json({ message: "Unknown schemeId" });
    }

    const application = await Application.create({
      farmerId: farmer._id,
      schemeId,
      status,
      applicationNumber,
      notes,
    });
    return res.status(201).json(application);
  } catch (error) {
    return next(error);
  }
}

async function listApplications(req, res, next) {
  try {
    const farmer = await getFarmerOr404(req.params.farmerId, res);
    if (!farmer) {
      return undefined;
    }
    const entries = await Application.find({ farmerId: farmer._id }).sort({ createdAt: -1 }).lean();
    return res.json(entries);
  } catch (error) {
    return next(error);
  }
}

async function updateApplication(req, res, next) {
  try {
    const farmer = await getFarmerOr404(req.params.farmerId, res);
    if (!farmer) {
      return undefined;
    }
    const updates = {};
    const { status, applicationNumber, notes } = req.body;
    if (typeof status !== "undefined") {
      updates.status = status;
    }
    if (typeof applicationNumber !== "undefined") {
      updates.applicationNumber = applicationNumber;
    }
    if (typeof notes !== "undefined") {
      updates.notes = notes;
    }

    const updated = await Application.findOneAndUpdate(
      { _id: req.params.applicationId, farmerId: farmer._id },
      { $set: updates },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: "Application not found" });
    }
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

async function createFeedback(req, res, next) {
  try {
    const farmer = await getFarmerOr404(req.params.farmerId, res);
    if (!farmer) {
      return undefined;
    }

    const { schemeId, satisfactionScore, comment = null, wantsFutureSuggestions = true } = req.body;
    if (!schemeId) {
      return res.status(400).json({ message: "schemeId is required" });
    }
    const score = Number(satisfactionScore);
    if (Number.isNaN(score) || score < 1 || score > 5) {
      return res.status(400).json({ message: "satisfactionScore must be between 1 and 5" });
    }
    const exists = await Scheme.findOne({ schemeId }).lean();
    if (!exists) {
      return res.status(400).json({ message: "Unknown schemeId" });
    }

    const feedback = await Feedback.create({
      farmerId: farmer._id,
      schemeId,
      satisfactionScore: score,
      comment,
      wantsFutureSuggestions,
    });
    return res.status(201).json(feedback);
  } catch (error) {
    return next(error);
  }
}

async function getCallPlan(req, res, next) {
  try {
    const farmer = await getFarmerOr404(req.params.farmerId, res);
    if (!farmer) {
      return undefined;
    }
    if (farmer.channelPreference !== "voice") {
      return res
        .status(400)
        .json({ message: "Call plan is applicable for low-digital/keypad users only" });
    }

    const schemes = await Scheme.find().lean();
    const recommendations = buildRecommendations(farmer, schemes);
    const plan = buildCallPlan(farmer, recommendations);
    return res.json(plan);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createFarmer,
  getFarmer,
  getRecommendations,
  createApplication,
  listApplications,
  updateApplication,
  createFeedback,
  getCallPlan,
};
