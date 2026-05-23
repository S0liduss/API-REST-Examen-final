const db = require('../database');
const { validationResult } = require('express-validator');

// GET /clientes - Obtener todos los clientes
const getAll = (req, res) => {
  try {
    const clientes = db.prepare('SELECT * FROM cliente').all();
    res.json(clientes);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener clientes' });
  }
};

// GET /clientes/:id - Obtener un cliente por ID
const getOne = (req, res) => {
  try {
    const cliente = db
      .prepare('SELECT * FROM cliente WHERE id_cliente = ?')
      .get(req.params.id);

    if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar cliente' });
  }
};

// POST /clientes - Crear un cliente
const create = (req, res) => {
  // Verificamos errores de validación
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { nombre, email, telefono } = req.body;

  try {
    const result = db
      .prepare('INSERT INTO cliente (nombre, email, telefono) VALUES (?, ?, ?)')
      .run(nombre, email, telefono || null);

    res.status(201).json({
      message: 'Cliente creado',
      id_cliente: result.lastInsertRowid
    });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    res.status(500).json({ error: 'Error al crear cliente' });
  }
};

// PUT /clientes/:id - Actualizar un cliente
const update = (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { nombre, email, telefono } = req.body;

  try {
    const result = db
      .prepare('UPDATE cliente SET nombre = ?, email = ?, telefono = ? WHERE id_cliente = ?')
      .run(nombre, email, telefono || null, req.params.id);

    if (result.changes === 0)
      return res.status(404).json({ error: 'Cliente no encontrado' });

    res.json({ message: 'Cliente actualizado' });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'El email ya está en uso' });
    }
    res.status(500).json({ error: 'Error al actualizar cliente' });
  }
};

// DELETE /clientes/:id - Eliminar un cliente
const remove = (req, res) => {
  try {
    const result = db
      .prepare('DELETE FROM cliente WHERE id_cliente = ?')
      .run(req.params.id);

    if (result.changes === 0)
      return res.status(404).json({ error: 'Cliente no encontrado' });

    // 204 No Content: eliminación exitosa sin cuerpo de respuesta
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar cliente' });
  }
};

module.exports = { getAll, getOne, create, update, remove };