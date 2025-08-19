const express = require('express');
const BukuController = require('../controllers/bukuController');
const router = express.Router();


router.get('/', BukuController.index);
router.get('/create', BukuController.createForm);
router.post('/', BukuController.create);
router.get('/:id', BukuController.show);
router.get('/:id/edit', BukuController.editForm);
router.post('/:id/update', BukuController.update);
router.post('/:id/delete', BukuController.delete);

module.exports = router;