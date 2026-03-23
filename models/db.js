const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '../../blog.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id TEXT PRIMARY KEY,
    titre TEXT NOT NULL,
    contenu TEXT NOT NULL,
    auteur TEXT NOT NULL,
    date TEXT NOT NULL
  )
`);

module.exports = db;
