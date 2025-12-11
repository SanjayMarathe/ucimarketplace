const prisma = require('../prisma/client');

// Create
async function createUser(data) {
  return await prisma.users.create({
    data: {
      email: data.email,
      password_hash: data.password_hash,
      name: data.name,
      year: data.year,
      major: data.major,
      profile_pic: data.profile_pic,
      student_id_verified: data.student_id_verified,
      is_admin: data.is_admin,
      is_banned: data.is_banned,
    },
  });
}

// Read all
async function getAllUsers() {
  return await prisma.users.findMany();
}

// Read by ID
async function getUserById(id) {
  return await prisma.users.findUnique({
    where: { id },
  });
}

// Read by Email
async function getUserByEmail(email) {
  return await prisma.users.findUnique({
    where: { email },
  });
}

// Update
async function updateUser(id, data) {
  return await prisma.users.update({
    where: { id },
    data: {
      email: data.email,
      password_hash: data.password_hash,
      name: data.name,
      year: data.year,
      major: data.major,
      profile_pic: data.profile_pic,
      student_id_verified: data.student_id_verified,
      is_admin: data.is_admin,
      is_banned: data.is_banned,
    },
  });
}

// Delete
async function deleteUser(id) {
  return await prisma.users.delete({
    where: { id },
  });
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  getUserByEmail,
  updateUser,
  deleteUser,
};

