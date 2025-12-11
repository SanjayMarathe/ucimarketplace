const express = require('express');
const router = express.Router();
const { conversations } = require('../crud');

// POST /api/conversations - Create
router.post('/', async (req, res) => {
  try {
    const result = await conversations.createConversation(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/conversations - Read all
router.get('/', async (req, res) => {
  try {
    const result = await conversations.getAllConversations();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/conversations/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await conversations.getConversationById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Conversation not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/conversations/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await conversations.updateConversation(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/conversations/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await conversations.deleteConversation(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

