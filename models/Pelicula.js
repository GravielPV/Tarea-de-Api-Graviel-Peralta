const db = require("../db");

const Pelicula = {
  getAll: (callback) => {
    db.query("SELECT * FROM peliculas", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM peliculas WHERE id = ?", [id], callback);
  },

  create: (pelicula, callback) => {
    const { titulo, director, anio, genero } = pelicula;
    db.query(
      "INSERT INTO peliculas (titulo, director, anio, genero) VALUES (?, ?, ?, ?)",
      [titulo, director, anio, genero],
      callback,
    );
  },

  update: (id, pelicula, callback) => {
    const { titulo, director, anio, genero } = pelicula;
    db.query(
      "UPDATE peliculas SET titulo = ?, director = ?, anio = ?, genero = ? WHERE id = ?",
      [titulo, director, anio, genero, id],
      callback,
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM peliculas WHERE id = ?", [id], callback);
  },
};

module.exports = Pelicula;
