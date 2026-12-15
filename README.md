# GeoAssist

Application web de suivi d’interventions techniques géolocalisées. Le projet réunit une API Node.js/Express, une base MongoDB et une interface React.

## Fonctions

- Connexion avec comptes client et technicien, session JWT et accès adapté au rôle.
- Côté client : gestion des sites, signalement et suivi des interventions, journal, notes et statistiques par secteur/période.
- Côté technicien : disponibilité, position, recherche d’interventions jusqu’à 50 km, prise en charge, démarrage et clôture d’une mission.
- Coordonnées stockées en GeoJSON `[longitude, latitude]`; recherche proximité avec index MongoDB `2dsphere`.
- Conservation de l’historique des changements de statut et calcul des délais de résolution.

## Démarrage avec Docker

Prérequis : Docker Engine et le plugin Docker Compose.

```bash
docker compose up --build -d
```

- Interface : <http://localhost:5173>
- Vérification de l’API : <http://localhost:5000/api/health>
- MongoDB : `localhost:27017`

Pour suivre les journaux : `docker compose logs -f backend frontend mongo`. Pour arrêter : `docker compose down`. Les données MongoDB restent dans le volume `mongo_data`; `docker compose down -v` les efface.

### Données de démonstration

La commande suivante remplace toutes les données applicatives de la base par le jeu de démonstration. À utiliser uniquement si l’on accepte cette réinitialisation :

```bash
docker compose exec backend npm run seed
```

Comptes présents après le seed : `client1@gmail.com`, `client2@gmail.com`, `tech1@gmail.com`, `tech2@gmail.com`, `tech3@gmail.com`. Le mot de passe commun défini par le script est `AZERTYUIOP`.

## API principale

Toutes les routes métier demandent un jeton Bearer sauf `POST /api/auth/login` et `GET /api/health`.

| Méthode | Chemin | Accès | Rôle |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | public | Connexion |
| `GET` | `/api/auth/me` | connecté | Profil courant |
| `GET` | `/api/secteurs?actif=true` | connecté | Secteurs |
| `GET`, `POST`, `PATCH` | `/api/sites` | connecté | Lister, créer, modifier ses sites (client) |
| `GET`, `POST` | `/api/interventions` | connecté | Lister ses interventions; création client |
| `GET` | `/api/interventions/:id` | connecté | Détail autorisé au propriétaire/technicien assigné |
| `GET` | `/api/interventions/proches?rayon=10` | technicien | Recherche géographique |
| `PATCH` | `/api/interventions/:id/prise-en-charge` | technicien | Prendre une intervention dans le rayon |
| `PATCH` | `/api/interventions/:id/statut` | technicien | Démarrer ou clôturer selon la transition permise |
| `POST` | `/api/interventions/:id/notes` | participant assigné | Ajouter une note avant clôture |
| `PATCH` | `/api/techniciens/me/position` | technicien | Mettre à jour sa position |
| `PATCH` | `/api/techniciens/me/disponibilite` | technicien | Changer sa disponibilité |
| `GET` | `/api/statistiques/secteurs?debut=2026-01-01&fin=2026-12-31` | client | Statistiques sur la date de signalement |

Les corps JSON et paramètres sont validés côté API. Les erreurs suivent le format `{ "message": "..." }`.

## Configuration et commandes utiles

Compose fournit les variables de développement (`MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`, `VITE_API_URL`). Pour un déploiement, remplacer les secrets de développement par des valeurs privées et ne pas exposer MongoDB publiquement.

```bash
docker compose ps
docker compose logs --tail=100 backend
docker compose exec backend npm test
docker compose exec frontend npm run lint
docker compose exec frontend npm run build
```

Le frontend peut aussi être lancé localement depuis `frontend/` avec `npm install` puis `npm run dev`. L’API se lance depuis `backend/` avec `npm install` et `npm run dev`, avec un fichier `.env` contenant au minimum `MONGO_URI` et `JWT_SECRET`.

## Organisation

- `backend/src`: API, règles métier, accès MongoDB, validation et routes.
- `backend/scripts/seed.js`: données de démonstration.
- `frontend/src`: interface React, appels API, composants et parcours par rôle.
- `docker-compose.yml`: démarrage coordonné des trois services.
