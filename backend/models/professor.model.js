import { pool } from "../config/db.js";

export const createprofessor = async (email, password) => {
  const result = await pool.query(
    "INSERT INTO professeur (email, password_hash) VALUES (?, ?)",
    [email, password],
  );

  return result[0];
};

export const getUserByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM professeur WHERE email = ?", [
    email,
  ]);
  return rows[0];
};
export const getUserById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM professeur WHERE id = ?", [
    id,
  ]);
  return rows[0];
};
