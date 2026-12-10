import { Router } from "express";
import * as interventionController from "../controllers/interventionController.js";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  createInterventionSchema,
  listInterventionSchema,
  interventionIdSchema,
} from "../validators/interventionValidator.js";

const router = Router();

router.use(authenticate);

router.get("/", validate(listInterventionSchema), interventionController.list);
router.post("/", authorize("client"), validate(createInterventionSchema), interventionController.create);
router.get("/:id", validate(interventionIdSchema), interventionController.getOne);

export default router;