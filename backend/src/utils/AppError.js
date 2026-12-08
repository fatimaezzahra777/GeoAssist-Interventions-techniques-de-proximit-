// cette function pour la gestion des errurs en travaille avec la classe Error pour precis chaque error avec leur status et un message sinon en affiche le status 500
export class AppError extends Error {
    constructor(message, statusCode = 500){
        super(message);
        this.statusCode = statusCode;
    }
}