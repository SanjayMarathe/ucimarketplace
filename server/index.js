require('dotenv').config();
const express = require('express');
const prisma = require('./prisma/client');

const app = express();
app.use(express.json());

// Import all routes
const authRoutes = require('./routes/auth');
const adminLogsRoutes = require('./routes/admin_logs');
const conversationsRoutes = require('./routes/conversations');
const listingPhotosRoutes = require('./routes/listing_photos');
const listingsRoutes = require('./routes/listings');
const messagesRoutes = require('./routes/messages');
const paymentsRoutes = require('./routes/payments');
const ratingsRoutes = require('./routes/ratings');
const reportsRoutes = require('./routes/reports');
const usersRoutes = require('./routes/users');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/admin-logs', adminLogsRoutes);
app.use('/api/conversations', conversationsRoutes);
app.use('/api/listing-photos', listingPhotosRoutes);
app.use('/api/listings', listingsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/ratings', ratingsRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/users', usersRoutes);

// Health check
app.get('/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: 'ok', message: 'Database connected' });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, async () => {
    try {
        await prisma.$connect();
        console.log(`✅ Server running on port ${PORT}`);
        console.log(`✅ Successfully connected to PostgreSQL database`);
    } catch (error) {
        console.error('❌ Error connecting to database:', error);
        process.exit(1);
    }
});

// Graceful shutdown
process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    process.exit(0);
});
