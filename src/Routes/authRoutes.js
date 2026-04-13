const express = require('express');
const AuthController = require('../Controllers/authController');
const verifyToken = require('../Middleware/verifyToken');
const router = express.Router();

// Ruta de login (no requiere verificación de token)
router.post('/login', AuthController.login);

// Ruta protegida de ejemplo (requiere verificación de token)
router.get('/protected', verifyToken, (req, res) => {
    res.json({ message: 'Acceso concedido a la ruta protegida', user: req.user });
});

module.exports = router;