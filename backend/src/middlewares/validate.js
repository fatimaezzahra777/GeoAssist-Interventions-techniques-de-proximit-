import { AppError } from "../utils/AppError.js";

export const validate = (schemas) => (req, res, next) => {
    for(const part of ["params", "query", "body"]){
        const schema = schemas[part];
        if(!schema) continue;

        const { value, error } = schema.validate(req[part],{
            abortEarly: false,
            stripUnknown: true,
            convert: true,
        });
        if(error){
            const message = error.details.map((d) => d.message).join("; ");
            return next(new AppError(message, 400));
        }

        if(part === "query"){
            req.validatedQuery = value;
        } else {
            req[part] = value;
        }
    }
    next();
    
};
