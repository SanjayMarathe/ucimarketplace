const prisma = require('../prisma/client');

// Create
async function createAdminLog(data) {
  return await prisma.admin_logs.create({
    data: {
      admin_id: data.admin_id,
      action: data.action,
      details: data.details,
    },
  });
}

// Read all
async function getAllAdminLogs() {
  return await prisma.admin_logs.findMany();
}

// Read by ID
async function getAdminLogById(id) {
  return await prisma.admin_logs.findUnique({
    where: { id },
  });
}

// Update
async function updateAdminLog(id, data) {
  return await prisma.admin_logs.update({
    where: { id },
    data: {
      admin_id: data.admin_id,
      action: data.action,
      details: data.details,
    },
  });
}

// Delete
async function deleteAdminLog(id) {
  return await prisma.admin_logs.delete({
    where: { id },
  });
}

module.exports = {
  createAdminLog,
  getAllAdminLogs,
  getAdminLogById,
  updateAdminLog,
  deleteAdminLog,
};

