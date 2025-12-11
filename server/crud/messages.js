const prisma = require('../prisma/client');

// Create
async function createMessage(data) {
  return await prisma.messages.create({
    data: {
      conversation_id: data.conversation_id,
      sender_id: data.sender_id,
      content: data.content,
      is_read: data.is_read,
    },
  });
}

// Read all
async function getAllMessages() {
  return await prisma.messages.findMany();
}

// Read by ID
async function getMessageById(id) {
  return await prisma.messages.findUnique({
    where: { id },
  });
}

// Update
async function updateMessage(id, data) {
  return await prisma.messages.update({
    where: { id },
    data: {
      conversation_id: data.conversation_id,
      sender_id: data.sender_id,
      content: data.content,
      is_read: data.is_read,
    },
  });
}

// Delete
async function deleteMessage(id) {
  return await prisma.messages.delete({
    where: { id },
  });
}

module.exports = {
  createMessage,
  getAllMessages,
  getMessageById,
  updateMessage,
  deleteMessage,
};

