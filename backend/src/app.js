import express from "express";
import helmet from "helmet";
import cors from "cors";
import pool from "./config/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import adminRoutes from "./routes/adminRoutes.js";
import periodRoutes from "./routes/periodRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
import symptomRoutes from "./routes/symptomRoutes.js";
import symptomLogRoutes from "./routes/symptomLogRoutes.js";
import observanceRoutes from "./routes/observanceRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

import path from "node:path";
import { UPLOAD_ROOT } from "./config/paths.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(UPLOAD_ROOT, { maxAge: "7d" }));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to HerDays API" });
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT NOW()");
    res.json({
      status: "success",
      message: "HerDays server and database are working"
    });
  } catch (error) {
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/periods", periodRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/symptom-logs", symptomLogRoutes);
app.use("/api/observances", observanceRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/profile", profileRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
