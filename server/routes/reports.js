const express = require('express');
const router = express.Router();
const { reports } = require('../crud');

// POST /api/reports - Create
router.post('/', async (req, res) => {
  try {
    const result = await reports.createReport(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/reports - Read all
router.get('/', async (req, res) => {
  try {
    const result = await reports.getAllReports();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/reports/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await reports.getReportById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Report not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/reports/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await reports.updateReport(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/reports/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await reports.deleteReport(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

