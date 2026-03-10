const mongoose = require('mongoose');

const filmSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  trailerUrl: { type: String }, // URL на Rutube
  posterUrl: { type: String }, // URL постера
  type: { 
    type: String, 
    enum: ['Художественные', 'Документальные'], 
    required: true 
  },
  fullVideoUrl: { type: String }, // Если в открытом доступе
  credits: { type: String }, // Титры
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Film', filmSchema);