import mongoose from "mongoose";
import { geoPointDefinition } from "./geoPoint.js";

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
        unique: true,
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
        type: geoPointDefinition, 
        default: undefined
    },
    positionMajLe: {
        type: Date
    },
},
{ timestamps :true }
);

export const User = mongoose.model("User", userSchema);