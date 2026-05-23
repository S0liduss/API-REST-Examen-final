const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/clientesController');
const { body } = require('express-validator');

// Reglas de validación
const validarCliente = [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  body('email').isEmail().withMessage('Email inválido')
];

// Definimos las rutas y las conectamos al controlador
router.get('/',     ctrl.getAll);
router.get('/:id',  ctrl.getOne);
router.post('/',    validarCliente, ctrl.create);
router.put('/:id',  validarCliente, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;