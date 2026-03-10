const mongoose = require('mongoose');

const reelSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  videoUrl: { type: String, required: true }, // URL на Rutube или видео
  company: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Реклама', 'Имидж', 'Клип', 'Reels'], 
    required: true 
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Reel', reelSchema);