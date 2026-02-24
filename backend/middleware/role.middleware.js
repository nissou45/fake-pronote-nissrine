export const requireRole = (role, req, res, next) => {
  if (req.role !== role) {
    return res.status(403).json({ message: "accès interdit" });
  }
  next();
};
