const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/pedidosController');
const { body } = require('express-validator');

// Reglas de validación
const validarPedido = [
  body('id_cliente').notEmpty().withMessage('El id_cliente es obligatorio'),
  body('total')
    .notEmpty().withMessage('El total es obligatorio')
    .isFloat({ gt: 0 }).withMessage('El total debe ser mayor a 0'),
  body('estado').notEmpty().withMessage('El estado es obligatorio')
];

router.get('/',     ctrl.getAll);
router.get('/:id',  ctrl.getOne);
router.post('/',    validarPedido, ctrl.create);
router.put('/:id',  validarPedido, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;