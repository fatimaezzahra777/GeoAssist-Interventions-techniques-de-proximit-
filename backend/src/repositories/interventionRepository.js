import { BaseRepository } from "./BaseRepository.js";
import { Intervention } from "../models/Intervention.js";

class InterventionRepository extends BaseRepository{
    constructor(){
        super(Intervention);
    }

    async existsBySite(siteId) {
        return Boolean(await this.model.exists({ site: siteId }));
    }
}

export const interventionRepository = new InterventionRepository();