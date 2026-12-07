
const express = require('express');


const router = express.Router();


const { pool } = require('../config/database');

// GET: Retrieve all posts
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM posts ORDER BY created_at DESC'
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch posts' });
    }
});

// GET: Retrieve one post by ID
router.get('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        const result = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch post' });
    }
});

// POST: Create a new post
router.post('/', async (req, res) => {
    try {
        const { body } = req.body;

        if (typeof body !== 'string' || !body.trim()) {
            return res.status(400).json({ error: 'Post body is required' });
        }

        const result = await pool.query(
            'INSERT INTO posts (body) VALUES ($1) RETURNING *',
            [body.trim()]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create post' });
    }
});

// PUT: Update a post
router.put('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { body } = req.body;

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        if (typeof body !== 'string' || !body.trim()) {
            return res.status(400).json({ error: 'Post body is required' });
        }

        const result = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2 RETURNING *',
            [body.trim(), id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update post' });
    }
});

// DELETE: Delete one post
router.delete('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ error: 'Invalid post ID' });
        }

        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        res.json({ message: 'Post deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete post' });
    }
});

// DELETE: Delete all posts
router.delete('/', async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM posts');

        res.json({
            message: 'All posts deleted',
            deletedCount: result.rowCount
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete posts' });
    }
});

module.exports = router;
