const Film = require('../models/film.model');

const createFilm = async (req, res) => {
  const film = await Film.create(req.body);
  res.status(201).json(film);
};

const getAllFilms = async (req, res) => {
  const films = await Film.find();
  res.json(films);
};

const getFilm = async (req, res) => {
  const film = await Film.findById(req.params.id);
  if (!film) return res.status(404).json({ message: 'Фильм не найден' });
  res.json(film);
};

module.exports = { createFilm, getAllFilms, getFilm };