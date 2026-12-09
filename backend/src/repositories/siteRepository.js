import { BaseRepository } from "./BaseRepository.js";
import { Site } from "../models/Site.js";

class SiteRepositoryClass extends BaseRepository{
    constructor(){
        super(Site);
    }

    findByClient(clientId){
        return this.model
            .find({ client: clientId})
            .populate("secteur", "code libelle actif")
            .sort({ createdAt: -1 });
    }
}

export const siteRepository = new SiteRepositoryClass();
