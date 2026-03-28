const dotenv = require("dotenv");

dotenv.config();

const env = {
  port: Number(process.env.PORT || 8000),
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/kisan-scheme",
  nodeEnv: process.env.NODE_ENV || "development",
};

module.exports = env;
