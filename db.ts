import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./conversions.db");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS conversions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usd_amount REAL,
    target_currency TEXT,
    converted_amount REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

export default db;
