const express = require('express');
const FeriadosController = require('../Controllers/feriadosController');
const router = express.Router();

router.get('/:anio', FeriadosController.getFeriadosbyAnio);

module.exports = router;