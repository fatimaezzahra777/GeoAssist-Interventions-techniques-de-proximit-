import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { userRepository } from "../repositories/userRepository.js";
import { env } from "../config/env.js";

export const authenticate = async(req, res, next) => {
    try{
        const header = req.headers.authorization || "";
        const token = header.startsWith("Bearer ") ? header.slice(7) : null;
        if (!token) throw new AppError("Authentification requise", 401);

        let payload;
        try {
        payload = jwt.verify(token, env.jwtSecret);
        } catch {
        throw new AppError("Session absente ou expirée", 401);
        }
        const user = await userRepository.findById(payload.sub);
        if (!user) throw new AppError("session invalid", 401);
        req.user = user;
        next();
    } catch (err){
        next(err);
    }
};

export const authorize = (...roles) => (req, res, next) =>
    roles.includes(req.user?.role)
        ? next()
        :next(new AppError("Acces refuse pour ce role", 403));
