import { pool } from "../db.js";

export const createEleve = async (nom, prenom, classe, professor_id) => {
  const [result] = await pool.query(
    "INSERT INTO eleves (nom, prenom, classe, professor_id) VALUES (?, ?, ?, ?)",
    [nom, prenom, classe, professor_id],
  );
  return result.insertId;
};

export const getElevesByProfessor = async (professor_id) => {
  const [rows] = await pool.query(
    "SELECT * FROM eleves WHERE professor_id = ?",
    [professor_id],
  );
  return rows;
};

export const findEleveById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM eleves WHERE id = ?", [id]);
  return rows[0];
};
