const express = require("express");
const cors = require("cors");
const farmerRoutes = require("./routes/farmerRoutes");

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", farmerRoutes);

app.use((err, req, res, next) => {
  void next;
  const status = err.status || 500;
  const message = err.message || "Internal server error";
  res.status(status).json({ message });
});

module.exports = app;
