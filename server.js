require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const orderRoutes = require("./src/routes/orderRoutes");
const orderQueue = require("./src/queues/orderQueue");

const app = express();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
});

app.use(limiter);
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/orders", orderRoutes);

app.get("/queue-status", (req, res) => {
  res.json({
    pendingJobs: orderQueue.length,
    queue: orderQueue,
  });
});


app.get("/health", async (req, res) => {
  res.json({
    server: "ok",
    mongodb:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
    queue: "running",
  });
});


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(process.env.PORT, () => {
      console.log(
        `Server running on port ${process.env.PORT}`
      );
    });
  })
  .catch((err) => {
    console.log("MongoDB Error:", err);
  });