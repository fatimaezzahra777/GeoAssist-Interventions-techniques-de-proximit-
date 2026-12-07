
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../models/User");
const Secteur = require("../models/Secteur");
const Site = require("../models/Site");
const Intervention = require("../models/Intervention");

const seedDatabase = async () => {
  try {
    // 1. Connexion à MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Promise.all([
      User.deleteMany({}),
      Secteur.deleteMany({}),
      Site.deleteMany({}),
      Intervention.deleteMany({})
    ]);

    // 2. Création des utilisateurs
    const clientPassword = await bcrypt.hash("Client123", 10);
    const techPassword = await bcrypt.hash("Tech123", 10);

    const users = await User.create([
      {
        nom: "Client 1",
        email: "client1@gmail.com",
        password: azertyuiop,
        role: "client"
      },
      {
        nom: "Client 2",
        email: "client2@gmail.com",
        password: azertyuiop,
        role: "client"
      },
      {
        nom: "Technicien 1",
        email: "tech1@gmail.com",
        password: azertyuiop,
        role: "technicien",
        disponibilite: true,
        localisation: {
          type: "Point",
          coordinates: [-9.24, 32.30]
        },
        dateMajPosition: new Date()
      },
      {
        nom: "Technicien 2",
        email: "tech2@gmail.com",
        password: azertyuiop,
        role: "technicien",
        disponibilite: true,
        localisation: {
          type: "Point",
          coordinates: [-9.25, 32.31]
        },
        dateMajPosition: new Date()
      }
    ]);

    const [client1, client2, tech1, tech2] = users;

    // 3. Création des secteurs
    const secteurs = await Secteur.create([
      {
        code: "SEC01",
        libelle: "Secteur Centre",
        actif: true
      },
      {
        code: "SEC02",
        libelle: "Secteur Nord",
        actif: true
      },
      {
        code: "SEC03",
        libelle: "Secteur Sud",
        actif: false
      }
    ]);

    const [centre, nord, sud] = secteurs;

    // 4. Création des sites
    const sites = await Site.create([
      {
        nom: "Site Centre 1",
        adresse: "Centre-ville",
        client: client1._id,
        secteur: centre._id,
        localisation: {
          type: "Point",
          coordinates: [-9.24, 32.30]
        }
      },
      {
        nom: "Site Centre 2",
        adresse: "Quartier administratif",
        client: client1._id,
        secteur: centre._id,
        localisation: {
          type: "Point",
          coordinates: [-9.23, 32.30]
        }
      },
      {
        nom: "Site Nord 1",
        adresse: "Quartier Nord",
        client: client1._id,
        secteur: nord._id,
        localisation: {
          type: "Point",
          coordinates: [-9.24, 32.32]
        }
      },
      {
        nom: "Site Nord 2",
        adresse: "Zone Nord",
        client: client2._id,
        secteur: nord._id,
        localisation: {
          type: "Point",
          coordinates: [-9.26, 32.32]
        }
      },
      {
        nom: "Site Sud 1",
        adresse: "Quartier Sud",
        client: client2._id,
        secteur: sud._id,
        localisation: {
          type: "Point",
          coordinates: [-9.25, 32.28]
        }
      },
      {
        nom: "Site Sud 2",
        adresse: "Zone Sud",
        client: client2._id,
        secteur: sud._id,
        localisation: {
          type: "Point",
          coordinates: [-9.22, 32.28]
        }
      }
    ]);

    // 5. Création des interventions
    const interventionsData = [
      {
        titre: "Panne de climatisation",
        statut: "a_prendre_en_charge",
        site: sites[0],
        client: client1
      },
      {
        titre: "Problème électrique",
        statut: "a_prendre_en_charge",
        site: sites[1],
        client: client1
      },
      {
        titre: "Maintenance réseau",
        statut: "a_prendre_en_charge",
        site: sites[2],
        client: client1
      },
      {
        titre: "Panne serveur",
        statut: "a_prendre_en_charge",
        site: sites[3],
        client: client2
      },
      {
        titre: "Réparation équipement",
        statut: "affectee",
        site: sites[0],
        client: client1,
        technicien: tech1
      },
      {
        titre: "Contrôle technique",
        statut: "en_cours",
        site: sites[3],
        client: client2,
        technicien: tech2
      },
      {
        titre: "Remplacement matériel",
        statut: "en_cours",
        site: sites[4],
        client: client2,
        technicien: tech2
      },
      {
        titre: "Réparation connexion",
        statut: "terminee",
        site: sites[1],
        client: client1,
        technicien: tech1
      },
      {
        titre: "Maintenance générale",
        statut: "terminee",
        site: sites[5],
        client: client2,
        technicien: tech2
      },
      {
        titre: "Diagnostic équipement",
        statut: "terminee",
        site: sites[2],
        client: client1,
        technicien: tech1
      }
    ];

    const interventions = await Intervention.create(
      interventionsData.map((item) => {
        const now = new Date();

        return {
          titre: item.titre,
          description: `Description de : ${item.titre}`,
          client: item.client._id,
          site: item.site._id,
          secteur: item.site.secteur,
          technicien: item.technicien?._id || null,
          localisation: item.site.localisation,
          statut: item.statut,
          dateCreation: now,
          dateCloture:
            item.statut === "terminee"
              ? now
              : null,
          historique: [
            {
              nouveauStatut: "a_prendre_en_charge",
              acteur: item.client._id,
              date: now
            }
          ]
        };
      })
    );

    console.log("Database seeded successfully!");
    console.log(`Users: ${users.length}`);
    console.log(`Secteurs: ${secteurs.length}`);
    console.log(`Sites: ${sites.length}`);
    console.log(`Interventions: ${interventions.length}`);

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeder error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();
