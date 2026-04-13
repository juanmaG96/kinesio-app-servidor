const express = require('express');
const HistorialController = require('../Controllers/historialController');
const router = express.Router();

router.get('/:id', HistorialController.getHistorialesPaciente);
router.post('/', HistorialController.createHistorial);
router.get('/fecha/:fecha', HistorialController.gethistorialByFecha);
router.put('/:id', HistorialController.updateHistorial);

module.exports = router;