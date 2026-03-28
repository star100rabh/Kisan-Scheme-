const mongoose = require("mongoose");

const SMARTPHONE_USAGE = ["good", "basic", "low", "keypad_only"];
const CHANNEL_PREFERENCE = ["web", "voice"];

const farmerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    aadhaarMasked: { type: String, default: null },
    landAreaAcres: { type: Number, required: true, min: 0 },
    state: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    caste: { type: String, required: true, trim: true },
    crops: { type: [String], default: [] },
    annualIncomeInr: { type: Number, required: true, min: 0 },
    previouslyAllottedSchemes: { type: [String], default: [] },
    smartphoneUsage: { type: String, enum: SMARTPHONE_USAGE, required: true },
    channelPreference: { type: String, enum: CHANNEL_PREFERENCE, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Farmer", farmerSchema);
