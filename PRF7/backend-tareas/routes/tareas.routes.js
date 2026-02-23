const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareas.controller');

// Definir rutas CRUD
router.post('/', tareasController.createTarea);
router.get('/', tareasController.getTareas);
router.put('/:id', tareasController.updateTarea);
router.delete('/:id', tareasController.deleteTarea);

module.exports = router;