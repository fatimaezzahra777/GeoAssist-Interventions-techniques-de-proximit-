import { jest } from "@jest/globals";
import { interventionRepository } from "../src/repositories/interventionRepository.js";
import { takeOver, changeStatus } from "../src/services/interventionService.js";
import { buildTakeOverUpdate, buildTransitionUpdate } from "../src/utils/transitions.js";

const POSITION = { type: "Point", coordinates: [-9.24, 32.3] };
const technicien = (overrides = {}) => ({ _id: "t1", disponible: true, localisation: POSITION, ...overrides });

beforeEach(() => {
  interventionRepository.hasActiveMission = jest.fn().mockResolvedValue(false);
  interventionRepository.takeOver = jest.fn().mockResolvedValue({ _id: "i1", statut: "affectee" });
  interventionRepository.findById = jest.fn();
  interventionRepository.transition = jest.fn();
});

test("une prise en charge valide prépare le statut, le technicien et l'entrée d'historique", async () => {
  await takeOver(technicien(), "i1", 5);

  const args = interventionRepository.takeOver.mock.calls[0][0];
  expect(args.rayonKm).toBe(5);
  expect(args.coordinates).toEqual([-9.24, 32.3]);
  expect(args.update.$set).toEqual({ statut: "affectee", technicien: "t1", technicienActif: "t1" });
  expect(args.update.$push.historique).toMatchObject({ statut: "affectee", acteur: "t1" });
  expect(args.update.$push.historique.date).toBeInstanceOf(Date);
});

test.each([
  ["indisponible", technicien({ disponible: false }), false, /disponible/],
  ["déjà occupé", technicien(), true, /mission active/],
  ["sans position", technicien({ localisation: undefined }), false, /position/],
])("un technicien %s ne peut pas prendre une intervention", async (_nom, tech, occupe, message) => {
  interventionRepository.hasActiveMission.mockResolvedValue(occupe);

  await expect(takeOver(tech, "i1", 5)).rejects.toMatchObject({ statusCode: 403, message: expect.stringMatching(message) });
  expect(interventionRepository.takeOver).not.toHaveBeenCalled();
});

test("le technicien affecté ne peut pas clôturer une intervention encore affectée (409)", async () => {
  interventionRepository.findById.mockResolvedValue({ _id: "i1", technicien: "t1", statut: "affectee" });

  await expect(changeStatus({ _id: "t1" }, "i1", "terminee")).rejects.toMatchObject({ statusCode: 409 });
  expect(interventionRepository.transition).not.toHaveBeenCalled();
});

test("un autre technicien ne peut pas changer le statut (403)", async () => {
  interventionRepository.findById.mockResolvedValue({ _id: "i1", technicien: "t1", statut: "affectee" });
  await expect(changeStatus({ _id: "t2" }, "i1", "en_cours")).rejects.toMatchObject({ statusCode: 403 });
});

test("démarrer exige le statut affectee et enregistre l'acteur et la date", async () => {
  interventionRepository.findById.mockResolvedValue({ _id: "i1", technicien: "t1", statut: "affectee" });
  interventionRepository.transition.mockResolvedValue({ _id: "i1", statut: "en_cours" });

  await changeStatus({ _id: "t1" }, "i1", "en_cours");

  const args = interventionRepository.transition.mock.calls[0][0];
  expect(args.from).toBe("affectee");
  expect(args.update.$set).toEqual({ statut: "en_cours" });
  expect(args.update.$push.historique).toMatchObject({ statut: "en_cours", acteur: "t1" });
});

test("la clôture enregistre sa date dans la même mise à jour que le statut", () => {
  const date = new Date("2026-12-13T10:00:00Z");
  const update = buildTransitionUpdate("terminee", "t1", date);
  expect(update.$set).toEqual({ statut: "terminee", dateCloture: date });
  expect(update.$unset).toEqual({ technicienActif: "" });
  expect(update.$push.historique).toEqual({ statut: "terminee", acteur: "t1", date });
  expect(buildTakeOverUpdate("t1", date).$push.historique.date).toBe(date);
});

test("une prise en charge perdue (déjà prise) renvoie 409", async () => {
  interventionRepository.takeOver.mockResolvedValue(null);
  interventionRepository.findById.mockResolvedValue({ _id: "i1", statut: "affectee" });
  await expect(takeOver(technicien(), "i1", 5)).rejects.toMatchObject({ statusCode: 409 });
});

test("l'index unique empêche un technicien de prendre deux missions actives", async () => {
  interventionRepository.takeOver.mockRejectedValue({ code: 11000 });
  await expect(takeOver(technicien(), "i2", 5)).rejects.toMatchObject({
    statusCode: 409,
    message: "Vous avez déjà une mission active",
  });
});
