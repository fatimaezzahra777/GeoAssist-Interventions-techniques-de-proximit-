import mongoose from "mongoose";
import { pointSchema } from "./geoPoint.js";

const siteSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true
    },
    adresse: {
        type: String,
        required: true,
        trim: true
    },
    client: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User",
        required: true,
        index: true
    },
    secteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true
    },
    localisation: {
        type: pointSchema,
        required: true
    },
},
{ timestamps: true }
);

export const Site = mongoose.model("Site", siteSchema);