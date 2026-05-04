// Script para crear el usuario administrador por defecto
// Ejecutar una sola vez: node src/scripts/seed.js

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const db = require('../config/db');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    // Crear tabla si no existe
    await db.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        rol ENUM('admin', 'usuario') DEFAULT 'usuario',
        creado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const email = 'admin@tienda.com';
    const [existe] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);

    if (existe.length > 0) {
      console.log('⚠️  El usuario admin ya existe.');
      process.exit(0);
    }

    const hash = await bcrypt.hash('admin123', 10);
    await db.query(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      ['Administrador', email, hash, 'admin']
    );

    console.log('✅ Usuario admin creado exitosamente');
    console.log('   Email:    admin@tienda.com');
    console.log('   Password: admin123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error al crear usuario:', err.message);
    process.exit(1);
  }
}

seed();
