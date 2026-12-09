import { asyncHandler } from "../utils/asyncHandler.js";
import * as authService from "../services/authService.js";

export const login = asyncHandler(async (req, res) => {
    const { email, motDePasse } = req.body;
    const result = await authService.login(email, motDePasse);
    res.json(result);
});

export const me = asyncHandler(async (req, res) => {
    res.json(authService.toPublicUser(req.user));
});