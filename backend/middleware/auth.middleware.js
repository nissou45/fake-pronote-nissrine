import JWT from "jsonwebtoken";
import "dotenv/config";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization?.split(" ");

  if (!authHeader) return res.status(401).json({ message: "accès refusé" });
  try {
    const decoded = JWT.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "token invalide" });
  }
};
