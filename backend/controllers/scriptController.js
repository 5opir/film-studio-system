const Script = require('../models/script.model');
const Application = require('../models/application.model');

// Создать сценарий (сценарист)
const createScript = async (req, res) => {
  const { applicationId, content } = req.body;
  const script = await Script.create({
    application: applicationId,
    content,
  });
  await Application.findByIdAndUpdate(applicationId, { script: script._id });
  res.status(201).json(script);
};

// Добавить feedback (заказчик)
const addFeedback = async (req, res) => {
  const { scriptId, comment } = req.body;
  const script = await Script.findByIdAndUpdate(
    scriptId,
    { $push: { feedback: { user: req.user.id, comment } } },
    { new: true }
  );
  res.json(script);
};

// Утвердить сценарий (заказчик)
const approveScript = async (req, res) => {
  const { scriptId } = req.params;
  const script = await Script.findByIdAndUpdate(scriptId, { approved: true }, { new: true });
  res.json(script);
};

// Обновить финальные сроки/бюджет (режиссёр)
const updateFinal = async (req, res) => {
  const { applicationId } = req.params;
  const { finalDeadlines, finalBudget } = req.body;
  const app = await Application.findByIdAndUpdate(
    applicationId,
    { finalDeadlines, finalBudget, status: 'in_progress' },
    { new: true }
  );
  res.json(app);
};

module.exports = { createScript, addFeedback, approveScript, updateFinal };