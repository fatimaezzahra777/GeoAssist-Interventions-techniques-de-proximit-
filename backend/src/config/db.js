import mongoose from "mongoose";
import { env } from "./env.js";
import { Intervention } from "../models/Intervention.js";

export async function connectDb(){
    await mongoose.connect(env.mongoUri);
    await Intervention.createIndexes();
    console.log("MongoDB connecté");
}
