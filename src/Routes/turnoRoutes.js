const express = require('express');
const TurnoController = require('../Controllers/turnoController');
const catchAsync = require('../Middleware/catchAsync');
const validateRequest = require('../Middleware/validateRequest');
const verifyToken = require('../Middleware/verifyToken');
const isAdmin = require('../Middleware/isAdmin');

const { 
    createTurnoSchema, 
    updateTurnoSchema, 
    getTurnosByFechaSchema, 
    getTurnosByParamsSchema 
} = require('../DTOs/turno.dto');

const router = express.Router();

router.use(verifyToken);

router.get('/', catchAsync(TurnoController.getTurnos));
router.get('/fecha/:fecha', validateRequest(getTurnosByFechaSchema), catchAsync(TurnoController.getTurnosByFecha));
router.get('/:id', validateRequest(getTurnosByParamsSchema), catchAsync(TurnoController.getTurnoById));
router.get('/paciente/:pacienteId', validateRequest({ params: getTurnosByParamsSchema.params }), catchAsync(TurnoController.getTurnosByPacienteId));
router.post('/', validateRequest(createTurnoSchema), isAdmin, catchAsync(TurnoController.createTurno));
router.put('/:id', validateRequest(updateTurnoSchema), isAdmin, catchAsync(TurnoController.updateTurno));
router.patch('/cancelar/:id', validateRequest(getTurnosByParamsSchema), isAdmin, catchAsync(TurnoController.cancelarTurnoById));
router.delete('/:id', validateRequest(getTurnosByParamsSchema), isAdmin, catchAsync(TurnoController.deleteTurnoById));
router.delete('/:fecha', validateRequest(getTurnosByFechaSchema), isAdmin, catchAsync(TurnoController.deleteTurnosLibresByFecha));

module.exports = router;