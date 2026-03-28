const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema(
  {
    schemeId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    benefits: { type: [String], default: [] },
    deadline: { type: Date, default: null },
    requiredDocuments: { type: [String], default: [] },
    applicationLink: { type: String, default: null },
    applyVia: { type: [String], default: [] },
    typicalServiceChargeInr: { type: Number, default: 0 },
    states: { type: [String], default: [] },
    districts: { type: [String], default: [] },
    eligibleCastes: { type: [String], default: [] },
    minLandAreaAcres: { type: Number, default: null },
    maxLandAreaAcres: { type: Number, default: null },
    minIncomeInr: { type: Number, default: null },
    maxIncomeInr: { type: Number, default: null },
    cropKeywords: { type: [String], default: [] },
    repeatAllowed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Scheme", schemeSchema);
