const express = require('express');
const router = express.Router();
const { messages } = require('../crud');

// POST /api/messages - Create
router.post('/', async (req, res) => {
  try {
    const result = await messages.createMessage(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/messages - Read all
router.get('/', async (req, res) => {
  try {
    const result = await messages.getAllMessages();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/messages/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await messages.getMessageById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/messages/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await messages.updateMessage(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/messages/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await messages.deleteMessage(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

