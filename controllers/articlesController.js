const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

// GET tous les articles (avec filtres optionnels)
const getAllArticles = (req, res) => {
  const { auteur, date } = req.query;
  let query = 'SELECT * FROM articles';
  const params = [];

  if (auteur || date) {
    const conditions = [];
    if (auteur) { conditions.push('auteur = ?'); params.push(auteur); }
    if (date)   { conditions.push('date LIKE ?'); params.push(`${date}%`); }
    query += ' WHERE ' + conditions.join(' AND ');
  }

  const articles = db.prepare(query).all(...params);
  res.json(articles);
};

// GET recherche par titre ou contenu
const searchArticles = (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ message: 'Paramètre q requis' });

  const articles = db.prepare(
    "SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?"
  ).all(`%${q}%`, `%${q}%`);

  res.json(articles);
};

// GET un article par ID
const getArticleById = (req, res) => {
  const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!article) return res.status(404).json({ message: 'Article non trouvé' });
  res.json(article);
};

// POST créer un article
const createArticle = (req, res) => {
  const { titre, contenu, auteur } = req.body;
  if (!titre || !contenu || !auteur)
    return res.status(400).json({ message: 'Champs manquants : titre, contenu, auteur' });

  const id = uuidv4();
  const date = new Date().toISOString();

  db.prepare('INSERT INTO articles (id, titre, contenu, auteur, date) VALUES (?, ?, ?, ?, ?)')
    .run(id, titre, contenu, auteur, date);

  res.status(201).json({ id, titre, contenu, auteur, date });
};

// PUT modifier un article
const updateArticle = (req, res) => {
  const { titre, contenu, auteur } = req.body;
  const existing = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Article non trouvé' });

  db.prepare('UPDATE articles SET titre = ?, contenu = ?, auteur = ? WHERE id = ?')
    .run(
      titre   ?? existing.titre,
      contenu ?? existing.contenu,
      auteur  ?? existing.auteur,
      req.params.id
    );

  res.json({ message: 'Article mis à jour avec succès' });
};

// DELETE supprimer un article
const deleteArticle = (req, res) => {
  const existing = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ message: 'Article non trouvé' });

  db.prepare('DELETE FROM articles WHERE id = ?').run(req.params.id);
  res.json({ message: 'Article supprimé avec succès' });
};

module.exports = { getAllArticles, searchArticles, getArticleById, createArticle, updateArticle, deleteArticle };
