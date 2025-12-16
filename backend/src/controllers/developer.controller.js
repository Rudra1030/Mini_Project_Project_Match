const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all developer profiles
exports.getAllDevelopers = async (req, res) => {
    try {
        const { skills, availability } = req.query;

        const where = {};
        if (availability !== undefined) {
            where.availability = availability === 'true';
        }

        const profiles = await prisma.developerProfile.findMany({
            where,
            include: {
                user: {
                    select: { id: true, name: true, email: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        // Filter by skills if provided
        let filteredProfiles = profiles;
        if (skills) {
            const skillArray = skills.split(',').map(s => s.trim().toLowerCase());
            filteredProfiles = profiles.filter(profile => {
                const profileSkills = JSON.parse(profile.skills).map(s => s.toLowerCase());
                return skillArray.some(skill => profileSkills.includes(skill));
            });
        }

        res.json(filteredProfiles);
    } catch (error) {
        console.error('Get developers error:', error);
        res.status(500).json({ error: 'Failed to get developers' });
    }
};

// Get single developer profile
exports.getDeveloper = async (req, res) => {
    try {
        const { id } = req.params;

        const profile = await prisma.developerProfile.findUnique({
            where: { id },
            include: {
                user: {
                    select: { id: true, name: true, email: true, createdAt: true },
                },
            },
        });

        if (!profile) {
            return res.status(404).json({ error: 'Developer profile not found' });
        }

        res.json(profile);
    } catch (error) {
        console.error('Get developer error:', error);
        res.status(500).json({ error: 'Failed to get developer' });
    }
};

// Create developer profile
exports.createProfile = async (req, res) => {
    try {
        const { bio, skills, experience, availability, portfolioUrl } = req.body;

        // Check if profile already exists
        const existing = await prisma.developerProfile.findUnique({
            where: { userId: req.userId },
        });

        if (existing) {
            return res.status(400).json({ error: 'Profile already exists' });
        }

        const profile = await prisma.developerProfile.create({
            data: {
                bio,
                skills: JSON.stringify(skills || []),
                experience: experience || 'junior',
                availability: availability !== undefined ? availability : true,
                portfolioUrl: portfolioUrl || null,
                userId: req.userId,
            },
            include: {
                user: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.status(201).json(profile);
    } catch (error) {
        console.error('Create profile error:', error);
        res.status(500).json({ error: 'Failed to create profile' });
    }
};

// Update developer profile
exports.updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { bio, skills, experience, availability, portfolioUrl } = req.body;

        // Check ownership
        const profile = await prisma.developerProfile.findUnique({ where: { id } });
        if (!profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }
        if (profile.userId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        const updated = await prisma.developerProfile.update({
            where: { id },
            data: {
                ...(bio && { bio }),
                ...(skills && { skills: JSON.stringify(skills) }),
                ...(experience && { experience }),
                ...(availability !== undefined && { availability }),
                ...(portfolioUrl !== undefined && { portfolioUrl }),
            },
            include: {
                user: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.json(updated);
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ error: 'Failed to update profile' });
    }
};
