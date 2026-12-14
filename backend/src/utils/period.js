const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export function buildPeriodMatch(debut, fin) {
  const range = {};
  if (debut) range.$gte = new Date(debut);
  if (fin) {
    if (DATE_ONLY.test(fin)) {
      const jourSuivant = new Date(fin);
      jourSuivant.setUTCDate(jourSuivant.getUTCDate() + 1);
      range.$lt = jourSuivant;
    } else {
      range.$lte = new Date(fin);
    }
  }
  return Object.keys(range).length > 0 ? { dateCreation: range } : {};
}