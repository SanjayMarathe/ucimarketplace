const express = require('express');
const router = express.Router();
const { payments } = require('../crud');

// POST /api/payments - Create
router.post('/', async (req, res) => {
  try {
    const result = await payments.createPayment(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/payments - Read all
router.get('/', async (req, res) => {
  try {
    const result = await payments.getAllPayments();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/payments/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await payments.getPaymentById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/payments/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await payments.updatePayment(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/payments/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await payments.deletePayment(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

