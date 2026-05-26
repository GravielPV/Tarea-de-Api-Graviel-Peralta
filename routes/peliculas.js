const express = require("express");
const router = express.Router();
const Pelicula = require("../models/Pelicula");

// GET - Obtener todas las peliculas
router.get("/", (req, res) => {
  Pelicula.getAll((err, peliculas) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(peliculas);
  });
});

// GET - Obtener una pelicula por ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  Pelicula.getById(id, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0)
      return res.status(404).send("Pelicula no encontrada");
    res.json(rows[0]);
  });
});

// POST - Crear una pelicula
router.post("/", (req, res) => {
  const pelicula = req.body;
  Pelicula.create(pelicula, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, ...pelicula });
  });
});

// PUT - Actualizar una pelicula
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const pelicula = req.body;
  Pelicula.update(id, pelicula, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).send("Pelicula no encontrada");
    res.json({ id, ...pelicula });
  });
});

// DELETE - Eliminar una pelicula
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  Pelicula.delete(id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).send("Pelicula no encontrada");
    res.send("Borramos la peli Manin");
  });
});

module.exports = router;
