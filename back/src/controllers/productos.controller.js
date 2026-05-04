const pool = require('../config/db');

// GET todos los productos
const obtenerTodos = async (req, res) => {
  try {
    const [productos] = await pool.query('SELECT * FROM productos ORDER BY creado_at DESC');
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos', detalle: error.message });
  }
};

// GET producto por ID
const obtenerPorId = async (req, res) => {
  try {
    const [resultado] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
    if (resultado.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(resultado[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener producto', detalle: error.message });
  }
};

// POST crear producto
const crear = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria } = req.body;

    // Si subió imagen, guardamos el nombre del archivo
    const imagen = req.file ? req.file.filename : null;

    if (!nombre || !precio) {
      return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
    }

    const [resultado] = await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, descripcion, precio, stock || 0, categoria, imagen]
    );

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear producto', detalle: error.message });
  }
};

// PUT actualizar producto
const actualizar = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria } = req.body;
    const imagen = req.file ? req.file.filename : null;

    if (!nombre || !precio) {
      return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
    }

    let query, params;
    if (imagen) {
      query = 'UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=?, categoria=?, imagen=? WHERE id=?';
      params = [nombre, descripcion, precio, stock || 0, categoria, imagen, req.params.id];
    } else {
      query = 'UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=?, categoria=? WHERE id=?';
      params = [nombre, descripcion, precio, stock || 0, categoria, req.params.id];
    }

    const [resultado] = await pool.query(query, params);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ mensaje: 'Producto actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar producto', detalle: error.message });
  }
};

// DELETE eliminar producto
const eliminar = async (req, res) => {
  try {
    const [resultado] = await pool.query('DELETE FROM productos WHERE id = ?', [req.params.id]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar producto', detalle: error.message });
  }
};

// GET comentarios de un producto
const obtenerComentarios = async (req, res) => {
  try {
    const [comentarios] = await pool.query(
      'SELECT * FROM comentarios WHERE producto_id = ? ORDER BY creado_at DESC',
      [req.params.id]
    );
    res.json(comentarios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener comentarios', detalle: error.message });
  }
};

// POST agregar comentario a un producto
const agregarComentario = async (req, res) => {
  try {
    const { usuario, calificacion, comentario } = req.body;

    if (!usuario || !calificacion) {
      return res.status(400).json({ error: 'Usuario y calificación son obligatorios' });
    }
    if (calificacion < 1 || calificacion > 5) {
      return res.status(400).json({ error: 'La calificación debe ser entre 1 y 5' });
    }

    const [resultado] = await pool.query(
      'INSERT INTO comentarios (producto_id, usuario, calificacion, comentario) VALUES (?, ?, ?, ?)',
      [req.params.id, usuario, Number(calificacion), comentario || '']
    );

    const [nuevo] = await pool.query('SELECT * FROM comentarios WHERE id = ?', [resultado.insertId]);
    res.status(201).json(nuevo[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar comentario', detalle: error.message });
  }
};

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar, obtenerComentarios, agregarComentario };   