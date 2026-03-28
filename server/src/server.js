const app = require("./app");
const env = require("./config/env");
const { connectDatabase } = require("./config/db");
const { seedSchemeCatalogIfEmpty } = require("./services/seedService");

async function bootstrap() {
  await connectDatabase(env.mongoUri);
  await seedSchemeCatalogIfEmpty();
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
