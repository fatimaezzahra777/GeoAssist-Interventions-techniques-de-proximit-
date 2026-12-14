import { buildPeriodMatch } from "../src/utils/period.js";
import { computeTotals } from "../src/services/statistiqueService.js";


test("sans bornes : aucun filter", () => expect(buildPeriodMatch()).toEqual({}));

test("debut seul : borne inclusive", () => expect(buildPeriodMatch("2026-12-01")).toEqual({ dateCreation: { $gte: new Date("2026-12-01")}}));

test("fin en date seule : toute la journée est incluse (borne exclusive au lendemain)", () =>
  expect(buildPeriodMatch(undefined, "2026-12-31")).toEqual({ dateCreation: { $lt: new Date("2027-01-01") } }));

test("fin avec heure : borne inclusive exacte", () =>
  expect(buildPeriodMatch(undefined, "2026-12-31T10:00:00Z")).toEqual({ dateCreation: { $lte: new Date("2026-12-31T10:00:00Z") } }));

test("totaux : délai moyen pondéré par les terminées, null sans clôture", () => {
  const secteurs = [
    { total: 4, terminees: 1, delaiMoyenMin: 90 },
    { total: 2, terminees: 3, delaiMoyenMin: 30 },
    { total: 5, terminees: 0, delaiMoyenMin: null },
  ];
  expect(computeTotals(secteurs)).toEqual({ total: 11, terminees: 4, delaiMoyenMin: 45 });
  expect(computeTotals([{ total: 2, terminees: 0, delaiMoyenMin: null }]).delaiMoyenMin).toBeNull();
});