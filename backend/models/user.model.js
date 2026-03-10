const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Хэшируйте с bcrypt
  name: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['customer', 'producer', 'scriptwriter', 'director'], 
    required: true 
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);