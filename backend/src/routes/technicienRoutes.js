import { Router } from "express";
import * as technicienController from "../controllers/technicienController.js";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { positionSchema, disponibiliteSchema } from "../validators/technicienValidator.js";

const router = Router();

router.use(authenticate, authorize("technicien"));

router.patch("/me/position", validate(positionSchema), technicienController.updatePosition);
router.patch("/me/disponibilite", validate(disponibiliteSchema), technicienController.setDisponibilite);

export default router;