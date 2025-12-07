<<<<<<< HEAD
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a PostgreSQL en Render
const pool = new Pool({
  host: "dpg-d4qv0b2dbo4c73c34cm0-a",       // Host de Render
  port: 5432,                                 // Puerto
  user: "mi_pagina_db_up56_user",            // Usuario
  password: "At7JdDAbvV7UK9sQzq7KcpANnluDCcVX",                 // Tu contraseña
  database: "mi_pagina_db"              // Nombre de DB
});

// Crear tabla 'usuarios' si no existe
const crearTabla = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      nombre TEXT NOT NULL
    )
  `);
  console.log("Tabla 'usuarios' lista ✅");
};

// Llamamos a la función
crearTabla();

// Endpoint de prueba
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json({ time: result.rows[0] });
});

// Endpoint para guardar datos (ejemplo)
app.post("/usuarios", async (req, res) => {
  const { nombre } = req.body;
  const result = await pool.query(
    "INSERT INTO usuarios(nombre) VALUES($1) RETURNING *",
    [nombre]
  );
  res.json(result.rows[0]);
});

// Puerto
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor corriendo en puerto ${port}`));
=======
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a PostgreSQL en Render
const pool = new Pool({
  host: "dpg-d4qv0b2dbo4c73c34cm0-a",       // Host de Render
  port: 5432,                                 // Puerto
  user: "mi_pagina_db_up56_user",            // Usuario
  password: "At7JdDAbvV7UK9sQzq7KcpANnluDCcVX",                 // Tu contraseña
  database: "mi_pagina_db"              // Nombre de DB
});

// Crear tabla 'usuarios' si no existe
const crearTabla = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      nombre TEXT NOT NULL
    )
  `);
  console.log("Tabla 'usuarios' lista ✅");
};

// Llamamos a la función
crearTabla();

// Endpoint de prueba
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json({ time: result.rows[0] });
});

// Endpoint para guardar datos (ejemplo)
app.post("/usuarios", async (req, res) => {
  const { nombre } = req.body;
  const result = await pool.query(
    "INSERT INTO usuarios(nombre) VALUES($1) RETURNING *",
    [nombre]
  );
  res.json(result.rows[0]);
});

// Puerto
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor corriendo en puerto ${port}`));
>>>>>>> e52ca350dba6d0aad314239b689dce07dc8687fa
