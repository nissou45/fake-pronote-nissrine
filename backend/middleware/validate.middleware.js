export const validate = (schema) => (req, res, next) => {
  console.log(" BODY REÇU =", req.body);

  try {
    schema.parse(req.body);
    console.log("ZOD OK");
    next();
  } catch (err) {
    console.log(" ZOD ERROR =", err.errors);
    return res.status(400).json(err.errors);
  }
};
