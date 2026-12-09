import { Router } from "express";
import * as authController from "../controllers/authController.js";
import { validate } from "../middlewares/validate.js";
import { loginSchema } from "../validators/authValidator.js";
import { authenticate } from "../middlewares/auth.js";

const router = Router();

router.post("/login", validate(loginSchema), authController.login);
router.get("/me", authenticate, authController.me);

export default router;