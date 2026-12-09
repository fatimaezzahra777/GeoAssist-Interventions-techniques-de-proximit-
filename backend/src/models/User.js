import mongoose from "mongoose";
import { pointSchema } from "./geoPoint.js";

const userSchema = new mongoose.Schema({
    nom:{
        type:String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    motDePasse: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["client", "technicien"],
        required: true
    },
    disponible: {
        type: Boolean,
        default: false
    },
    localisation: {
        type: pointSchema, 
        default: undefined
    },
    positionMajLe: {
        type: Date
    },
},
{ timestamps :true }
);

export const User = mongoose.model("User", userSchema);