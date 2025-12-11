const prisma = require('../prisma/client');

// Create
async function createReport(data) {
  return await prisma.reports.create({
    data: {
      reporter_id: data.reporter_id,
      target_user_id: data.target_user_id,
      listing_id: data.listing_id,
      reason: data.reason,
      resolved: data.resolved,
    },
  });
}

// Read all
async function getAllReports() {
  return await prisma.reports.findMany();
}

// Read by ID
async function getReportById(id) {
  return await prisma.reports.findUnique({
    where: { id },
  });
}

// Update
async function updateReport(id, data) {
  return await prisma.reports.update({
    where: { id },
    data: {
      reporter_id: data.reporter_id,
      target_user_id: data.target_user_id,
      listing_id: data.listing_id,
      reason: data.reason,
      resolved: data.resolved,
    },
  });
}

// Delete
async function deleteReport(id) {
  return await prisma.reports.delete({
    where: { id },
  });
}

module.exports = {
  createReport,
  getAllReports,
  getReportById,
  updateReport,
  deleteReport,
};

