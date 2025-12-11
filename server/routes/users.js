const express = require('express');
const router = express.Router();
const { users } = require('../crud');

// POST /api/users - Create
router.post('/', async (req, res) => {
  try {
    const result = await users.createUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/users - Read all
router.get('/', async (req, res) => {
  try {
    const result = await users.getAllUsers();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/users/email/:email - Read by Email (must come before /:id)
router.get('/email/:email', async (req, res) => {
  try {
    const result = await users.getUserByEmail(req.params.email);
    if (!result) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/users/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await users.getUserById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/users/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await users.updateUser(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/users/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await users.deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

