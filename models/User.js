const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },
  salt:     { type: String, required: true },
  nama:     { type: String, required: true, trim: true },
  role:     { type: String, enum: ['admin', 'petugas'], default: 'admin' }
}, { versionKey: false, timestamps: true });

module.exports = mongoose.model('User', userSchema, 'users');
