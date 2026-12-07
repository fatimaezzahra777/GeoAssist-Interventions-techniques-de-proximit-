import { AppError } from "../utils/AppError.js";

export function notFound(req,res,next){
    next(new AppError(`Route introvable : ${req.originalUrl}`, 404));
}

export function errorHandler(err, req, res, next) {
    let status = err.statusCode || 500;
    let message = err.message || "Erreur serveur";

    if(err.name === "ValidationError") status = 400;
    if(err.name === "CastError") { status = 400; message = "Identifiant invalide"}
    if (err.code === 11000) { status = 409; message = "Valeur déjà utilisée"; }

    res.status(status).json({ message });
}