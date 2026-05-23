// Importamos dotenv para usar variables de entorno
require('dotenv').config();
const Database = require('better-sqlite3');
const path = require('path');

// La ruta de la BD viene del archivo .env
const db = new Database(path.resolve(process.env.DB_PATH));

// Activamos las llaves foráneas en SQLite (desactivadas por defecto)
db.pragma('foreign_keys = ON');

// Creamos la tabla cliente
db.exec(`
  CREATE TABLE IF NOT EXISTS cliente (
    id_cliente  INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre      TEXT    NOT NULL,
    email       TEXT    NOT NULL UNIQUE,
    telefono    TEXT,
    created_at  DATETIME DEFAULT (datetime('now'))
  )
`);

// Creamos la tabla pedido con llave foránea a cliente
db.exec(`
  CREATE TABLE IF NOT EXISTS pedido (
    id_pedido     INTEGER PRIMARY KEY AUTOINCREMENT,
    id_cliente    INTEGER NOT NULL,
    fecha_pedido  DATETIME DEFAULT (datetime('now')),
    total         REAL    NOT NULL CHECK(total > 0),  -- total debe ser mayor a 0
    estado        TEXT    NOT NULL DEFAULT 'pendiente',
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)  -- llave foránea
  )
`);

module.exports = db;