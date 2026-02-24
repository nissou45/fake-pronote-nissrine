import express from "express";
import { validate } from "../middleware/validate.middleware.js";
import { authshema, register } from "../contollers/auth.controller.js";

const router = express.Router();

router.post("/register", validate(authshema), register);

export default router;
