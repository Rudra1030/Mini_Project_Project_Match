const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all projects with optional filters
exports.getAllProjects = async (req, res) => {
    try {
        const { skills, status } = req.query;

        const where = {};
        if (status) where.status = status;

        const projects = await prisma.project.findMany({
            where,
            include: {
                owner: {
                    select: { id: true, name: true, email: true },
                },
                _count: {
                    select: { interests: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        // Filter by skills if provided
        let filteredProjects = projects;
        if (skills) {
            const skillArray = skills.split(',').map(s => s.trim().toLowerCase());
            filteredProjects = projects.filter(project => {
                const projectSkills = JSON.parse(project.requiredSkills).map(s => s.toLowerCase());
                return skillArray.some(skill => projectSkills.includes(skill));
            });
        }

        res.json(filteredProjects);
    } catch (error) {
        console.error('Get projects error:', error);
        res.status(500).json({ error: 'Failed to get projects' });
    }
};

// Get single project
exports.getProject = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await prisma.project.findUnique({
            where: { id },
            include: {
                owner: {
                    select: { id: true, name: true, email: true },
                },
                interests: {
                    include: {
                        developer: {
                            select: { id: true, name: true, email: true },
                            include: {
                                developerProfile: true,
                            },
                        },
                    },
                },
            },
        });

        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }

        res.json(project);
    } catch (error) {
        console.error('Get project error:', error);
        res.status(500).json({ error: 'Failed to get project' });
    }
};

// Create project
exports.createProject = async (req, res) => {
    try {
        const { title, description, requiredSkills, status } = req.body;

        const project = await prisma.project.create({
            data: {
                title,
                description,
                requiredSkills: JSON.stringify(requiredSkills || []),
                status: status || 'open',
                ownerId: req.userId,
            },
            include: {
                owner: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.status(201).json(project);
    } catch (error) {
        console.error('Create project error:', error);
        res.status(500).json({ error: 'Failed to create project' });
    }
};

// Update project
exports.updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, requiredSkills, status } = req.body;

        // Check ownership
        const project = await prisma.project.findUnique({ where: { id } });
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }
        if (project.ownerId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        const updated = await prisma.project.update({
            where: { id },
            data: {
                ...(title && { title }),
                ...(description && { description }),
                ...(requiredSkills && { requiredSkills: JSON.stringify(requiredSkills) }),
                ...(status && { status }),
            },
            include: {
                owner: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.json(updated);
    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({ error: 'Failed to update project' });
    }
};

// Delete project
exports.deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        // Check ownership
        const project = await prisma.project.findUnique({ where: { id } });
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }
        if (project.ownerId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        await prisma.project.delete({ where: { id } });
        res.json({ message: 'Project deleted' });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({ error: 'Failed to delete project' });
    }
};

// Express interest in project
exports.expressInterest = async (req, res) => {
    try {
        const { id } = req.params;
        const { message } = req.body;

        // Check if project exists
        const project = await prisma.project.findUnique({ where: { id } });
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }

        // Check if already interested
        const existing = await prisma.interest.findUnique({
            where: {
                developerId_projectId: {
                    developerId: req.userId,
                    projectId: id,
                },
            },
        });

        if (existing) {
            return res.status(400).json({ error: 'Already expressed interest' });
        }

        const interest = await prisma.interest.create({
            data: {
                developerId: req.userId,
                projectId: id,
                message: message || null,
            },
            include: {
                developer: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.status(201).json(interest);
    } catch (error) {
        console.error('Express interest error:', error);
        res.status(500).json({ error: 'Failed to express interest' });
    }
};
