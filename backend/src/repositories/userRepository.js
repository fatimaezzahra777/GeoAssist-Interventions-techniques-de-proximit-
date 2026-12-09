import { BaseRepository } from "./BaseRepository.js";
import { User } from "../models/User.js";

class UserRepository extends BaseRepository {
    constructor() {
        super(User);
    }

    findByEmailWithPassword(email){
        return this.model.findOne({ email }).select("+motDePasse");
    }
}

export const userRepository = new UserRepository();