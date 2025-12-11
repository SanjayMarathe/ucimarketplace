const prisma = require('../prisma/client');

// Create
async function createListingPhoto(data) {
  return await prisma.listing_photos.create({
    data: {
      listing_id: data.listing_id,
      photo_url: data.photo_url,
    },
  });
}

// Read all
async function getAllListingPhotos() {
  return await prisma.listing_photos.findMany();
}

// Read by ID
async function getListingPhotoById(id) {
  return await prisma.listing_photos.findUnique({
    where: { id },
  });
}

// Update
async function updateListingPhoto(id, data) {
  return await prisma.listing_photos.update({
    where: { id },
    data: {
      listing_id: data.listing_id,
      photo_url: data.photo_url,
    },
  });
}

// Delete
async function deleteListingPhoto(id) {
  return await prisma.listing_photos.delete({
    where: { id },
  });
}

module.exports = {
  createListingPhoto,
  getAllListingPhotos,
  getListingPhotoById,
  updateListingPhoto,
  deleteListingPhoto,
};

