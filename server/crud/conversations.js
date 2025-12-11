const prisma = require('../prisma/client');

// Create
async function createConversation(data) {
    return await prisma.conversations.create({
        data: {
            buyer_id: data.buyer_id,
            seller_id: data.seller_id,
            listing_id: data.listing_id,
        },
    });
}

// Read all
async function getAllConversations() {
    return await prisma.conversations.findMany();
}

// Read by ID
async function getConversationById(id) {
    return await prisma.conversations.findUnique({
        where: { id },
    });
}

// Update
async function updateConversation(id, data) {
    return await prisma.conversations.update({
        where: { id },
        data: {
            buyer_id: data.buyer_id,
            seller_id: data.seller_id,
            listing_id: data.listing_id,
        },
    });
}

// Delete
async function deleteConversation(id) {
    return await prisma.conversations.delete({
        where: { id },
    });
}

module.exports = {
    createConversation,
    getAllConversations,
    getConversationById,
    updateConversation,
    deleteConversation,
};

