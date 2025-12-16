const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get messages for a connection
exports.getMessages = async (req, res) => {
    try {
        const { connectionId } = req.params;

        // Verify user is part of the connection
        const connection = await prisma.connection.findUnique({
            where: { id: connectionId },
        });

        if (!connection) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        if (connection.fromUserId !== req.userId && connection.toUserId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        const messages = await prisma.message.findMany({
            where: { connectionId },
            include: {
                sender: {
                    select: { id: true, name: true },
                },
                receiver: {
                    select: { id: true, name: true },
                },
            },
            orderBy: { createdAt: 'asc' },
        });

        res.json(messages);
    } catch (error) {
        console.error('Get messages error:', error);
        res.status(500).json({ error: 'Failed to get messages' });
    }
};

// Send message
exports.sendMessage = async (req, res) => {
    try {
        const { connectionId, receiverId, content } = req.body;

        // Verify connection exists and is approved
        const connection = await prisma.connection.findUnique({
            where: { id: connectionId },
        });

        if (!connection) {
            return res.status(404).json({ error: 'Connection not found' });
        }

        if (connection.status !== 'approved') {
            return res.status(403).json({ error: 'Connection not approved' });
        }

        if (connection.fromUserId !== req.userId && connection.toUserId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        const message = await prisma.message.create({
            data: {
                content,
                senderId: req.userId,
                receiverId,
                connectionId,
            },
            include: {
                sender: {
                    select: { id: true, name: true },
                },
                receiver: {
                    select: { id: true, name: true },
                },
            },
        });

        res.status(201).json(message);
    } catch (error) {
        console.error('Send message error:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
};
