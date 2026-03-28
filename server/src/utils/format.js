function normalizeString(value) {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().toLowerCase();
}

function maskAadhaar(aadhaar) {
  if (!aadhaar) {
    return null;
  }
  const digits = String(aadhaar).replace(/\D/g, "");
  if (digits.length < 4) {
    return "****";
  }
  return `${"*".repeat(Math.max(0, digits.length - 4))}${digits.slice(-4)}`;
}

module.exports = {
  normalizeString,
  maskAadhaar,
};
