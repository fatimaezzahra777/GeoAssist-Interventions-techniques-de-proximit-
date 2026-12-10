import { http } from "./http.js";

export const getSites = () => http.get("/sites").then((r) => r.data);
export const createSite = (payload) => http.post("/sites", payload).then((r) => r.data);
export const updateSite = (id, payload) => http.patch(`/sites/${id}`, payload).then((r) => r.data);