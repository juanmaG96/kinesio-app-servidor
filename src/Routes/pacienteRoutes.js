const express = require('express');
const PacienteController = require('../Controllers/pacienteController');
const router = express.Router();

router.get('/', PacienteController.getPacientes);
router.get('/:id', PacienteController.getPacienteById);
router.get('/dni/:dni', PacienteController.getPacienteByDni);
router.post('/', PacienteController.createPaciente);
router.put('/:id', PacienteController.updatePaciente);
router.delete('/:id', PacienteController.deletePaciente);

module.exports = router;
