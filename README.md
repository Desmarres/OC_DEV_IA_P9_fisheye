# FishEye

Prototype du site FishEye, une plateforme qui présente des photographes freelances et leurs travaux (photos et vidéos).

Le projet est construit avec **Next.js (App Router)**. Les données sont stockées dans une base **SQLite** locale, interrogée avec **Prisma**. Il n'y a pas d'API séparée : les server components appellent directement les fonctions de `app/lib/prisma-db.js`.

## Technologies

| Outil | Version | Rôle |
|-------|---------|------|
| Next.js | 16 | Framework React (App Router, server components) |
| React | 19 | Interface |
| Prisma | 7 | ORM : schéma, migrations, seed, client |
| SQLite | via `@prisma/adapter-better-sqlite3` | Base de données locale (fichier `dev.db`) |
| ESLint | 9 | Qualité du code (configuration Next.js par défaut) |

## Prérequis

- **Node.js** 20.19+, 22.12+ ou 24+ (versions exigées par Prisma 7)
- **npm**

## Installation

Les commandes suivantes se lancent à la racine du projet.

### 1. Installer les dépendances

```bash
npm install
```

### 2. Créer le fichier d'environnement

Le fichier `.env` n'est pas versionné. Il faut le créer à partir du modèle `.env.example` :

```bash
# macOS / Linux / Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

Il contient une seule variable, `DATABASE_URL`, qui indique où se trouve le fichier SQLite (`file:dev.db`, à la racine du projet).

### 3. Générer le client Prisma

```bash
npx prisma generate
```

Cette commande crée le client dans `app/generated/prisma/` à partir de `prisma/schema.prisma`. Ce dossier est régénérable : il n'est pas versionné.

### 4. Créer la base de données

```bash
npx prisma migrate dev
```

Cette commande crée `dev.db` et applique les migrations de `prisma/migrations/` (tables `Photographer` et `Media`).

### 5. Remplir la base

```bash
npx prisma db seed
```

Cette commande exécute `prisma/seed.js` avec `tsx`, et insère les données de `data/photographer.json` et `data/media.json`.

> ⚠️ À lancer **une seule fois**. Les identifiants viennent des fichiers JSON : un second lancement échoue sur une contrainte d'unicité. Pour repartir d'une base propre : `npx prisma migrate reset` (supprime toutes les données et réapplique les migrations), puis `npx prisma db seed`.

### 6. Lancer le serveur de développement

```bash
npm run dev
```

Le site est ensuite disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts utiles

| Commande | Rôle |
|----------|------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production (après le build) |
| `npm run lint` | Analyse ESLint |
| `npx prisma studio` | Interface web pour consulter et modifier la base |

## Structure du projet

```
fisheye/
├── app/
│   ├── generated/prisma/   # Client Prisma généré (non versionné)
│   ├── lib/
│   │   ├── prisma-connect.js  # Création unique du client Prisma (adaptateur SQLite)
│   │   └── prisma-db.js       # Fonctions d'accès aux données
│   ├── layout.js
│   └── page.js
├── data/                   # Données initiales (JSON) utilisées par le seed
├── prisma/
│   ├── migrations/         # Historique SQL du schéma
│   ├── schema.prisma       # Modèles Photographer et Media
│   └── seed.js             # Script de remplissage de la base
├── public/                 # Photos, vidéos et portraits des photographes
├── .env.example            # Modèle du fichier d'environnement
└── prisma7.config.ts       # Configuration Prisma (schéma, migrations, seed, URL de la base)
```

## Accès aux données

`app/lib/prisma-db.js` expose les fonctions utilisées par les pages :

| Fonction | Rôle |
|----------|------|
| `getAllPhotographers()` | Liste de tous les photographes |
| `getPhotographer(id)` | Un photographe à partir de son identifiant |
| `getAllMediasForPhotographer(photographerId)` | Médias (photos et vidéos) d'un photographe |
| `updateNumberOfLikes(mediaId, newNumberOfLikes)` | Mise à jour du nombre de likes d'un média |

## Note sur la version de Prisma

Le guide d'installation fourni avec le projet a été écrit pour une version antérieure de Prisma. Avec Prisma 7, plusieurs points changent, et ce projet les applique :

- l'URL de la base est déclarée dans `prisma7.config.ts` (lue depuis `.env`), et non plus dans `schema.prisma` ;
- la commande de seed est déclarée dans `prisma7.config.ts`, et non plus dans `package.json` ;
- `PrismaClient` exige un **adaptateur** : ici `PrismaBetterSqlite3` pour SQLite ;
- le client est généré en TypeScript (`client.ts`), d'où l'utilisation de `tsx` pour exécuter le seed hors de Next.js.
