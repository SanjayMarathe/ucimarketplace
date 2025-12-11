const prisma = require('../prisma/client');

// Create
async function createListing(data) {
  return await prisma.listings.create({
    data: {
      user_id: data.user_id,
      title: data.title,
      description: data.description,
      category: data.category,
      price: data.price,
      location: data.location,
      is_active: data.is_active,
    },
  });
}

// Read all
async function getAllListings() {
  return await prisma.listings.findMany();
}

// Read by ID
async function getListingById(id) {
  return await prisma.listings.findUnique({
    where: { id },
  });
}

// Update
async function updateListing(id, data) {
  return await prisma.listings.update({
    where: { id },
    data: {
      user_id: data.user_id,
      title: data.title,
      description: data.description,
      category: data.category,
      price: data.price,
      location: data.location,
      is_active: data.is_active,
    },
  });
}

// Delete
async function deleteListing(id) {
  return await prisma.listings.delete({
    where: { id },
  });
}

module.exports = {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing,
};

