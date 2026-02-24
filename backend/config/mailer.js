import nodemailer from "nodemailer";
import dotenv from "dotenv";

const transporter = nodemailer.createTransport({
  host: process.env.BREVO_SMTP_HOST,
  port: Number(process.env.BREVO_SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_PASSWORD,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Erreur de connexion au serveur SMTP :", error.message);
  } else {
    console.log("Connexion au serveur SMTP réussie");
  }
});

export const sendWelcomeEmail = async (to, email, password) => {
  return transporter.sendMail({
    from: `welcome ${process.env.BREVO_SMTP_EMAIL}`,
    to,
    subject: "Bienvenue sur Fake Pronote !",
    html: `<H2>Bienvenue,</H2>
    <p>Bienvenue sur Fake Pronote ! Votre compte a été créé avec succès.</p>
    <p>Voici vos identifiants de connexion :</p>
    <ul>
      <li>Email : ${email}</li>
      <li>Mot de passe : ${password}</li>
    </ul>
    <p>Nous vous recommandons de changer votre mot de passe après votre première connexion.</p>
    <p>Cordialement,</p>
    <p>L'équipe Fake Pronote</p>
  `,
  });
};
