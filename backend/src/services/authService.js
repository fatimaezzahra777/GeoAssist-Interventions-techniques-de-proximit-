import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { userRepository } from "../repositories/userRepository.js";
import { env } from "../config/env.js";

const MESSAGE_INVALIDE = "Email ou mot de passe incorrecte";

export const toPublicUser = (user) => ({
  id: user._id,
  nom: user.nom,
  email: user.email,
  role: user.role,
  disponible: user.disponible,
  ...(user.role === "technicien" && {
    localisation: user.localisation ?? null,
    positionMajLe: user.positionMajLe ?? null,
  }),
});

export async function login(email, motDePasse) {
    const user = await userRepository.findByEmailWithPassword(email.trim().toLowerCase());
    if(!user) throw new AppError(MESSAGE_INVALIDE, 401);

    const motDePasseValide = await bcrypt.compare(motDePasse, user.motDePasse);
    if(!motDePasseValide) throw new AppError(MESSAGE_INVALIDE, 401);

    const token = jwt.sign(
        { sub: user._id.toString(), role: user.role },
        env.jwtSecret,
        { expiresIn: env.jwtExpiresIn }
    );

    return { token, user: toPublicUser(user) };
}
