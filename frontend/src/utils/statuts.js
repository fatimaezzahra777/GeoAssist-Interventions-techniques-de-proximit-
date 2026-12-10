export const STATUT = {
  A_PRENDRE: "a_prendre_en_charge",
  AFFECTEE: "affectee",
  EN_COURS: "en_cours",
  TERMINEE: "terminee",
};

export const STATUT_LABELS = {
  a_prendre_en_charge: "À prendre en charge",
  affectee: "Affectée",
  en_cours: "En cours",
  terminee: "Terminée",
};

export const STATUT_STYLES = {
  a_prendre_en_charge: "bg-brand/10 text-brand",
  affectee: "bg-ink/10 text-ink",
  en_cours: "bg-brand text-white",
  terminee: "bg-ink text-white",
};

// Texte affiché dans le journal pour chaque statut atteint
export const JOURNAL_LABELS = {
  a_prendre_en_charge: "Signalement créé",
  affectee: "Prise en charge par un technicien",
  en_cours: "Intervention démarrée",
  terminee: "Intervention terminée",
};

export const STATUT_OPTIONS = Object.entries(STATUT_LABELS); // [[valeur, libellé], ...]