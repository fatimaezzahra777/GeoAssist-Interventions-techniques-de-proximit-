import mongoose from "mongoose";
import { pointSchema } from "./geoPoint.js";
import { STATUTS } from "../utils/statuts.js";

const historiqueSchema = new mongoose.Schema(
    {
        statut: {
            type: String,
            enum: STATUTS,
            required: true
        },
        acteur: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        date: {
            type: Date,
            default: Date.now
        },
    },
    { _id: false }
)

const noteSchema = new mongoose.Schema({
    texte: {
        type: String,
        trim: true,
        minlength: 1,
        maxlength: 1000,
        required: true
    },
    auteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
},
{ _id: false }
);

const interventionsSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    site: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Site",
        required: true
    },
    secteur: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Secteur", 
        required: true 
    },
    technicien: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        default: null 
    },
    technicienActif: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: undefined,
        select: false,
    },
    localisation: {
        type: pointSchema,
        required: true
    },
    statut: {
        type: String,
        enum: STATUTS,
        default: "a_prendre_en_charge"
    },
    historique: {
        type: [historiqueSchema],
        default: []
    },
    notes: {
        type: [noteSchema],
        default: []
    },
    dateCreation: { 
        type: Date, 
        default: Date.now 
    },
    dateCloture: { 
        type: Date, 
        default: null 
    },
},
{ timestamps: true }
)

interventionsSchema.index({ localisation: "2dsphere" });
interventionsSchema.index({ technicienActif: 1 }, { unique: true, sparse: true });

export const Intervention = mongoose.model("Intervention", interventionsSchema);
