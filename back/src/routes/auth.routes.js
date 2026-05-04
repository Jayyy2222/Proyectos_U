const express = require('express');
const router = express.Router();
const { login, registrar, logout } = require('../controllers/auth.controller');
const verifyToken = require('../middleware/verifyToken');

// POST /api/auth/registro
router.post('/registro', registrar);

// POST /api/auth/login
router.post('/login', login);

// POST /api/auth/logout  (requiere token válido)
router.post('/logout', verifyToken, logout);

module.exports = router;
