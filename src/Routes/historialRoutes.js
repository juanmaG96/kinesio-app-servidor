const express = require('express');
const HistorialController = require('../Controllers/historialController');
const catchAsync = require('../Middleware/catchAsync');
const validateRequest = require('../Middleware/validateRequest');
const verifyToken = require('../Middleware/verifyToken');
const { 
    createHistorialSchema, 
    updateHistorialSchema, 
    getHistorialesPacienteSchema 
} = require('../DTOs/historial.dto');

const router = express.Router();

router.use(verifyToken);

router.get('/paciente/:pacienteId', validateRequest(getHistorialesPacienteSchema), catchAsync(HistorialController.getHistorialesPaciente));
router.post('/', validateRequest(createHistorialSchema), catchAsync(HistorialController.createHistorial));
router.get('/fecha/:fecha', catchAsync(HistorialController.gethistorialByFecha));
router.put('/:id', validateRequest(updateHistorialSchema), catchAsync(HistorialController.updateHistorial));

module.exports = router;