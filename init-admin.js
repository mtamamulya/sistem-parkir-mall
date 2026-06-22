/**
 * Jalankan sekali untuk membuat akun admin default:
 *   node init-admin.js
 */
const mongoose = require('mongoose');
const User     = require('./models/User');
const { hashPassword } = require('./utils/auth');

mongoose.connect('mongodb://localhost:27017/sistem_parkir_mall')
  .then(async () => {
    const existing = await User.findOne({ username: 'admin' });
    if (existing) {
      console.log('⚠️  Admin sudah ada, tidak perlu dibuat ulang.');
      return;
    }

    const { hash, salt } = hashPassword('admin123');
    await User.create({ username: 'admin', password: hash, salt, nama: 'Administrator', role: 'admin' });

    console.log('✅ Akun admin berhasil dibuat!');
    console.log('   Username : admin');
    console.log('   Password : admin123');
    console.log('\n   Segera ubah password setelah login pertama.');
  })
  .catch(err => console.error('❌ Error:', err.message))
  .finally(() => mongoose.disconnect());
