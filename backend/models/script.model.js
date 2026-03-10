const mongoose = require('mongoose');

const scriptSchema = new mongoose.Schema({
  application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true },
  content: { type: String }, // Текст сценария или URL на файл (PDF)
  version: { type: Number, default: 1 },
  feedback: [{ 
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    comment: { type: String },
    date: { type: Date, default: Date.now }
  }], // Обратная связь от заказчика
  approved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Script', scriptSchema);