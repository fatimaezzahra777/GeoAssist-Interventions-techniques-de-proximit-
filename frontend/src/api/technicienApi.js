import { http } from "./http.js";


export const updatePosition = (localisation) =>
  http.patch("/techniciens/me/position", { localisation }).then((r) => r.data);

export const setDisponibilite = (disponible) =>
  http.patch("/techniciens/me/disponibilite", { disponible }).then((r) => r.data);