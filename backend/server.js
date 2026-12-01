import express from "express";
import helmet from "helmet";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.disable("x-powered-by");

// Security headers (Example 17 before/after demo).
// DISABLE_HELMET=true exists ONLY so the CI demo can show the failing ZAP gate.
if (process.env.DISABLE_HELMET !== "true") {
  app.use(helmet());
}

app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "mern-ems" });
});

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection failed:", err.message));
}

app.listen(PORT, "0.0.0.0", () => console.log(`Backend listening on ${PORT}`));
