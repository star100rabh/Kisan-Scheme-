function plusDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

const seedSchemes = [
  {
    schemeId: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    description: "Income support for eligible small and marginal farmers.",
    benefits: ["Direct transfer support", "Cash flow support"],
    deadline: null,
    requiredDocuments: ["Aadhaar (optional if not available)", "Bank passbook", "Land record"],
    applicationLink: "https://pmkisan.gov.in/",
    applyVia: ["self", "csc"],
    typicalServiceChargeInr: 30,
    maxLandAreaAcres: 5,
    maxIncomeInr: 300000,
    repeatAllowed: true,
  },
  {
    schemeId: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    description: "Crop insurance support against natural losses.",
    benefits: ["Risk protection", "Claim support"],
    deadline: plusDays(35),
    requiredDocuments: ["Aadhaar", "Land/lease record", "Bank details", "Sowing proof"],
    applicationLink: "https://pmfby.gov.in/",
    applyVia: ["self", "csc", "bank"],
    typicalServiceChargeInr: 50,
    cropKeywords: ["wheat", "paddy", "rice", "cotton", "soybean", "maize"],
    repeatAllowed: true,
  },
  {
    schemeId: "kcc",
    name: "Kisan Credit Card (KCC)",
    description: "Short-term crop working capital credit.",
    benefits: ["Lower interest rates", "Timely crop input credit"],
    deadline: null,
    requiredDocuments: ["ID proof", "Address proof", "Land record", "Photo"],
    applicationLink: "https://www.myscheme.gov.in/schemes/kcc",
    applyVia: ["bank", "csc"],
    typicalServiceChargeInr: 0,
    repeatAllowed: false,
  },
  {
    schemeId: "drip-irrigation-subsidy",
    name: "Micro Irrigation Subsidy",
    description: "Subsidy for drip and sprinkler adoption.",
    benefits: ["Capital subsidy", "Water-use efficiency"],
    deadline: plusDays(75),
    requiredDocuments: ["Aadhaar", "Land record", "Vendor quotation", "Bank details"],
    applicationLink: "https://www.myscheme.gov.in/",
    applyVia: ["agri_office", "csc"],
    typicalServiceChargeInr: 100,
    minLandAreaAcres: 0.5,
    cropKeywords: ["vegetable", "horticulture", "fruit", "sugarcane", "cotton"],
    repeatAllowed: false,
  },
  {
    schemeId: "sc-st-farm-mechanization",
    name: "SC/ST Farm Mechanization Support",
    description: "Targeted subsidy for SC/ST farmers for machinery.",
    benefits: ["Higher subsidy", "Faster farm operations"],
    deadline: plusDays(35),
    requiredDocuments: ["Caste certificate", "Aadhaar", "Land record", "Bank details"],
    applicationLink: "https://www.myscheme.gov.in/",
    applyVia: ["csc", "district_agri_office"],
    typicalServiceChargeInr: 80,
    eligibleCastes: ["sc", "st"],
    maxLandAreaAcres: 10,
    maxIncomeInr: 500000,
    repeatAllowed: false,
  },
];

module.exports = { seedSchemes };
