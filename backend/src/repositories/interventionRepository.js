import mongoose from "mongoose";
import { BaseRepository } from "./BaseRepository.js";
import { Intervention } from "../models/Intervention.js";
import { Site } from "../models/Site.js";
import { Secteur } from "../models/Secteur.js";
import { STATUT } from "../utils/statuts.js";
import { EARTH_RADIUS_KM } from "../utils/geo.js";

class InterventionRepository extends BaseRepository{
    constructor(){
        super(Intervention);
    }

    async existsBySite(siteId) {
        return Boolean(await this.model.exists({ site: siteId }));
    }

    findForList(filter) {
        return this.model
        .find(filter)
        .select("-notes -historique")
        .populate("site", "nom adresse")
        .populate("secteur", "code libelle actif")
        .populate("technicien", "nom")
        .sort({ dateCreation: -1 });
    }

    async hasActiveMission(technicienId) {
        return Boolean(
        await this.model.exists({
            technicien: technicienId,
            statut: { $in: [STATUT.AFFECTEE, STATUT.EN_COURS] },
        })
        );
    }

    findByIdDetailed(id) {
            return this.model
            .findById(id)
            .populate("site", "nom adresse localisation")
            .populate("secteur", "code libelle actif")
            .populate("client", "nom")
            .populate("technicien", "nom")
            .populate("historique.acteur", "nom role")
            .populate("notes.auteur", "nom role");
        }

        findNearby({ coordinates, rayonKm, limit = 5 }) {
        return this.model.aggregate([
        {
            $geoNear: {
            near: { type: "Point", coordinates: [...coordinates] }, 
            distanceField: "distanceM", 
            maxDistance: rayonKm * 1000, 
            spherical: true,
            query: { statut: STATUT.A_PRENDRE },
            },
        },
        { $limit: limit },
        { $lookup: { from: Site.collection.name, localField: "site", foreignField: "_id", as: "siteDoc" } },
        { $lookup: { from: Secteur.collection.name, localField: "secteur", foreignField: "_id", as: "secteurDoc" } },
        { $unwind: "$siteDoc" },
        { $unwind: "$secteurDoc" },
        { $sort: { distanceM: 1, _id: 1 } },
        {

            $project: {
            _id: 1,
            titre: 1,
            site: "$siteDoc.nom",
            secteur: { code: "$secteurDoc.code", libelle: "$secteurDoc.libelle" },
            distanceKm: { $round: [{ $divide: ["$distanceM", 1000] }, 2] }, 
            },
        },
        ]);
    }

     takeOver({ id, coordinates, rayonKm, update }) {
        return this.model.findOneAndUpdate(
        {
            _id: id,
            statut: STATUT.A_PRENDRE,
            technicien: null,
            localisation: { $geoWithin: { $centerSphere: [[...coordinates], rayonKm / EARTH_RADIUS_KM] } },
        },
        update,
        { new: true, runValidators: true }
        );
    }

    transition({ id, technicienId, from, update }) {
        return this.model.findOneAndUpdate(
        { _id: id, technicien: technicienId, statut: from },
        update,
        { new: true, runValidators: true }
        );
    }
    addNote({ id, ownerField, ownerId, note }) {
        return this.model.findOneAndUpdate(
            { _id: id, [ownerField]: ownerId, statut: { $ne: STATUT.TERMINEE } },
            { $push: { notes: note } },
            { new: true, runValidators: true }
        )
        .populate("notes.auteur", "nom role")
        .select("notes");
    }

    statsBySecteur({ clientId, period = {} }) {
    return this.model.aggregate([
      { $match: { client: new mongoose.Types.ObjectId(String(clientId)), ...period } },
      {
        $group: {
          _id: "$secteur",
          total: { $sum: 1 },
          terminees: { $sum: { $cond: [{ $eq: ["$statut", STATUT.TERMINEE] }, 1, 0] } },
          delaiMoyenMin: {
            $avg: {
              $cond: [
                { $eq: ["$statut", STATUT.TERMINEE] },
                { $divide: [{ $subtract: ["$dateCloture", "$dateCreation"] }, 60000] },
                null,
              ],
            },
          },
        },
      },
      { $lookup: { from: Secteur.collection.name, localField: "_id", foreignField: "_id", as: "secteur" } },
      { $unwind: "$secteur" },
      {
        $project: {
          _id: 0,
          secteurId: "$_id",
          code: "$secteur.code",
          libelle: "$secteur.libelle",
          actif: "$secteur.actif",
          total: 1,
          terminees: 1,
          delaiMoyenMin: { $round: ["$delaiMoyenMin", 1] },
        },
      },
      { $sort: { code: 1 } },
    ]);
  }
}

export const interventionRepository = new InterventionRepository();
