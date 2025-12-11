const express = require('express');
const router = express.Router();
const { ratings } = require('../crud');

// POST /api/ratings - Create
router.post('/', async (req, res) => {
  try {
    const result = await ratings.createRating(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/ratings - Read all
router.get('/', async (req, res) => {
  try {
    const result = await ratings.getAllRatings();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/ratings/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await ratings.getRatingById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Rating not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/ratings/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await ratings.updateRating(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/ratings/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await ratings.deleteRating(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

