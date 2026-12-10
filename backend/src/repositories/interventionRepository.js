import { BaseRepository } from "./BaseRepository.js";
import { Intervention } from "../models/Intervention.js";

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
}

export const interventionRepository = new InterventionRepository();