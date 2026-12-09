import { BaseRepository } from "./BaseRepository.js";
import { Secteur } from "../models/Secteur.js";

class SecteurRepositoryClass extends BaseRepository{
    constructor(){
        super(Secteur);
    }

    findAll({ actif }= {}){
        const filter = actif === undefined ? {} : { actif };
        return this.model.find(filter).sort({ code: 1 });
    }
}

export const secteurRepository = new SecteurRepositoryClass();
