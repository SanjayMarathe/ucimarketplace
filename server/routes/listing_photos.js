const express = require('express');
const router = express.Router();
const { listingPhotos } = require('../crud');

// POST /api/listing-photos - Create
router.post('/', async (req, res) => {
  try {
    const result = await listingPhotos.createListingPhoto(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/listing-photos - Read all
router.get('/', async (req, res) => {
  try {
    const result = await listingPhotos.getAllListingPhotos();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/listing-photos/:id - Read by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await listingPhotos.getListingPhotoById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'Listing photo not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/listing-photos/:id - Update
router.put('/:id', async (req, res) => {
  try {
    const result = await listingPhotos.updateListingPhoto(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/listing-photos/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    await listingPhotos.deleteListingPhoto(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

