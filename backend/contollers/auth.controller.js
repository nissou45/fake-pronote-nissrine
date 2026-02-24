import argon2 from "argon2";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { z } from "zod";

import { createprofessor, getUserByEmail } from "../models/professor.model.js";
import { sendWelcomeEmail } from "../config/mailer.js";
export const authshema = z.object({
  email: z.string().email("email invalide"),
  password: z.string().min(8, "mot de passe trop court"),
});

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await getUserByEmail(email);
    if (existing)
      return res.status(400).json({ message: "email déjà utilisé" });

    const hashed = await argon2.hash(password);

    const result = await createprofessor(email, hashed);

    await sendWelcomeEmail(email, email, password);

    res.status(201).json({
      message: "professeur créé un email a été envoyé",
      id: result.insertId,
      email,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "erreur serveur" });
  }
};
