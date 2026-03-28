const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
      index: true,
    },
    schemeId: { type: String, required: true, trim: true },
    satisfactionScore: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: null },
    wantsFutureSuggestions: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
