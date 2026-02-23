import express from "express";
import "dotenv/config";
import { pool } from "./config/db.js";

const app = express();

app.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT 1");
  res.json({ message: "API OK", db: rows });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
