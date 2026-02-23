import pool from "../config/database.js";

const createNote = async (eleve_id, matiere, note, professor_id) => {
  const [result] = await pool.query(
    "INSERT INTO notes (eleve_id, matiere, note, professor_id) VALUES (?, ?, ?, ?)",
    [eleve_id, matiere, note, professor_id],
  );
  return result.insertId;
};

export const getNotesByEleve = async (eleve_id) => {
  const [rows] = await pool.query("SELECT * FROM notes WHERE eleve_id = ?", [
    eleve_id,
  ]);
  return rows;
};
