const Scheme = require("../models/Scheme");
const { seedSchemes } = require("./schemeCatalog");

async function seedSchemeCatalogIfEmpty() {
  const count = await Scheme.countDocuments();
  if (count > 0) {
    return;
  }
  await Scheme.insertMany(seedSchemes);
}

module.exports = { seedSchemeCatalogIfEmpty };
