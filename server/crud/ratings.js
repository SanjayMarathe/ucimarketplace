const prisma = require('../prisma/client');

// Create
async function createRating(data) {
  return await prisma.ratings.create({
    data: {
      reviewer_id: data.reviewer_id,
      reviewee_id: data.reviewee_id,
      rating: data.rating,
      comment: data.comment,
    },
  });
}

// Read all
async function getAllRatings() {
  return await prisma.ratings.findMany();
}

// Read by ID
async function getRatingById(id) {
  return await prisma.ratings.findUnique({
    where: { id },
  });
}

// Update
async function updateRating(id, data) {
  return await prisma.ratings.update({
    where: { id },
    data: {
      reviewer_id: data.reviewer_id,
      reviewee_id: data.reviewee_id,
      rating: data.rating,
      comment: data.comment,
    },
  });
}

// Delete
async function deleteRating(id) {
  return await prisma.ratings.delete({
    where: { id },
  });
}

module.exports = {
  createRating,
  getAllRatings,
  getRatingById,
  updateRating,
  deleteRating,
};

