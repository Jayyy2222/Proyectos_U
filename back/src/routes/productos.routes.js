const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const controller = require('../controllers/productos.controller');
const verifyToken = require('../middleware/verifyToken');

// Configuración de multer para guardar imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const nombreUnico = Date.now() + '-' + file.originalname;
    cb(null, nombreUnico);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const tiposPermitidos = /jpeg|jpg|png|webp/;
    const esValido = tiposPermitidos.test(file.mimetype);
    if (esValido) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten imágenes JPG, PNG o WEBP'));
    }
  }
});

// Endpoints
router.get('/', controller.obtenerTodos);
router.get('/:id/comentarios', controller.obtenerComentarios);
router.post('/:id/comentarios', controller.agregarComentario);
router.get('/:id', controller.obtenerPorId);
router.post('/', verifyToken, upload.single('imagen'), controller.crear);
router.put('/:id', verifyToken, upload.single('imagen'), controller.actualizar);
router.delete('/:id', verifyToken, controller.eliminar);

module.exports = router;