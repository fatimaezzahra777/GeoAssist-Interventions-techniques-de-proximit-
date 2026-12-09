import { asyncHandler } from "../utils/asyncHandler.js";
import * as secteurService from "../services/secteurService.js";

export const list = asyncHandler (async (req, res) => {
    const secteurs = await secteurService.listSecteurs(req.validatedQuery);

    return res.json(secteurs);

}) 