const mongoose = require('mongoose');
require('dotenv').config();

async function updateFilms() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');

  const Film = mongoose.model('Film', new mongoose.Schema({}, { strict: false, collection: 'films' }));

  // Обновляем первый фильм с YouTube
  await Film.findByIdAndUpdate('69b030e83566c68a5eda0e49', {
    title: 'Never Gonna Give You Up',
    description: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    credits: 'Rick Astley'
  });
  console.log('Film 1 updated with YouTube');

  // Обновляем второй фильм с YouTube
  await Film.findByIdAndUpdate('69b03a970546303f7ba6a016', {
    title: 'Big Buck Bunny',
    description: 'Big Buck Bunny - Blender Foundation short film',
    trailerUrl: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
    fullVideoUrl: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
    credits: 'Blender Foundation'
  });
  console.log('Film 2 updated with YouTube');

  await mongoose.disconnect();
  console.log('Done!');
}

updateFilms().catch(console.error);
