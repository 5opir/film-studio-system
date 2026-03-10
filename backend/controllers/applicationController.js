const Application = require('../models/application.model');

// Авто-валидация
const validateApplication = (budget, deadlines) => {
  if (budget < 10000) return { valid: false, message: 'Бюджет слишком мал (минимум 10000)' };
  
  const today = new Date();
  const deadlineDate = new Date(deadlines);
  if (deadlineDate < today) return { valid: false, message: 'Сроки в прошлом' };
  
  // Простая проверка "календаря" (замените на реальный, напр. Google Calendar API)
  const minLeadTime = 30 * 24 * 60 * 60 * 1000; // 30 дней
  if (deadlineDate - today < minLeadTime) return { valid: false, message: 'Сроки слишком сжатые (минимум 30 дней)' };
  
  return { valid: true };
};

const createApplication = async (req, res) => {
  const { type, description, deadlines, budget } = req.body;
  const validation = validateApplication(budget, deadlines);
  if (!validation.valid) return res.status(400).json({ message: validation.message, status: 'rejected' });

  const application = await Application.create({
    user: req.user.id, // Из JWT
    type,
    description,
    deadlines,
    budget,
    status: 'pending' // Изначально pending, ждёт продюсера
  });

  // Здесь можно отправить уведомление (см. WebSocket ниже)
  res.status(201).json({ application, message: 'Заявка создана и предварительно одобрена' });
};

const getAllApplications = async (req, res) => {
  let query = {};
  if (req.user.role !== 'producer') {
    query = { user: req.user.id }; // Только свои для customer
  }
  const applications = await Application.find(query).populate('user', 'name email');
  res.json(applications);
};

const getApplication = async (req, res) => {
  const application = await Application.findById(req.params.id).populate('user', 'name email');
  if (!application) return res.status(404).json({ message: 'Заявка не найдена' });
  res.json(application);
};

const updateApplication = async (req, res) => {
  const { status, producerDecision } = req.body;
  const application = await Application.findByIdAndUpdate(
    req.params.id,
    { status, producerDecision },
    { new: true }
  );
  if (!application) return res.status(404).json({ message: 'Заявка не найдена' });

  // Отправить уведомление заказчику (см. WebSocket)
  res.json(application);
};

const deleteApplication = async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) return res.status(404).json({ message: 'Заявка не найдена' });
  res.json({ message: 'Заявка удалена' });
};

module.exports = {
  createApplication,
  getAllApplications,
  getApplication,
  updateApplication,
  deleteApplication
};