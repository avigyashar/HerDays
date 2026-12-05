import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import periodRoutes from "./routes/periodRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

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

app.use("/api/periods", periodRoutes);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`HerDays server running on port ${PORT}`);
});
