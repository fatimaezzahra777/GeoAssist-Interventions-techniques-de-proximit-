import { asyncHandler } from "../utils/asyncHandler.js";
import * as statistiqueService from "../services/statistiqueService.js";

export const parSecteur = asyncHandler(async (req, res) => {
  res.json(await statistiqueService.getSecteurStats(req.user, req.validatedQuery));
});
