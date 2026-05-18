const express = require('express');
const FeriadosController = require('../Controllers/feriadosController');
const catchAsync = require('../Middleware/catchAsync');
const verifyToken = require('../Middleware/verifyToken');

const router = express.Router();

router.use(verifyToken);

router.get('/:anio', catchAsync(FeriadosController.getFeriadosbyAnio));

module.exports = router;