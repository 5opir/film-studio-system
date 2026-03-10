const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } }); // WebSocket

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

const dns = require('node:dns/promises');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Or ['1.1.1.1', '1.0.0.1']

const scriptRoutes = require('./routes/scriptRoutes');
app.use('/api/scripts', scriptRoutes);

const filmRoutes = require('./routes/filmRoutes');
app.use('/api/films', filmRoutes);

const reelRoutes = require('./routes/reelRoutes');
app.use('/api/reels', reelRoutes);

// Подключение MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Роуты
const authRoutes = require('./routes/authRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

// WebSocket: уведомления
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userId) => {
    socket.join(userId); // Подписка на комнату пользователя
  });

  // Пример: отправка уведомления (вызывайте в контроллерах)
  // io.to(userId).emit('notification', { message: 'Заявка обновлена' });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// В контроллерах (например, в updateApplication) добавьте:
// io.to(application.user.toString()).emit('notification', { message: `Заявка ${application._id} обновлена: ${status}` });

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));