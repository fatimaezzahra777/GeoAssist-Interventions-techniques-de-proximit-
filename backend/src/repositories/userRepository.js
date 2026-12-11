import { BaseRepository } from "./BaseRepository.js";
import { User } from "../models/User.js";


class UserRepository extends BaseRepository {
    constructor() {
        super(User);
    }

    findByEmailWithPassword(email){
        return this.model.findOne({ email }).select("+motDePasse");
    }

    updatePosition(id, localisation, date) {
        return this.updateById(id, { localisation, positionMajLe: date });
    }

    updateDisponibilite(id, disponible) {
        return this.updateById(id, { disponible });
    }
}

export const userRepository = new UserRepository();