const express = require('express');
const router = express.Router();
const { adminLogs } = require('../crud');

// POST /api/admin-logs - Create
router.post('/', async (req, res) => {
  try {
    const result = await adminLogs.createAdminLog(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/admin-logs - Read all
router.get('/', async (req, res) => {
  try {
    const result = await adminLogs.getAllAdminLogs();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/admin-logs/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await adminLogs.getAdminLogById(id);
    if (!result) {
      return res.status(404).json({ error: 'Admin log not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/admin-logs/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await adminLogs.updateAdminLog(id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/admin-logs/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await adminLogs.deleteAdminLog(id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

