import { interventionRepository } from "../repositories/interventionRepository.js";
import { secteurRepository } from "../repositories/secteurRepository.js";
import { buildPeriodMatch } from "../utils/period.js";

export function computeTotals(secteurs) {
  const total = secteurs.reduce((n, s) => n + s.total, 0);
  const terminees = secteurs.reduce((n, s) => n + s.terminees, 0);
  const sommeDelais = secteurs.reduce((n, s) => n + (s.delaiMoyenMin ?? 0) * s.terminees, 0);
  return {
    total,
    terminees,
    delaiMoyenMin: terminees === 0 ? null : Math.round((sommeDelais / terminees) * 10) / 10,
  };
}

const toLigne = (l) => ({
  secteurId: l.secteurId,
  code: l.code,
  libelle: l.libelle,
  actif: l.actif,
  total: l.total,
  terminees: l.terminees,
  delaiMoyenMin: l.delaiMoyenMin,
});

export async function getSecteurStats(user, { debut, fin } = {}) {
  const [lignes, actifs] = await Promise.all([
    interventionRepository.statsBySecteur({ clientId: user._id, period: buildPeriodMatch(debut, fin) }),
    secteurRepository.findAll({ actif: true }),
  ]);

  const presents = new Set(lignes.map((l) => String(l.secteurId)));
  const vides = actifs
    .filter((s) => !presents.has(String(s._id)))
    .map((s) => ({ secteurId: s._id, code: s.code, libelle: s.libelle, actif: true, total: 0, terminees: 0, delaiMoyenMin: null }));

  const secteurs = [...lignes, ...vides].map(toLigne).sort((a, b) => a.code.localeCompare(b.code));
  return { periode: { debut: debut ?? null, fin: fin ?? null }, secteurs, totaux: computeTotals(secteurs) };
}