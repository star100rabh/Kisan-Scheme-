const mongoose = require("mongoose");

const APPLICATION_STATUS = [
  "interested",
  "documents_collected",
  "applied",
  "under_review",
  "approved",
  "rejected",
];

const applicationSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
      index: true,
    },
    schemeId: { type: String, required: true, trim: true },
    status: { type: String, enum: APPLICATION_STATUS, default: "interested" },
    applicationNumber: { type: String, default: null },
    notes: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = {
  Application: mongoose.model("Application", applicationSchema),
  APPLICATION_STATUS,
};
