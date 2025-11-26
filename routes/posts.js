const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /api/posts - Recuperar posts con datos del autor 
router.get('/', async (req, res) => {
    try {
        // Hacemos JOIN para traer los datos del autor y no solo el ID
        const query = `
            SELECT posts.*, autores.nombre as autor_nombre, autores.email as autor_email, autores.imagen as autor_imagen 
            FROM posts 
            JOIN autores ON posts.autor_id = autores.id
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/posts - Crear nuevo post 
router.post('/', async (req, res) => {
    const { titulo, descripcion, categoria, autor_id } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO posts (titulo, descripcion, categoria, autor_id) VALUES (?, ?, ?, ?)',
            [titulo, descripcion, categoria, autor_id]
        );
        // Devolvemos el post creado
        res.status(201).json({ 
            id: result.insertId, titulo, descripcion, categoria, autor_id 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/posts/autor/:autor_id 
// Recuperar posts de un autor en concreto
router.get('/autor/:autor_id', async (req, res) => {
    const { autor_id } = req.params;
    try {
        const query = `
            SELECT * FROM posts 
            WHERE autor_id = ?
        `;
        const [rows] = await db.query(query, [autor_id]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;