import { http } from "./http.js";

export const getSecteurs = ({ actif } = {}) =>
    http.get("/secteurs", { params: actif === undefined ? {} : { actif }}).then((r) => r.data);