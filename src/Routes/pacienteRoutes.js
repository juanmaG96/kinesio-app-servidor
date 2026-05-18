const express = require('express');
const PacienteController = require('../Controllers/pacienteController');
const catchAsync = require('../Middleware/catchAsync');
const validateRequest = require('../Middleware/validateRequest');
const verifyToken = require('../Middleware/verifyToken');
const isAdmin = require('../Middleware/isAdmin');

const { 
    createPacienteSchema, 
    updatePacienteSchema, 
    getPacienteByIdSchema, 
    getPacienteByDniSchema 
} = require('../DTOs/paciente.dto');

const router = express.Router();

router.use(verifyToken);

router.get('/', catchAsync(PacienteController.getPacientes));
router.post('/', validateRequest(createPacienteSchema), isAdmin, catchAsync(PacienteController.createPaciente));
router.get('/:id', validateRequest(getPacienteByIdSchema), catchAsync(PacienteController.getPacienteById));
router.get('/dni/:dni', validateRequest(getPacienteByDniSchema), catchAsync(PacienteController.getPacienteByDni));
router.put('/:id', validateRequest(updatePacienteSchema), isAdmin, catchAsync(PacienteController.updatePaciente));
router.delete('/:id', validateRequest(getPacienteByIdSchema), isAdmin, catchAsync(PacienteController.deletePaciente));

module.exports = router;
