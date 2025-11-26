const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /api/autores - Recuperar todos los autores
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM autores');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/autores - Crear un nuevo autor 
router.post('/', async (req, res) => {
    const { nombre, email, imagen } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)',
            [nombre, email, imagen]
        );
        res.status(201).json({ id: result.insertId, nombre, email, imagen });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;