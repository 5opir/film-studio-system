const Reel = require('../models/reel.model');

const createReel = async (req, res) => {
  const reel = await Reel.create(req.body);
  res.status(201).json(reel);
};

const getAllReels = async (req, res) => {
  const films = await Reel.find();
  res.json(films);
};

const getReel = async (req, res) => {
  const reel = await Reel.findById(req.params.id);
  if (!reel) return res.status(404).json({ message: 'Reel не найден' });
  res.json(reel);
};

module.exports = { createReel, getAllReels, getReel };