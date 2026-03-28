const express = require("express");
const {
  createFarmer,
  getFarmer,
  getRecommendations,
  createApplication,
  listApplications,
  updateApplication,
  createFeedback,
  getCallPlan,
} = require("../controllers/farmerController");

const router = express.Router();

router.post("/farmers", createFarmer);
router.get("/farmers/:farmerId", getFarmer);
router.get("/farmers/:farmerId/recommendations", getRecommendations);
router.post("/farmers/:farmerId/applications", createApplication);
router.get("/farmers/:farmerId/applications", listApplications);
router.patch("/farmers/:farmerId/applications/:applicationId", updateApplication);
router.post("/farmers/:farmerId/feedback", createFeedback);
router.get("/farmers/:farmerId/call-plan", getCallPlan);

module.exports = router;
