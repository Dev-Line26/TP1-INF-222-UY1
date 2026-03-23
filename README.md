# Blog Article Management API

API REST pour gérer des articles de blog — Projet L2 INF222

## Installation

```bash
npm install
```

## Démarrage

```bash
node app.js
```

## Endpoints

| Méthode | Route                   | Description                        |
|---------|-------------------------|------------------------------------|
| POST    | /api/articles           | Créer un article                   |
| GET     | /api/articles           | Lister tous les articles           |
| GET     | /api/articles/search?q= | Rechercher par titre ou contenu    |
| GET     | /api/articles/:id       | Récupérer un article par ID        |
| PUT     | /api/articles/:id       | Modifier un article                |
| DELETE  | /api/articles/:id       | Supprimer un article               |

## Documentation Swagger

http://localhost:3000/api-docs
