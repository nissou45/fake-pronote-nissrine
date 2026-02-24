import express from "express";
import "dotenv/config";
import { pool } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.use(express.json());

// (pour voir les requêtes)
app.use((req, res, next) => {
  console.log(" REQUETE :", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server ouvert sur http://localhost:${PORT}`);
});
