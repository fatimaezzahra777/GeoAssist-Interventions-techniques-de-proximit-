import { http } from "./http.js";

export const getStatsSecteurs = ({ debut, fin } = {}) => {
  const params = {};
  if (debut) params.debut = debut;
  if (fin) params.fin = fin;
  return http.get("/statistiques/secteurs", { params }).then((r) => r.data);
};