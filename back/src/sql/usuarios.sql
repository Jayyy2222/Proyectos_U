-- Tabla de usuarios para autenticación
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin', 'usuario') DEFAULT 'usuario',
  creado_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ejecutar el script seed.js para crear el usuario administrador:
-- node src/scripts/seed.js
