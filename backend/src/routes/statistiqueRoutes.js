import { Router } from "express";
import * as statistiqueController from "../controllers/statistiqueController.js";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { statistiquesSchema } from "../validators/statistiqueValidator.js";

const router = Router();

router.get("/secteurs", authenticate, authorize("client"), validate(statistiquesSchema), statistiqueController.parSecteur);

export default router;