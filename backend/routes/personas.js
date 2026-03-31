const express = require('express');
const router = express.Router();
const Persona = require('../models/Persona');

// ✅ Obtener personas
router.get('/', async (req, res) => {
  try {
    const personas = await Persona.find();
    res.json(personas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener personas' });
  }
});

// ✅ Guardar persona
router.post('/', async (req, res) => {
  try {
    const nueva = new Persona(req.body);
    await nueva.save();
    res.json(nueva);
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar persona' });
  }
});

module.exports = router;