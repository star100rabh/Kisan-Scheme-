const { normalizeString } = require("../utils/format");

function listMatch(value, allowedValues) {
  if (!allowedValues || allowedValues.length === 0) {
    return true;
  }
  const normalized = normalizeString(value);
  return allowedValues.map(normalizeString).includes(normalized);
}

function hasCropMatch(farmerCrops, cropKeywords) {
  if (!cropKeywords || cropKeywords.length === 0) {
    return true;
  }
  const farmerSet = new Set((farmerCrops || []).map(normalizeString));
  return cropKeywords.map(normalizeString).some((crop) => farmerSet.has(crop));
}

function isEligible(farmer, scheme) {
  const reasons = [];

  if (!listMatch(farmer.state, scheme.states)) {
    return { eligible: false, reasons: ["State mismatch"] };
  }
  if ((scheme.states || []).length) {
    reasons.push("State is eligible");
  }

  if (!listMatch(farmer.district, scheme.districts)) {
    return { eligible: false, reasons: ["District mismatch"] };
  }
  if ((scheme.districts || []).length) {
    reasons.push("District is eligible");
  }

  if ((scheme.eligibleCastes || []).length > 0) {
    const allowedCastes = scheme.eligibleCastes.map(normalizeString);
    if (!allowedCastes.includes(normalizeString(farmer.caste))) {
      return { eligible: false, reasons: ["Caste criteria not met"] };
    }
    reasons.push("Caste criteria met");
  }

  if (
    typeof scheme.minLandAreaAcres === "number" &&
    farmer.landAreaAcres < scheme.minLandAreaAcres
  ) {
    return { eligible: false, reasons: ["Land area below minimum"] };
  }
  if (
    typeof scheme.maxLandAreaAcres === "number" &&
    farmer.landAreaAcres > scheme.maxLandAreaAcres
  ) {
    return { eligible: false, reasons: ["Land area above maximum"] };
  }
  if (
    typeof scheme.minLandAreaAcres === "number" ||
    typeof scheme.maxLandAreaAcres === "number"
  ) {
    reasons.push("Land area criteria met");
  }

  if (typeof scheme.minIncomeInr === "number" && farmer.annualIncomeInr < scheme.minIncomeInr) {
    return { eligible: false, reasons: ["Income below minimum"] };
  }
  if (typeof scheme.maxIncomeInr === "number" && farmer.annualIncomeInr > scheme.maxIncomeInr) {
    return { eligible: false, reasons: ["Income above maximum"] };
  }
  if (typeof scheme.minIncomeInr === "number" || typeof scheme.maxIncomeInr === "number") {
    reasons.push("Income criteria met");
  }

  if (!hasCropMatch(farmer.crops, scheme.cropKeywords)) {
    return { eligible: false, reasons: ["Crop pattern does not match scheme focus"] };
  }
  if ((scheme.cropKeywords || []).length > 0) {
    reasons.push("Crop pattern matches scheme focus");
  }

  if (!scheme.repeatAllowed) {
    const historySet = new Set((farmer.previouslyAllottedSchemes || []).map(normalizeString));
    if (historySet.has(normalizeString(scheme.schemeId))) {
      return { eligible: false, reasons: ["Scheme already allotted previously"] };
    }
  }

  if (scheme.deadline && new Date(scheme.deadline) < new Date()) {
    return { eligible: false, reasons: ["Scheme deadline has passed"] };
  }

  reasons.push("Deadline is active or open");
  return { eligible: true, reasons };
}

function calculatePriorityScore(farmer, scheme) {
  let score = 50;

  if (scheme.deadline) {
    const deadlineDate = new Date(scheme.deadline);
    const today = new Date();
    const daysLeft = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (daysLeft <= 15) {
      score += 25;
    } else if (daysLeft <= 45) {
      score += 15;
    } else {
      score += 5;
    }
  }

  const farmerSet = new Set((farmer.crops || []).map(normalizeString));
  const keywordSet = new Set((scheme.cropKeywords || []).map(normalizeString));
  let overlap = 0;
  for (const crop of farmerSet) {
    if (keywordSet.has(crop)) {
      overlap += 1;
    }
  }
  score += overlap * 8;

  if (farmer.annualIncomeInr < 300000 && typeof scheme.maxIncomeInr === "number") {
    score += 10;
  }

  if (
    farmer.landAreaAcres <= 2 &&
    typeof scheme.maxLandAreaAcres === "number" &&
    scheme.maxLandAreaAcres <= 5
  ) {
    score += 10;
  }

  return Math.min(score, 100);
}

function buildRecommendations(farmer, schemes) {
  const recommendations = [];

  for (const scheme of schemes) {
    const { eligible, reasons } = isEligible(farmer, scheme);
    if (!eligible) {
      continue;
    }
    recommendations.push({
      schemeId: scheme.schemeId,
      schemeName: scheme.name,
      priorityScore: calculatePriorityScore(farmer, scheme),
      reasons,
      requiredDocuments: scheme.requiredDocuments || [],
      applicationLink: scheme.applicationLink || null,
      applyVia: scheme.applyVia || [],
      typicalServiceChargeInr: scheme.typicalServiceChargeInr ?? 0,
      deadline: scheme.deadline || null,
    });
  }

  return recommendations.sort((a, b) => b.priorityScore - a.priorityScore);
}

module.exports = { buildRecommendations };
