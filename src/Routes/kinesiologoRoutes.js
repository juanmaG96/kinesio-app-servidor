const express = require('express');
const KinesiologoController = require('../Controllers/kinesiologoController');
const catchAsync = require('../Middleware/catchAsync');
const validateRequest = require('../Middleware/validateRequest');
const verifyToken = require('../Middleware/verifyToken');
const isAdmin = require('../Middleware/isAdmin');

const { 
    createKinesiologoSchema, 
    updateKinesiologoSchema, 
    getKinesiologoByIdSchema 
} = require('../DTOs/kinesiologo.dto');

const router = express.Router();

router.use(verifyToken);

router.get('/', catchAsync(KinesiologoController.getKinesiologos));
router.post('/', validateRequest(createKinesiologoSchema), isAdmin, catchAsync(KinesiologoController.createKinesiologo));
router.get('/:id', validateRequest(getKinesiologoByIdSchema), catchAsync(KinesiologoController.getKinesiologoById));
router.put('/:id', validateRequest(updateKinesiologoSchema), isAdmin, catchAsync(KinesiologoController.updateKinesiologo));
router.delete('/:id', validateRequest(getKinesiologoByIdSchema), isAdmin, catchAsync(KinesiologoController.deleteKinesiologo));

module.exports = router;