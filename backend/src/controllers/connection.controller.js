const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create connection request
exports.createConnection = async (req, res) => {
    try {
        const { toUserId } = req.body;

        if (req.userId === toUserId) {
            return res.status(400).json({ error: 'Cannot connect with yourself' });
        }

        // Check if connection already exists
        const existing = await prisma.connection.findFirst({
            where: {
                OR: [
                    { fromUserId: req.userId, toUserId },
                    { fromUserId: toUserId, toUserId: req.userId },
                ],
            },
        });

        if (existing) {
            return res.status(400).json({ error: 'Connection already exists' });
        }

        const connection = await prisma.connection.create({
            data: {
                fromUserId: req.userId,
                toUserId,
            },
            include: {
                fromUser: {
                    select: { id: true, name: true, email: true },
                },
                toUser: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.status(201).json(connection);
    } catch (error) {
        console.error('Create connection error:', error);
        res.status(500).json({ error: 'Failed to create connection' });
    }
};

// Approve connection
exports.approveConnection = async (req, res) => {
    try {
        const { id } = req.params;

        const connection = await prisma.connection.findUnique({ where: { id } });
        if (!connection) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        // Only the recipient can approve
        if (connection.toUserId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        const updated = await prisma.connection.update({
            where: { id },
            data: { status: 'approved' },
            include: {
                fromUser: {
                    select: { id: true, name: true, email: true },
                },
                toUser: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.json(updated);
    } catch (error) {
        console.error('Approve connection error:', error);
        res.status(500).json({ error: 'Failed to approve connection' });
    }
};

// Get user connections
exports.getConnections = async (req, res) => {
    try {
        const connections = await prisma.connection.findMany({
            where: {
                OR: [
                    { fromUserId: req.userId },
                    { toUserId: req.userId },
                ],
            },
            include: {
                fromUser: {
                    select: { id: true, name: true, email: true },
                },
                toUser: {
                    select: { id: true, name: true, email: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        res.json(connections);
    } catch (error) {
        console.error('Get connections error:', error);
        res.status(500).json({ error: 'Failed to get connections' });
    }
};

// Delete connection
exports.deleteConnection = async (req, res) => {
    try {
        const { id } = req.params;

        const connection = await prisma.connection.findUnique({ where: { id } });
        if (!connection) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        // Only participants can delete
        if (connection.fromUserId !== req.userId && connection.toUserId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        await prisma.connection.delete({ where: { id } });
        res.json({ message: 'Connection deleted' });
    } catch (error) {
        console.error('Delete connection error:', error);
        res.status(500).json({ error: 'Failed to delete connection' });
    }
};
