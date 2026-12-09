import { Router } from "express";
import * as secteurController from "../controllers/secteurController.js";
import { authenticate } from "../middlewares/auth.js";
import { authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { listSecteursSchema } from "../validators/secteurValidateur.js";

const router = Router();

router.get("/", authenticate, authorize("client"), validate(listSecteursSchema), secteurController.list );

export default router;