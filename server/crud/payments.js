const prisma = require('../prisma/client');

// Create
async function createPayment(data) {
  return await prisma.payments.create({
    data: {
      buyer_id: data.buyer_id,
      seller_id: data.seller_id,
      listing_id: data.listing_id,
      amount: data.amount,
      method: data.method,
      status: data.status,
    },
  });
}

// Read all
async function getAllPayments() {
  return await prisma.payments.findMany();
}

// Read by ID
async function getPaymentById(id) {
  return await prisma.payments.findUnique({
    where: { id },
  });
}

// Update
async function updatePayment(id, data) {
  return await prisma.payments.update({
    where: { id },
    data: {
      buyer_id: data.buyer_id,
      seller_id: data.seller_id,
      listing_id: data.listing_id,
      amount: data.amount,
      method: data.method,
      status: data.status,
    },
  });
}

// Delete
async function deletePayment(id) {
  return await prisma.payments.delete({
    where: { id },
  });
}

module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
};

