const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Заказчик
  type: { 
    type: String, 
    enum: ['Реклама', 'Клип', 'Reels', 'Другое'], 
    required: true 
  },
  description: { type: String, required: true },
  deadlines: { type: String }, // Предварительные сроки (строка или Date range)
  budget: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected', 'in_progress', 'completed'], 
    default: 'pending' 
  },
  producerDecision: { type: String }, // Комментарий продюсера
  script: { type: mongoose.Schema.Types.ObjectId, ref: 'Script' }, // Ссылка на сценарий
  finalDeadlines: { type: String }, // Итоговые сроки от режиссера
  finalBudget: { type: Number }, // Итоговый бюджет
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);