import { Router } from "express";
import * as siteController from "../controllers/siteController.js";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { createSiteSchema, updateSiteSchema } from "../validators/siteValidator.js";

const router = Router();

router.use(authenticate, authorize("client"));

router.get("/", siteController.list);
router.post("/", validate(createSiteSchema), siteController.create);
router.patch("/:id", validate(updateSiteSchema), siteController.update);

export default router;