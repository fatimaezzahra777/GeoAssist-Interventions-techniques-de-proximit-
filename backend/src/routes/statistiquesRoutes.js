import { Router } from "express";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import * as interventionController from "../controllers/interventionController.js";
import { statsSecteursSchema } from "../validators/interventionValidator.js";

const router = Router();

router.use(authenticate, authorize("client"));
router.get("/secteurs", validate(statsSecteursSchema), interventionController.statsSecteurs);

export default router;
