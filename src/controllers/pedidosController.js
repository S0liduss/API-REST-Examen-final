const db = require('../database');
const { validationResult } = require('express-validator');

// GET /pedidos - Obtener todos los pedidos con datos del cliente
const getAll = (req, res) => {
  try {
    // JOIN para traer también el nombre del cliente
    const pedidos = db.prepare(`
      SELECT p.*, c.nombre AS nombre_cliente, c.email AS email_cliente
      FROM pedido p
      JOIN cliente c ON p.id_cliente = c.id_cliente
    `).all();
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
};

// GET /pedidos/:id - Obtener un pedido por ID
const getOne = (req, res) => {
  try {
    const pedido = db.prepare(`
      SELECT p.*, c.nombre AS nombre_cliente, c.email AS email_cliente
      FROM pedido p
      JOIN cliente c ON p.id_cliente = c.id_cliente
      WHERE p.id_pedido = ?
    `).get(req.params.id);

    if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json(pedido);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar pedido' });
  }
};

// POST /pedidos - Crear un pedido
const create = (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { id_cliente, total, estado } = req.body;

  // Verificamos que el cliente existe antes de crear el pedido
  const cliente = db
    .prepare('SELECT id_cliente FROM cliente WHERE id_cliente = ?')
    .get(id_cliente);

  if (!cliente) return res.status(404).json({ error: 'El cliente no existe' });

  try {
    const result = db
      .prepare('INSERT INTO pedido (id_cliente, total, estado) VALUES (?, ?, ?)')
      .run(id_cliente, total, estado);

    res.status(201).json({
      message: 'Pedido creado',
      id_pedido: result.lastInsertRowid
    });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear pedido' });
  }
};

// PUT /pedidos/:id - Actualizar un pedido
const update = (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { id_cliente, total, estado } = req.body;

  // Verificamos que el cliente existe
  const cliente = db
    .prepare('SELECT id_cliente FROM cliente WHERE id_cliente = ?')
    .get(id_cliente);

  if (!cliente) return res.status(404).json({ error: 'El cliente no existe' });

  try {
    const result = db
      .prepare('UPDATE pedido SET id_cliente = ?, total = ?, estado = ? WHERE id_pedido = ?')
      .run(id_cliente, total, estado, req.params.id);

    if (result.changes === 0)
      return res.status(404).json({ error: 'Pedido no encontrado' });

    res.json({ message: 'Pedido actualizado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar pedido' });
  }
};

// DELETE /pedidos/:id - Eliminar un pedido
const remove = (req, res) => {
  try {
    const result = db
      .prepare('DELETE FROM pedido WHERE id_pedido = ?')
      .run(req.params.id);

    if (result.changes === 0)
      return res.status(404).json({ error: 'Pedido no encontrado' });

    // 204 No Content: eliminación exitosa
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar pedido' });
  }
};

module.exports = { getAll, getOne, create, update, remove };