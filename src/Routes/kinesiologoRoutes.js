const express = require('express');
const KinesiologoController = require('../Controllers/kinesiologoController');
const router = express.Router();

router.get('/', KinesiologoController.getKinesiologos);
router.get('/:id', KinesiologoController.getKinesiologoById);
router.get('/dni/:dni', KinesiologoController.getKinesiologoByDni);
router.post('/', KinesiologoController.createKinesiologo);
router.put('/:id', KinesiologoController.updateKinesiologo);
router.delete('/:id', KinesiologoController.deleteKinesiologo);

module.exports = router;
