import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import "dotenv/config";

import { User } from "../src/models/User.js";
import { Secteur } from "../src/models/Secteur.js";
import { Site } from "../src/models/Site.js";
import { Intervention } from "../src/models/Intervention.js";

const MIN = 60 * 1000;
const STEPS = ["a_prendre_en_charge", "affectee", "en_cours", "terminee"];
const point = (lng, lat) => ({ type: "Point", coordinates: [lng, lat] }); 

async function seedDatabase() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Seed interdit en production");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connecté");

  await Promise.all([
    User.deleteMany({}),
    Secteur.deleteMany({}),
    Site.deleteMany({}),
    Intervention.deleteMany({}),
  ]);

  // Synchronise en parallèle les index des modèles User, Site et Intervention.
  await Promise.all([User.syncIndexes(), Site.syncIndexes(), Intervention.syncIndexes()]);

  // 1. Utilisateurs
  const clientPassword = await bcrypt.hash("AZERTYUIOP", 10);
  const techPassword = await bcrypt.hash("AZERTYUIOP", 10);
  const now = new Date();

  const [client1, client2, tech1, tech2, tech3] = await User.create([
    { nom: "Client 1", email: "client1@gmail.com", motDePasse: clientPassword, role: "client" },
    { nom: "Client 2", email: "client2@gmail.com", motDePasse: clientPassword, role: "client" },
    {
      nom: "Technicien 1", email: "tech1@gmail.com", motDePasse: techPassword, role: "technicien",
      disponible: true, localisation: point(-9.24, 32.30), positionMajLe: now,
    },
    {
      nom: "Technicien 2", email: "tech2@gmail.com", motDePasse: techPassword, role: "technicien",
      disponible: true, localisation: point(-9.25, 32.31), positionMajLe: now,
    },
    {
      // Technicien libre : sert à tester la recherche et la prise en charge
      nom: "Technicien 3", email: "tech3@gmail.com", motDePasse: techPassword, role: "technicien",
      disponible: true, localisation: point(-9.24, 32.30), positionMajLe: now,
    },
  ]);

  // 2. Secteurs (SEC03 est inactif mais garde des dossiers)
  const [centre, nord, sud] = await Secteur.create([
    { code: "SEC01", libelle: "Secteur Centre", actif: true },
    { code: "SEC02", libelle: "Secteur Nord", actif: true },
    { code: "SEC03", libelle: "Secteur Sud", actif: false },
  ]);

  // 3. Sites
  const sites = await Site.create([
    { nom: "Site Centre 1", adresse: "Centre-ville", client: client1._id, secteur: centre._id, localisation: point(-9.24, 32.30) },
    { nom: "Site Centre 2", adresse: "Quartier administratif", client: client1._id, secteur: centre._id, localisation: point(-9.23, 32.30) },
    { nom: "Site Nord 1", adresse: "Quartier Nord", client: client1._id, secteur: nord._id, localisation: point(-9.24, 32.32) },
    { nom: "Site Nord 2", adresse: "Zone Nord", client: client2._id, secteur: nord._id, localisation: point(-9.26, 32.32) },
    { nom: "Site Sud 1", adresse: "Quartier Sud", client: client2._id, secteur: sud._id, localisation: point(-9.25, 32.28) },
    // Site volontairement éloigné (> 50 km) pour tester l'exclusion par rayon
    { nom: "Site Sud 2", adresse: "Zone Sud éloignée", client: client2._id, secteur: sud._id, localisation: point(-8.5, 32.28) },
  ]);

  // 4. Interventions
  const interventionsData = [
    { titre: "Panne de climatisation", statut: "a_prendre_en_charge", site: sites[0], client: client1 },
    { titre: "Problème électrique", statut: "a_prendre_en_charge", site: sites[1], client: client1 },
    { titre: "Maintenance réseau", statut: "a_prendre_en_charge", site: sites[2], client: client1 },
    { titre: "Panne serveur", statut: "a_prendre_en_charge", site: sites[3], client: client2 },
    { titre: "Fuite du refroidisseur", statut: "a_prendre_en_charge", site: sites[5], client: client2 },
    { titre: "Réparation équipement", statut: "affectee", site: sites[0], client: client1, technicien: tech1 },
    { titre: "Contrôle technique", statut: "en_cours", site: sites[3], client: client2, technicien: tech2 },
    { titre: "Remplacement matériel", statut: "terminee", dureeMin: 30, site: sites[4], client: client2, technicien: tech3 },
    { titre: "Réparation connexion", statut: "terminee", dureeMin: 90, site: sites[1], client: client1, technicien: tech3 },
    { titre: "Diagnostic équipement", statut: "terminee", dureeMin: 120, site: sites[2], client: client1, technicien: tech3 },
  ];

  const interventions = await Intervention.create(
    interventionsData.map((item) => {
      const dureeMin = item.dureeMin ?? 20;
      const creation = new Date(now.getTime() - dureeMin * MIN);
      const index = STEPS.indexOf(item.statut);

      // Historique complet jusqu'au statut courant (création, prise en charge, démarrage, clôture)
      const historique = STEPS.slice(0, index + 1).map((statut, i) => ({
        statut,
        acteur: i === 0 ? item.client._id : item.technicien._id,
        date: statut === "terminee" ? now : new Date(creation.getTime() + i * 5 * MIN),
      }));

      return {
        titre: item.titre,
        description: `Description de : ${item.titre}`,
        client: item.client._id,
        site: item.site._id,
        secteur: item.site.secteur,
        technicien: item.technicien?._id || null,
        localisation: item.site.localisation, // copie de la position du site
        statut: item.statut,
        dateCreation: creation,
        dateCloture: item.statut === "terminee" ? now : null,
        historique,
      };
    })
  );

  console.log("Base initialisée avec succès");
  console.log(`Utilisateurs: 5 | Secteurs: ${3} | Sites: ${sites.length} | Interventions: ${interventions.length}`);
  console.log("Comptes : client1/client2@gmail.com (Client123) | tech1/tech2/tech3@gmail.com (Tech123)");
}

seedDatabase()
  .then(() => mongoose.disconnect())
  .then(() => process.exit(0))
  .catch(async (err) => {
    console.error("Erreur du seed :", err);
    await mongoose.disconnect();
    process.exit(1);
  });