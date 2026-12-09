import { secteurRepository } from "../repositories/secteurRepository.js";

export const listSecteurs = ({ actif }= {}) => secteurRepository.findAll({ actif }); 
