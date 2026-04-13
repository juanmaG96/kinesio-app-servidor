const express = require('express');
const TurnoController = require('../Controllers/turnoController');
const router = express.Router();

router.get('/', TurnoController.getTurnos);
router.get('/fecha/:fecha', TurnoController.getTurnosByFecha);
router.get('/:id', TurnoController.getTurnoById);
router.get('/paciente/:pacienteId', TurnoController.getTurnosByPacienteId);
router.post('/', TurnoController.createTurno);
router.put('/:id', TurnoController.updateTurno);
router.patch('/cancelar/:id', TurnoController.cancelarTurnoById);
router.delete('/:id', TurnoController.deleteTurnoById);
router.delete('/:fecha', TurnoController.deleteTurnosLibresByFecha);

module.exports = router;