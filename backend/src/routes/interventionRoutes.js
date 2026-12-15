import { Router } from "express";
import * as interventionController from "../controllers/interventionController.js";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  createInterventionSchema,
  listInterventionSchema,
  interventionIdSchema,
  prochesSchema,
  priseEnChargeSchema,
  changeStatutSchema,
  addNoteSchema,
} from "../validators/interventionValidator.js";

const router = Router();

router.use(authenticate);

router.get("/", validate(listInterventionSchema), interventionController.list);
router.post("/", authorize("client"), validate(createInterventionSchema), interventionController.create);
router.get("/proches", authorize("technicien"), validate(prochesSchema), interventionController.proches);
router.get("/:id", validate(interventionIdSchema), interventionController.getOne);
router.patch("/:id/prise-en-charge", authorize("technicien"), validate(priseEnChargeSchema), interventionController.takeOver);
router.patch("/:id/statut", authorize("technicien"), validate(changeStatutSchema), interventionController.changeStatus);
router.post("/:id/notes", validate(addNoteSchema), interventionController.addNote);

export default router;
