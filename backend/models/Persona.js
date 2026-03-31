const mongoose = require('mongoose');

const PersonaSchema = new mongoose.Schema({
  nombre: String,
  apellido: String,
  edad: Number,
  correo: String,
  telefono: String,
  ciudad: String
});

module.exports = mongoose.model('Persona', PersonaSchema);